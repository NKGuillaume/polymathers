---
slug: magnetic-force
title: Magnetic force
objectives:
- Work out how hard a magnet pushes a wire with current
- Say when a magnet pushes a charge and when it leaves it alone
- Predict what happens when you turn around the current, the magnet or both
concepts:
- magnetic-force
exercises:
- key: push-on-a-wire
  concept: magnetic-force
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - 'A smaller one: 0.1 m of wire, 5 A, and a field of 0.4 T.'
  - 'Multiply all three: 0.4 × 5 × 0.1 = 0.2 N.'
  - 'Each of them counts once. Twice the current: 0.4 N.'
  parts:
  - kind: number
    ask: How hard is the wire pushed, in N?
    right: 0.3
    slips:
    - t: 7.5
      note: Multiply by the 0.2 m, don’t divide.
    - t: 3.7
      note: Times, not plus.
    reply: 0.5 × 3 × 0.2 = 0.3 N.
  - kind: number
    ask: You wind the wire so that it crosses the field 50 times. How hard now, in N?
    right: 15
    slips:
    - t: 0.3
      note: Each crossing is pushed.
    - t: 0.006
      note: More wire in the field is more push.
    reply: 50 × 0.3 = 15 N.
  prompt: A wire with 3 A runs straight across a strong magnet with a field of 0.5 T. 0.2 m of the wire lie in the
    field.
  reference_answer: Force = field × current × length. 50 turns are 50 times the length.
  difficulty: 2
- key: push-on-a-wire-2
  concept: magnetic-force
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - 'A smaller one: 0.1 m of wire, 5 A, and a field of 0.4 T.'
  - 'Multiply all three: 0.4 × 5 × 0.1 = 0.2 N.'
  - 'Each of them counts once. Twice the current: 0.4 N.'
  parts:
  - kind: number
    ask: How big is the current, in A?
    right: 0.5
    slips:
    - t: 8
      note: 'The current is what you look for: 2 = 1 × current × 4.'
    - t: 2
      note: Divide the 2 N by the 4 m as well.
    reply: 2 ÷ (1 × 4) = 0.5 A.
  - kind: number
    ask: You want 6 N. Which current does that take, in A?
    right: 1.5
    slips:
    - t: 4.5
      note: 3 times the push takes 3 times the current.
    reply: 3 × 0.5 = 1.5 A.
  prompt: The coil of a loudspeaker has 4 m of wire in a field of 1 T. It pushes the cone with 2 N.
  reference_answer: The current counts once. So the cone follows the current exactly, and that’s why it sounds right.
  difficulty: 2
  case_of: push-on-a-wire
- key: push-on-a-wire-3
  concept: magnetic-force
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - 'A smaller one: 0.1 m of wire, 5 A, and a field of 0.4 T.'
  - 'Multiply all three: 0.4 × 5 × 0.1 = 0.2 N.'
  - 'Each of them counts once. Twice the current: 0.4 N.'
  parts:
  - kind: number
    ask: How hard is it pushed, in N?
    right: 0.001
    slips:
    - t: 0.00025
      note: 2 m is a length to multiply with.
    - t: 0.0005
      note: That’s for 1 m.
    reply: 0.00005 × 10 × 2 = 0.001 N.
  - kind: choice
    ask: Why doesn’t it jump?
    right:
    - The push is far too weak
    wrong:
    - t: The Earth’s field only works on iron
      note: It works on every moving charge.
    - t: The wire has no charge in it
      note: It’s full of charges, and they’re moving.
    reply: 'A thousandth of a newton: the weight of a tenth of a gram.'
  prompt: A wire with 10 A lies across the Earth’s field of 0.00005 T. 2 m of it are free to move.
  reference_answer: The Earth’s field is thousands of times weaker than that of a good magnet.
  difficulty: 2
  case_of: push-on-a-wire
- key: pushed-or-not
  concept: magnetic-force
  kind: check
  dimension: application
  format: sort
  groups:
    'Yes':
    - A wire with a current
    - An electron that flies by
    'No':
    - A copper wire without a current
    - A charged balloon that hangs still
  replies:
  - piece: A charged balloon that hangs still
    note: Charged, but not moving.
  - piece: A copper wire without a current
    note: Its electrons move in all directions, so the pushes cancel.
  prompt: A strong magnet is near. Which of these does it push or pull?
  reference_answer: A magnet acts on charges that move. In iron there are always some that circle in step.
  difficulty: 2
- key: pushed-or-not-2
  concept: magnetic-force
  kind: check
  dimension: application
  format: sort
  groups:
    It’s bent off its way:
    - It flies across the field
    - It flies across the field, but slowly
    Nothing happens:
    - It sits still
    - It flies exactly along the field
  replies:
  - piece: It flies exactly along the field
    note: No part of its motion goes across.
  prompt: An electron is in the field of a magnet. What happens to it?
  reference_answer: Only motion across the field counts. Slow means a weaker push, along means none.
  difficulty: 2
  case_of: pushed-or-not
- key: pushed-or-not-3
  concept: magnetic-force
  kind: check
  dimension: application
  format: sort
  groups:
    It sticks:
    - A steel screw
    - A nickel coin
    It doesn’t stick:
    - An aluminum can
    - A gold ring
  replies:
  - piece: An aluminum can
    note: It conducts well, but that’s not enough.
  prompt: You hold a strong magnet near these things. Nothing else is connected.
  reference_answer: Iron, nickel and cobalt have tiny magnets inside that can line up. Most other metals don’t.
  difficulty: 2
  case_of: pushed-or-not
- key: turn-it-around
  concept: magnetic-force
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller case: a wire is pushed up. You turn only the magnet around.'
  - 'One thing turned: the push turns as well. Now it’s down.'
  - Turn the current, too, and it’s up again. Two turns cancel.
  parts:
  - kind: choice
    ask: You connect the battery the other way around. What does the wire do?
    right:
    - It swings to the right
    wrong:
    - t: It swings to the left again
      note: The charges now go the other way.
    - t: It stays where it is
      note: There’s a current, and it crosses the field.
    reply: 'One thing turned around: the push turns as well.'
  - kind: choice
    ask: You also turn the magnet around. And now?
    right:
    - It swings to the left
    wrong:
    - t: It swings to the right
      note: You’ve turned two things. What do two turns do?
    - t: It stays where it is
      note: Neither the current nor the field is gone.
    reply: Two turns cancel, like minus times minus.
  prompt: A wire hangs between the poles of a magnet. You switch on the current, and the wire swings to the left.
  reference_answer: Turn one of them, and the push turns. Turn both, and it’s as before.
  difficulty: 2
- key: turn-it-around-2
  concept: magnetic-force
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller case: a wire is pushed up. You turn only the magnet around.'
  - 'One thing turned: the push turns as well. Now it’s down.'
  - Turn the current, too, and it’s up again. Two turns cancel.
  parts:
  - kind: choice
    ask: What does the cone do?
    right:
    - It swings in and out
    wrong:
    - t: It’s pushed out and stays there
      note: The current keeps turning around.
    - t: It stands still, the pushes cancel
      note: They come one after another, not at once.
    reply: Each time the current turns around, so does the push.
  - kind: number
    ask: How many times in a second does it swing?
    right: 440
    slips:
    - t: 880
      note: Out and in again is one swing.
    - t: 1
      note: It follows the current each time.
    reply: Once for each time the current goes back and forth.
  prompt: The current in a loudspeaker’s coil goes back and forth 440 times in a second. The magnet stays as it
    is.
  reference_answer: The cone copies the current, and the air copies the cone. You hear 440 Hz.
  difficulty: 2
  case_of: turn-it-around
- key: turn-it-around-3
  concept: magnetic-force
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller case: a wire is pushed up. You turn only the magnet around.'
  - 'One thing turned: the push turns as well. Now it’s down.'
  - Turn the current, too, and it’s up again. Two turns cancel.
  parts:
  - kind: choice
    ask: You turn the current around in one of them. What do they do?
    right:
    - They push each other away
    wrong:
    - t: They pull each other, as before
      note: One thing turned around.
    - t: They do nothing
      note: Both still have a current, and so a field.
    reply: 'One turned: the force turns.'
  - kind: choice
    ask: And if you turn it around in both?
    right:
    - They pull each other again
    wrong:
    - t: They push each other even harder
      note: Turned twice is as before.
    - t: They cancel out
      note: The force is there, and it has a direction.
    reply: Same way in both, as at the start.
  prompt: Two wires lie side by side. In both, 5 A flow the same way, and they pull each other.
  reference_answer: A current makes a field of its own. That’s how two wires feel each other, with no magnet in
    sight.
  difficulty: 2
  case_of: turn-it-around
- key: true-for-magnets
  concept: magnetic-force
  kind: check
  dimension: application
  format: steps
  solved:
  - 'Take another claim: “a magnet can speed up a charge that flies by.”'
  - Its push always comes from the side, like the string when you swing a ball around.
  - The ball turns, but doesn’t get faster. Same here. The claim breaks.
  parts:
  - kind: choice
    ask: Is that so?
    right:
    - Not always
    wrong:
    - t: Yes, always
      note: Where do poles come from, if each bit of the iron is a small magnet?
    inOrder:
    - Yes, always
    - Not always
    reply: Each half has both poles again.
  - kind: choice
    ask: What explains it?
    right:
    - It’s made of tiny magnets that all point one way
    wrong:
    - t: Cutting creates new magnetism
      note: Nothing is added. Both halves are weaker than the whole.
    - t: The poles jump to the new ends
      note: They don’t move. They were there all the time, side by side.
    reply: At the cut, the norths of one side were covered by the souths of the other.
  prompt: '**Claim:** cut a magnet in two, and you have a north pole in one hand and a south pole in the other.'
  reference_answer: Nobody has ever found a single pole. Charge has single ones, magnets don’t.
  difficulty: 2
- key: true-for-magnets-2
  concept: magnetic-force
  kind: check
  dimension: application
  format: steps
  solved:
  - 'Take another claim: “a magnet can speed up a charge that flies by.”'
  - Its push always comes from the side, like the string when you swing a ball around.
  - The ball turns, but doesn’t get faster. Same here. The claim breaks.
  parts:
  - kind: choice
    ask: Does it hold, as long as it flies straight across?
    right:
    - Yes, always
    wrong:
    - t: Not always
      note: Force = charge × speed × field.
    inOrder:
    - Yes, always
    - Not always
    reply: Twice as fast, twice the push.
  - kind: choice
    ask: It’s pushed twice as hard. Is it bent more sharply?
    right:
    - No, it makes a wider circle
    wrong:
    - t: Yes, a stronger push bends it more
      note: It also has twice the speed, and a curve at twice the speed needs 4 times the push.
    - t: No, it isn’t bent at all
      note: Pushed from the side, it has to turn.
    reply: Twice the push, but 4 times as much would be needed for the same circle.
  prompt: '**Claim:** a magnet pushes an electron harder if the electron is faster.'
  reference_answer: More push, but it’s harder to turn, too. So the circle gets twice as wide.
  difficulty: 2
  case_of: true-for-magnets
- key: true-for-magnets-3
  concept: magnetic-force
  kind: check
  dimension: application
  format: steps
  solved:
  - 'Take another claim: “a magnet can speed up a charge that flies by.”'
  - Its push always comes from the side, like the string when you swing a ball around.
  - The ball turns, but doesn’t get faster. Same here. The claim breaks.
  parts:
  - kind: choice
    ask: Is that so?
    right:
    - Not always
    wrong:
    - t: Yes, always
      note: What does a magnet do to a charge that stands still?
    inOrder:
    - Yes, always
    - Not always
    reply: Nothing. An electric field does push it.
  - kind: choice
    ask: How do you find out which field is in a room?
    right:
    - Put a charge there, first still, then moving
    wrong:
    - t: Hold a copper coin there and look
      note: Copper without a current shows neither of them.
    - t: Measure the temperature there
      note: Fields don’t warm the air.
    reply: If it’s pushed at rest, the field is electric. If only when it moves, it’s magnetic.
  prompt: '**Claim:** a magnet’s force and an electric force are the same thing on a charge at rest.'
  reference_answer: Electric fields push every charge. Magnetic fields push only those that move.
  difficulty: 2
  case_of: true-for-magnets
- key: how-a-speaker-talks
  concept: magnetic-force
  kind: check
  dimension: application
  format: order
  items:
  - The phone sends a current that goes back and forth
  - It runs through a coil beside a magnet
  - The coil is pushed out and in
  - The cone goes along and squeezes the air
  - Your eardrum swings
  decoys:
  - The magnet gets weaker with each note
  replies:
  - piece: The magnet gets weaker with each note
    note: It gives the push, but it doesn’t get used up.
  - piece: The coil is pushed out and in
    before: It runs through a coil beside a magnet
    note: Without a current in the field, there’s no push.
  prompt: How does a loudspeaker turn a current into your favorite song? One piece doesn’t belong.
  reference_answer: Current, push, motion, sound. The magnet itself never moves.
  difficulty: 2
- key: how-a-speaker-talks-2
  concept: magnetic-force
  kind: check
  dimension: application
  format: order
  items:
  - The driver switches on the current
  - It runs through many turns of wire around iron
  - The tiny magnets in the iron line up
  - The car is pulled up
  - 'Current off: the car drops'
  decoys:
  - The car must have a current, too
  replies:
  - piece: The car must have a current, too
    note: It’s made of steel, so it has tiny magnets of its own.
  - piece: The tiny magnets in the iron line up
    before: It runs through many turns of wire around iron
    note: They line up with the field of the coil.
  prompt: A scrapyard crane picks up a car. Build the chain. One piece doesn’t belong.
  reference_answer: A current makes a field, and iron makes it a thousand times stronger.
  difficulty: 2
  case_of: how-a-speaker-talks
- key: how-a-speaker-talks-3
  concept: magnetic-force
  kind: check
  dimension: application
  format: order
  items:
  - Molten iron flows deep inside the Earth
  - Its currents make a field around the globe
  - The needle is a small magnet that can turn
  - It turns until it points along the field
  decoys:
  - The Sun pulls on the tip of the needle
  replies:
  - piece: The Sun pulls on the tip of the needle
    note: A compass works at night as well.
  - piece: It turns until it points along the field
    before: The needle is a small magnet that can turn
    note: It has to be a magnet first.
  prompt: A compass shows you the way. Build the chain. One piece doesn’t belong.
  reference_answer: The Earth is a weak magnet, and a needle that turns easily is enough to feel it.
  difficulty: 2
  case_of: how-a-speaker-talks
- key: force-code
  concept: magnetic-force
  kind: check
  dimension: application
  format: steps
  code:
  - tesla, amps = 0.5, 2
  - 'length = 10    # cm'
  - print(tesla * amps * length)
  solved:
  - 'A smaller one: 0.2 T, 4 A, 50 cm of wire.'
  - Tesla times ampere times meter gives newton. So 50 cm must become 0.5 m.
  - 0.2 × 4 × 0.5 = 0.4 N. With 50 you’d get 40 N, enough to lift a bag of flour.
  parts:
  - kind: number
    ask: What does it print?
    right: 10
    slips:
    - t: 0.1
      note: That’s the real force. Look at the length.
    - t: 1
      note: One more factor follows.
    reply: 0.5 × 2 × 10 = 10.
  - kind: choice
    ask: What tells you that it can’t be right?
    right:
    - 10 N would lift a 1 kg bag
    wrong:
    - t: The field of a magnet is always above 1 T
      note: 0.5 T is a strong one.
    - t: 2 A is too much for a wire
      note: Your charging cable carries that.
    reply: One short wire with 2 A lifts no flour.
  prompt: 10 cm of wire with 2 A lie in a field of 0.5 T. Read the code before you run it.
  reference_answer: 10 cm is 0.1 m, so it’s 0.1 N.
  difficulty: 2
- key: force-code-2
  concept: magnetic-force
  kind: check
  dimension: application
  format: steps
  code:
  - currents = [3, -3, 0]
  - pushes = [1 * i * 1 for i in currents]
  - print(sum(pushes))
  solved:
  - 'A smaller one: 0.2 T, 4 A, 50 cm of wire.'
  - Tesla times ampere times meter gives newton. So 50 cm must become 0.5 m.
  - 0.2 × 4 × 0.5 = 0.4 N. With 50 you’d get 40 N, enough to lift a bag of flour.
  parts:
  - kind: number
    ask: What does it print?
    right: 0
    slips:
    - t: 6
      note: The minus turns the push around.
    - t: 3
      note: All three count.
    reply: 3 − 3 + 0 = 0.
  - kind: choice
    ask: The cone was pushed out and in again. Is a sum of 0 a mistake?
    right:
    - No, it ends up where it started
    wrong:
    - t: Yes, a push can’t be 0
      note: Each push wasn’t 0. But they went both ways.
    - t: Yes, a minus makes no sense for a current
      note: 'It means: the other way around.'
    reply: That’s just what a loudspeaker should do.
  prompt: A wire is pushed with these currents, in a field of 1 T over 1 m. Read the code before you run it.
  reference_answer: Out with 3, in with 3, then a break. The sum is 0, and you still heard something.
  difficulty: 2
  case_of: force-code
- key: force-code-3
  concept: magnetic-force
  kind: check
  dimension: application
  format: steps
  code:
  - 'def push(charge, speed, tesla):'
  - '    return charge * speed * tesla'
  - print(push(2, 0, 2), push(2, 5, 2))
  solved:
  - 'A smaller one: 0.2 T, 4 A, 50 cm of wire.'
  - Tesla times ampere times meter gives newton. So 50 cm must become 0.5 m.
  - 0.2 × 4 × 0.5 = 0.4 N. With 50 you’d get 40 N, enough to lift a bag of flour.
  parts:
  - kind: choice
    ask: What does it print?
    right:
    - 0 20
    wrong:
    - t: 20 20
      note: The first one has speed 0.
    - t: 0 10
      note: 2 × 5 × 2.
    reply: 2 × 0 × 2 = 0, and 2 × 5 × 2 = 20.
  - kind: choice
    ask: You add a field that’s electric. Who feels that one?
    right:
    - Both of them
    wrong:
    - t: Only the one that flies
      note: That’s the magnetic field.
    - t: Only the one at rest
      note: Motion doesn’t protect from it.
    reply: An electric field pushes every charge.
  prompt: An electron at rest, and one that flies. Read the code before you run it.
  reference_answer: A magnet needs motion. Nothing is wrong here.
  difficulty: 2
  case_of: force-code
- key: magnet-recall-1
  concept: magnetic-force
  kind: end_check
  stage: recall
  dimension: application
  format: blanks
  prompt: Two wires cross the same magnet. One has 2 A, the other one 6 A the other way.
  reference_answer: The current counts once, and its direction counts, too.
  difficulty: 1
  text: The second one is pushed {{3 times}} as hard and in {{the other}} direction. If its current stops, the push
    is {{gone}}.
  decoys:
  - 9 times
  - the same
  - halved
- key: magnet-recall-2
  concept: magnetic-force
  kind: end_check
  stage: recall
  dimension: application
  format: numeric
  prompt: 5 A run through 0.4 m of wire, straight across a field of 0.1 T. What’s the force, in N?
  reference_answer: 0.1 × 5 × 0.4 = 0.2.
  difficulty: 1
  answer: 0.2
  tolerance: 0
  unit: N
- key: magnet-recall-3
  concept: magnetic-force
  kind: end_check
  stage: recall
  dimension: application
  format: blanks
  prompt: An electron and a charged ball are near the same magnet. The ball rests, the electron flies across the
    field.
  reference_answer: A magnet needs motion, and it only bends.
  difficulty: 1
  text: The magnet pushes {{only the electron}}, and always {{from the side}}. So it changes the electron’s {{direction}},
    not its speed.
  decoys:
  - both of them
  - from behind
  - charge
- key: magnet-apply-1
  concept: magnetic-force
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A coil has 200 turns, and 0.05 m of each turn lie in a field of 0.3 T. 0.5 A flow. How hard is it pushed,
    in N?
  reference_answer: 200 × 0.3 × 0.5 × 0.05 = 1.5.
  difficulty: 2
  answer: 1.5
  tolerance: 0
  unit: N
- key: magnet-apply-2
  concept: magnetic-force
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A wire of 0.5 m weighs 0.3 N. In a field of 0.2 T, it should float. How many amps does that take?
  reference_answer: 0.3 ÷ (0.2 × 0.5) = 3.
  difficulty: 3
  answer: 3
  tolerance: 0
  unit: A
- key: magnet-distinguish-1
  concept: magnetic-force
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: A speck flies through a tube and is bent. Was it an electric field or a magnet?
  reference_answer: A magnet pushes only what moves, and only from the side.
  difficulty: 3
  groups:
    Electric:
    - It was pushed while it stood still, too
    - It got faster on its way
    A magnet:
    - It’s bent only while it moves
    - Its speed stays the same on the curve
  replies:
  - piece: It got faster on its way
    note: A push from the side can’t make it faster.
- key: magnet-transfer-1
  concept: magnetic-force
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: Particles from the Sun race toward the Earth. Near the poles they make the sky glow, near the equator
    hardly ever. Why?
  reference_answer: At the equator they’d have to cross the field, and it bends them. Near the poles, they can come
    in along it.
  difficulty: 3
  options:
  - text: The Earth’s field bends them away at the equator
    correct: true
  - text: The Sun shines only on the two poles
    note: At the equator it shines most of all.
  - text: The air is too warm for them at the equator
    note: They don’t even get down that far.
- key: magnet-transfer-2
  concept: magnetic-force
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: Wind pushes a fence with 4 N on each meter. Then it gets 3 times as strong. How hard are 15 m of fence
    pushed now, in N?
  reference_answer: '4 × 3 × 15 = 180. Just like a wire: each piece gets its own push.'
  difficulty: 3
  answer: 180
  tolerance: 0
  unit: N
- key: magnet-connect-1
  concept: magnetic-force
  kind: end_check
  stage: connect
  dimension: synthesis
  format: fix
  prompt: 'A coil with 100 turns, 0.02 m of each in a field of 0.5 T, at 2 A: that’s 2 N. The code prints 0.02.
    Fix the wrong line.'
  reference_answer: 'All 100 turns are in the field: 2 m of wire.'
  difficulty: 3
  code: true
  lines:
  - tesla, amps = 0.5, 2
  - turns, each = 100, 0.02
  - length = each
  - print(tesla * amps * length)
  wrong: 2
  fix: length = turns * each
  decoys:
  - length = turns + each
  - length = each / turns
  replies:
  - piece: length = turns + each
    note: 100 turns plus 2 cm makes no sense.
  - piece: length = each / turns
    note: More turns would mean less push then.
---

## It jumps aside {#jump}
<!-- locator: Idea 1 -->
<!-- concept: magnetic-force -->
<!-- short -->

Your phone’s loudspeaker, its buzz and the motor in an electric car all do the same thing. It starts with a wire and a magnet.

<!-- figure: 1 -->

### What a magnet pushes

<!-- figure: 2 -->

<!-- task: pushed-or-not -->

### More current

<!-- figure: 3 -->

<!-- task: push-on-a-wire -->

## Back and forth {#turn}
<!-- locator: Idea 2 -->
<!-- concept: magnetic-force -->
<!-- short -->

### Why a speaker swings

<!-- figure: 4 -->

<!-- task: turn-it-around -->

<!-- task: how-a-speaker-talks -->

<!-- task: true-for-magnets -->

## Read it before you run it {#together}
<!-- locator: Idea 3 -->
<!-- concept: magnetic-force -->
<!-- short -->

<!-- task: force-code -->

### Tell a friend
A magnet leaves charges at rest alone. Those that move across its field get pushed from the side. So a wire with a current jumps, and if the current turns around, it jumps the other way.

Next puzzle: a wire that jumps once is nice. How do you make it go round and round?

## A field that needs motion {#full-field}
<!-- locator: Full text -->

A charge at rest feels an electric field, but not a magnetic one. Only when it moves across the field is it pushed: **force = charge × speed × field**. In a wire, all the drifting electrons are pushed together, and they take the wire along: **force = field × current × length**.

The push is always from the side: across the motion and across the field. So it can bend a path, but never make anything faster or slower. Where the motion goes along the field, there’s no push at all.

## Where magnets come from {#full-source}
<!-- locator: Full text -->

Every current has a magnetic field around it. Wind the wire into a coil, and the fields of all turns add up. That’s an electromagnet, and you can switch it off.

A fridge magnet has no wire. But each electron in it is like a tiny current of its own. In most materials they point every which way and cancel. In iron, nickel and cobalt, whole regions line up. If most of them stay that way, you have a magnet.

So there’s only one source for both: charge in motion, and electrons that act as if they were spinning.

## Strong and weak fields {#full-strength}
<!-- locator: Full text -->

The Earth has about 0.00005 T. A fridge magnet has about 0.01 T, the small magnets in your phone’s loudspeaker about 1 T, and the machine at the hospital 1.5 or 3 T.

Don’t take anything made of steel near that one. The field pulls so hard that a pair of scissors turns into a bullet.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Force on a Moving Charge](https://openstax.org/books/college-physics-2e/pages/22-4-magnetic-field-strength-force-on-a-moving-charge-in-a-magnetic-field) and [Magnets](https://openstax.org/books/college-physics-2e/pages/22-1-magnets) in College Physics 2e by OpenStax, a free textbook.
