---
slug: wireless-charging
title: Wireless charging
objectives:
- Follow the energy from the plug to the battery without a wire between
- Work out the voltage in the second coil, and how much heat is left behind
- Find out from a few measurements why a phone charges slowly
concepts:
- wireless-charging
exercises:
- key: without-a-wire
  concept: wireless-charging
  kind: check
  dimension: application
  format: order
  items:
  - A chip sends current back and forth in the lower coil
  - The field around it grows and shrinks
  - That field goes through the coil in the phone
  - A voltage comes up in the phone’s coil
  - The phone turns it into one-way current for the battery
  decoys:
  - Electrons fly from the plate to the phone
  replies:
  - piece: Electrons fly from the plate to the phone
    note: Not a single one crosses over. Only the field does.
  - piece: A voltage comes up in the phone’s coil
    before: That field goes through the coil in the phone
    note: The field has to get there first.
  prompt: How does energy get from the charging plate into your phone? One piece doesn’t belong.
  reference_answer: Current, field, change, voltage. Nothing touches, and nothing jumps.
  difficulty: 2
- key: without-a-wire-2
  concept: wireless-charging
  kind: check
  dimension: application
  format: order
  items:
  - The plate sends short test pulses
  - Something answers, so the plate asks who it is
  - The phone says how much power it wants
  - The plate turns up the current
  - It listens all the time and adjusts
  decoys:
  - The plate weighs the phone
  replies:
  - piece: The plate weighs the phone
    note: A book of the same weight does nothing.
  - piece: The plate turns up the current
    before: The phone says how much power it wants
    note: First it has to know for whom.
  prompt: You put your phone on the plate. What happens in the first seconds? One piece doesn’t belong.
  reference_answer: They talk to each other through the same field. That’s why the plate stays cold without a phone.
  difficulty: 2
  case_of: without-a-wire
- key: without-a-wire-3
  concept: wireless-charging
  kind: check
  dimension: application
  format: order
  items:
  - The field of the plate goes through the coin
  - It changes 100,000 times in a second
  - Currents run in circles inside the metal
  - The coin gets hot
  decoys:
  - The coin stores the energy for later
  replies:
  - piece: The coin stores the energy for later
    note: It can’t store current. It only gets hot.
  - piece: Currents run in circles inside the metal
    before: It changes 100,000 times in a second
    note: A steady field wouldn’t do anything to it.
  prompt: A coin lies between plate and phone. Build the chain. One piece doesn’t belong.
  reference_answer: A piece of metal is a coil with one thick turn, closed in itself.
  difficulty: 2
  case_of: without-a-wire
- key: turns-and-volts
  concept: wireless-charging
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - 'A smaller one: 10 turns below on 20 V, so 2 V for each turn.'
  - The same field goes through each turn above, so 2 V for each of them, too.
  - With 3 turns above, that’s 6 V.
  parts:
  - kind: number
    ask: How many volts is that for each turn of the lower coil?
    right: 0.5
    slips:
    - t: 2
      note: 'Volts for each turn: 10 ÷ 20.'
    - t: 200
      note: Divide.
    reply: 10 ÷ 20 = 0.5 V.
  - kind: number
    ask: How many volts come up in the phone’s coil?
    right: 6
    slips:
    - t: 10
      note: It has fewer turns.
    - t: 16.7
      note: Fewer turns make fewer volts.
    reply: 12 × 0.5 = 6 V.
  prompt: The coil in the plate has 20 turns and gets 10 V. Nearly all of its field goes through the phone’s coil,
    which has 12 turns.
  reference_answer: The same change goes through each turn, above and below. So volts go with the turns.
  difficulty: 2
- key: turns-and-volts-2
  concept: wireless-charging
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - 'A smaller one: 10 turns below on 20 V, so 2 V for each turn.'
  - The same field goes through each turn above, so 2 V for each of them, too.
  - With 3 turns above, that’s 6 V.
  parts:
  - kind: number
    ask: How many turns does the second one need?
    right: 20
    slips:
    - t: 8000
      note: Fewer volts need fewer turns.
    - t: 66.7
      note: The ratio is 120 to 6.
    reply: 120 ÷ 6 = 20 times fewer volts, so 400 ÷ 20 = 20 turns.
  - kind: number
    ask: The second one gives 2 A. How many amps does the first one take, if nothing is lost?
    right: 0.1
    slips:
    - t: 40
      note: The power is the same on both sides.
    - t: 2
      note: At 20 times the volts, it needs less.
    reply: 6 V × 2 A = 12 W, and 12 ÷ 120 = 0.1 A.
  prompt: The plug has 120 V. Your charger needs about 6 V. Inside it, two coils sit around the same piece of iron.
    The first one has 400 turns.
  reference_answer: 20 times fewer volts, 20 times more amps. The power stays.
  difficulty: 2
  case_of: turns-and-volts
- key: turns-and-volts-3
  concept: wireless-charging
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - 'A smaller one: 10 turns below on 20 V, so 2 V for each turn.'
  - The same field goes through each turn above, so 2 V for each of them, too.
  - With 3 turns above, that’s 6 V.
  parts:
  - kind: number
    ask: How many turns does the second coil need?
    right: 2000
    slips:
    - t: 5
      note: More volts need more turns.
    - t: 20
      note: That’s how many times as many.
    reply: 20 times the volts, 20 times the turns.
  - kind: choice
    ask: Why does this work only with a current that goes back and forth?
    right:
    - A steady one makes no change
    wrong:
    - t: A steady one is too weak
      note: It may be as strong as you like.
    - t: A steady one only works in summer
      note: The season has nothing to do with it.
    reply: Without a change, there’s nothing in the second coil.
  prompt: A power plant makes 20,000 V. The line across the country should have 400,000 V. The first coil has 100
    turns.
  reference_answer: 'That’s the reason why the plug has back-and-forth current: you can change its volts so easily.'
  difficulty: 2
  case_of: turns-and-volts
- key: how-much-arrives
  concept: wireless-charging
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: 20 W go in, 12 W reach the battery.'
  - 12 ÷ 20 = 0.6, so 60% arrive.
  - The other 8 W don’t vanish. They’re heat, in plate and phone.
  parts:
  - kind: number
    ask: How many percent arrive?
    right: 70
    slips:
    - t: 30
      note: That’s what’s left behind.
    - t: 1.4
      note: Battery ÷ plug, not the other way around.
    reply: 7 ÷ 10.
  - kind: number
    ask: How many watts become heat?
    right: 3
    slips:
    - t: 7
      note: That’s what gets into the battery.
    - t: 17
      note: 'What goes in must come out somewhere: 10 W.'
    reply: 10 − 7.
  prompt: The plate takes 10 W from the plug. 7 W get into the battery.
  reference_answer: 70% arrive, 3 W of heat. That’s why your phone gets warm.
  difficulty: 2
- key: how-much-arrives-2
  concept: wireless-charging
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: 20 W go in, 12 W reach the battery.'
  - 12 ÷ 20 = 0.6, so 60% arrive.
  - The other 8 W don’t vanish. They’re heat, in plate and phone.
  parts:
  - kind: number
    ask: How many hours does it take to fill it?
    right: 4
    slips:
    - t: 1.6
      note: That would be with all 10 W.
    - t: 64
      note: Divide.
    reply: 16 ÷ 4 = 4 h.
  - kind: number
    ask: How many Wh of heat are made in that time?
    right: 24
    slips:
    - t: 6
      note: That’s in each hour.
    - t: 40
      note: That’s all that went in.
    reply: 6 W for 4 hours.
  prompt: You put the phone down in a hurry, 1 cm off the center. Now the plate takes 10 W, and only 4 W get into
    the battery. It needs 16 Wh.
  reference_answer: 4 hours, and more heat than charge. Put in the middle, it takes half as long.
  difficulty: 2
  case_of: how-much-arrives
- key: how-much-arrives-3
  concept: wireless-charging
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: 20 W go in, 12 W reach the battery.'
  - 12 ÷ 20 = 0.6, so 60% arrive.
  - The other 8 W don’t vanish. They’re heat, in plate and phone.
  parts:
  - kind: number
    ask: How many Wh does the cable take from the plug?
    right: 20
    slips:
    - t: 16.2
      note: More goes in than arrives.
    - t: 18
      note: Some gets lost on the way.
    reply: 18 ÷ 0.9.
  - kind: number
    ask: And the plate?
    right: 30
    slips:
    - t: 10.8
      note: More goes in than arrives.
    reply: 18 ÷ 0.6.
  - kind: number
    ask: How many kWh more is that in a year of 365 days? 1 kWh is 1000 Wh.
    right: 3.65
    slips:
    - t: 3650
      note: That’s in Wh.
    - t: 10
      note: That’s one day, in Wh.
    reply: 10 Wh × 365 = 3650 Wh.
  prompt: With a cable, 90% arrive. On a plate, 60% do. Your battery holds 18 Wh, and you fill it once a day.
  reference_answer: 10 Wh a day, so about 3.65 kWh a year. That’s about one dollar. But for a billion phones, it
    adds up.
  difficulty: 2
  case_of: how-much-arrives
- key: better-or-worse
  concept: wireless-charging
  kind: check
  dimension: application
  format: sort
  groups:
    Better:
    - You move it to the center
    - You take off the thick case
    Worse:
    - A metal ring sticks to its back
    - A book lies between it and the plate
  replies:
  - piece: A book lies between it and the plate
    note: Paper doesn’t stop the field. But it gets weaker with the distance.
  prompt: You put your phone on the plate. What makes it charge better, and what worse?
  reference_answer: The field must go through the phone’s coil, and through nothing else that conducts.
  difficulty: 2
- key: better-or-worse-2
  concept: wireless-charging
  kind: check
  dimension: application
  format: sort
  groups:
    Gets hot:
    - A coin
    - A key
    Stays cold:
    - A wooden ruler
    - A plastic card without a chip
  replies:
  - piece: A plastic card without a chip
    note: Plastic lets no charge through. A card with a chip can be damaged, though.
  prompt: Which of these gets hot on a charging plate, and which doesn’t?
  reference_answer: Only where charge can flow in circles does the field leave heat.
  difficulty: 2
  case_of: better-or-worse
- key: better-or-worse-3
  concept: wireless-charging
  kind: check
  dimension: application
  format: sort
  groups:
    Two coils:
    - An electric toothbrush on its stand
    - A key card at a hotel door
    Something else:
    - A solar calculator
    - A phone on a power bank with a cable
  replies:
  - piece: A key card at a hotel door
    note: The reader in the door feeds it.
  prompt: Where do two coils work together, with no wire between them?
  reference_answer: A wet bathroom is a good place for charging without metal contacts.
  difficulty: 2
  case_of: better-or-worse
- key: true-for-plates
  concept: wireless-charging
  kind: check
  dimension: application
  format: steps
  solved:
  - 'Take another claim: “if it gets warm, it’s broken.”'
  - Even a good plate loses 3 of 10 W. All of that is heat.
  - A bit warm is normal. Too hot to hold isn’t. The claim breaks.
  parts:
  - kind: choice
    ask: Does it?
    right:
    - Not always
    wrong:
    - t: Yes, always
      note: What does it do before it knows that somebody is there?
    inOrder:
    - Yes, always
    - Not always
    reply: Short test pulses, almost nothing.
  - kind: choice
    ask: What shows that?
    right:
    - It stays cold all night without a phone
    wrong:
    - t: A small light is on all the time
      note: The light takes very little. It says nothing about the coil.
    - t: It has a long cable
      note: The cable carries what’s needed, and no more.
    reply: If watts went in, they’d have to become heat.
  prompt: '**Claim:** the plate uses as much power with no phone on it.'
  reference_answer: It pulses now and then. Only when a phone answers does it turn up.
  difficulty: 2
- key: true-for-plates-2
  concept: wireless-charging
  kind: check
  dimension: application
  format: steps
  solved:
  - 'Take another claim: “if it gets warm, it’s broken.”'
  - Even a good plate loses 3 of 10 W. All of that is heat.
  - A bit warm is normal. Too hot to hold isn’t. The claim breaks.
  parts:
  - kind: choice
    ask: Would that work?
    right:
    - Not always
    wrong:
    - t: Yes, always
      note: What happens to the field of a coil when you go away from it?
    inOrder:
    - Yes, always
    - Not always
    reply: It falls very fast, more than with distance × distance.
  - kind: choice
    ask: What would the strong plate do first?
    right:
    - Heat every piece of metal nearby
    wrong:
    - t: Attract the phone across the room
      note: Its field turns around all the time, so it doesn’t pull steadily.
    - t: Make the phone’s battery bigger
      note: Nothing can do that.
    reply: Keys, spoons, the frame of your bed.
  prompt: '**Claim:** the plate could charge a phone across the room if it were stronger.'
  reference_answer: At ten times the distance, only about a thousandth of the field is left. So the phone has to
    lie right on it.
  difficulty: 2
  case_of: true-for-plates
- key: true-for-plates-3
  concept: wireless-charging
  kind: check
  dimension: application
  format: steps
  solved:
  - 'Take another claim: “if it gets warm, it’s broken.”'
  - Even a good plate loses 3 of 10 W. All of that is heat.
  - A bit warm is normal. Too hot to hold isn’t. The claim breaks.
  parts:
  - kind: choice
    ask: Does it hold?
    right:
    - Yes, always
    wrong:
    - t: Not always
      note: Nothing is lost, and nothing can come out of nowhere.
    inOrder:
    - Yes, always
    - Not always
    reply: Energy stays.
  - kind: choice
    ask: The second coil has half the volts. What about its amps?
    right:
    - Twice as many
    wrong:
    - t: Half as many
      note: Then only a quarter of the watts would come out.
    - t: Just as many
      note: Then half of the watts would be gone.
    reply: Half the volts × twice the amps.
  prompt: '**Claim:** in a perfect pair of coils, watts in = watts out.'
  reference_answer: Volts down, amps up, by the same factor.
  difficulty: 2
  case_of: true-for-plates
- key: coil-code
  concept: wireless-charging
  kind: check
  dimension: application
  format: steps
  code:
  - plate, phone, volts = 24, 10, 12
  - print(round(volts * plate / phone, 1))
  solved:
  - 'A smaller one: 100 turns below at 50 V, 20 turns above.'
  - 20 ÷ 100 = 0.2. So 0.2 × 50 = 10 V.
  - More turns above means more volts above. Check that your line does that, too.
  parts:
  - kind: number
    ask: What does it print?
    right: 28.8
    slips:
    - t: 5
      note: That’s right for the phone. What’s on top in line 2?
    reply: 12 × 24 / 10 = 28.8.
  - kind: choice
    ask: What tells you that it’s wrong?
    right:
    - Fewer turns can’t give more volts
    wrong:
    - t: A phone never has 10 turns
      note: Why not? Ten or twelve are usual.
    - t: 12 V is too little for a plate
      note: It’s a usual value.
    reply: The phone’s coil has fewer turns, so it has to have fewer volts.
  prompt: The plate has 24 turns and 12 V, the phone has 10 turns. Read the code before you run it.
  reference_answer: 12 × 10 ÷ 24 = 5 V.
  difficulty: 2
- key: coil-code-2
  concept: wireless-charging
  kind: check
  dimension: application
  format: steps
  code:
  - power_in = 12.5
  - arrives = power_in * 0.6
  - print(power_in - arrives)
  solved:
  - 'A smaller one: 100 turns below at 50 V, 20 turns above.'
  - 20 ÷ 100 = 0.2. So 0.2 × 50 = 10 V.
  - More turns above means more volts above. Check that your line does that, too.
  parts:
  - kind: number
    ask: What does it print?
    right: 5
    slips:
    - t: 7.5
      note: That’s what arrives.
    - t: 0.6
      note: That’s only a part of it.
    reply: 12.5 × 0.6 = 7.5, and 12.5 − 7.5 = 5.
  - kind: choice
    ask: All 5 W stay in the phone, you say. Is that right?
    right:
    - Part of it stays in the plate
    wrong:
    - t: Yes, heat always goes into the phone
      note: The plate’s coil and chip get warm, too.
    - t: No, heat goes back into the plug
      note: It doesn’t go back through the wire.
    reply: Both coils have ohms, and so do both chips.
  prompt: How much heat is in the phone? Read the code before you run it.
  reference_answer: 5 W of heat, shared between plate and phone.
  difficulty: 2
  case_of: coil-code
- key: coil-code-3
  concept: wireless-charging
  kind: check
  dimension: application
  format: steps
  code:
  - gives, phone_says = 10.0, 6.0
  - missing = gives - phone_says
  - 'if missing > 3.5:'
  - '    print("stop:", missing, "W missing")'
  - 'else:'
  - '    print("go on")'
  solved:
  - 'A smaller one: 100 turns below at 50 V, 20 turns above.'
  - 20 ÷ 100 = 0.2. So 0.2 × 50 = 10 V.
  - More turns above means more volts above. Check that your line does that, too.
  parts:
  - kind: choice
    ask: What does it print?
    right:
    - 'stop: 4.0 W missing'
    wrong:
    - t: go on
      note: 10 − 6 = 4. Is that more than 3.5?
    - t: 'stop: 6.0 W missing'
      note: 6 W is what the phone gets.
    reply: 10.0 − 6.0 = 4.0, and that’s more than 3.5.
  - kind: choice
    ask: What could be the reason?
    right:
    - A coin lies in between
    wrong:
    - t: The battery is full
      note: Then it would ask for less, and nothing would be missing.
    - t: It’s dark in the room
      note: The field doesn’t care.
    reply: Something takes 4 W, and it isn’t the phone.
  prompt: A plate looks for metal that doesn’t belong there. Read the code before you run it.
  reference_answer: The phone says what it gets. The plate knows what it gives. If too much is missing, something
    else gets hot.
  difficulty: 2
  case_of: coil-code
- key: wireless-recall-1
  concept: wireless-charging
  kind: end_check
  stage: recall
  dimension: application
  format: blanks
  prompt: Somebody connects the coil of a charging plate directly to a battery, without the chip.
  reference_answer: Only a changing field makes a voltage in the second coil.
  difficulty: 1
  text: The field is {{steady}} now, so the phone’s coil gets {{0 V}}. The chip is needed because it makes the field
    {{change}}.
  decoys:
  - too weak
  - all the volts
  - shine
- key: wireless-recall-2
  concept: wireless-charging
  kind: end_check
  stage: recall
  dimension: application
  format: numeric
  prompt: A plate takes 15 W, and 9 W arrive in the battery. How many percent is that?
  reference_answer: 9 ÷ 15 = 0.6.
  difficulty: 1
  answer: 60
  tolerance: 0
  unit: '%'
- key: wireless-recall-3
  concept: wireless-charging
  kind: end_check
  stage: recall
  dimension: application
  format: blanks
  prompt: A phone with a metal plate for the car holder lies on the charger.
  reference_answer: Metal in between takes the energy. Take it off first.
  difficulty: 1
  text: The field makes {{currents}} in the metal plate, so the plate gets {{hot}}. And {{less}} field gets to the
    coil in the phone.
  decoys:
  - magnets
  - heavy
  - more
- key: wireless-apply-1
  concept: wireless-charging
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A model train needs 12 V. The plug gives 120 V, and the first coil has 500 turns. How many turns does
    the second one need?
  reference_answer: A tenth of the volts, a tenth of the turns.
  difficulty: 2
  answer: 50
  tolerance: 0
- key: wireless-apply-2
  concept: wireless-charging
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A watch charges on a stand that takes 2 W. Half of it arrives. The battery holds 1.2 Wh. How many hours
    does it take?
  reference_answer: 1 W arrives, and 1.2 ÷ 1 = 1.2.
  difficulty: 2
  answer: 1.2
  tolerance: 0
  unit: h
- key: wireless-distinguish-1
  concept: wireless-charging
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: A phone charges slowly on a plate. Is it lying badly, or is its battery old?
  reference_answer: Change the way the energy comes in. If the trouble stays, it’s in the battery.
  difficulty: 3
  groups:
    It’s lying badly:
    - With a cable it charges fast
    - Moved by 1 cm, it gets three times the watts
    The battery is old:
    - It charges slowly with a cable, too
    - It’s full soon, and empty soon
  replies:
  - piece: It’s full soon, and empty soon
    note: Little fits in anymore. The plate isn’t to blame.
- key: wireless-transfer-1
  concept: wireless-charging
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: An induction stove heats a steel pot, but the plate itself stays nearly cold, and a glass pot stays cold
    as well. Why?
  reference_answer: Under the plate lies a coil with a field that changes 30,000 times in a second. Only the metal
    pot has somewhere for charge to flow.
  difficulty: 3
  options:
  - text: Currents run in circles in the steel
    correct: true
  - text: Steel is darker, so it takes up more heat
    note: The stove doesn’t shine at all.
  - text: The glass pushes the field away
    note: The field goes right through.
- key: wireless-transfer-2
  concept: wireless-charging
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: A bike’s chain runs from 40 teeth in front to 10 teeth at the back. You pedal 60 turns a minute. How many
    turns a minute does the back wheel make?
  reference_answer: '4 times fewer teeth, 4 times as often. As with coils, you gain on one side and pay on the other:
    it’s harder to push.'
  difficulty: 2
  answer: 240
  tolerance: 0
- key: wireless-connect-1
  concept: wireless-charging
  kind: end_check
  stage: connect
  dimension: synthesis
  format: fix
  prompt: 'The plate has 30 turns at 15 V, the phone 12 turns: 6 V. The code prints 15. Fix the wrong line.'
  reference_answer: 15 ÷ 30 = 0.5 V for each turn, and 12 turns make 6 V.
  difficulty: 3
  code: true
  lines:
  - plate, phone = 30, 12
  - volts = 15
  - per_turn = volts / phone
  - print(per_turn * phone)
  wrong: 2
  fix: per_turn = volts / plate
  decoys:
  - per_turn = volts * phone
  - per_turn = phone / volts
  replies:
  - piece: per_turn = volts * phone
    note: 180 V for each turn? Much too high.
  - piece: per_turn = phone / volts
    note: Turns for each volt, upside down.
---

## Nothing moves, and it charges {#coils}
<!-- locator: Idea 1 -->
<!-- concept: wireless-charging -->
<!-- short -->

To make a current, you have to move a magnet past a coil. But on a charging plate nothing moves. Or does it?

<!-- figure: 1 -->

### What changes?

<!-- figure: 2 -->

<!-- task: without-a-wire -->

<!-- task: turns-and-volts -->

## Not all of it arrives {#loss}
<!-- locator: Idea 2 -->
<!-- concept: wireless-charging -->
<!-- short -->

### A few millimeters

<!-- figure: 3 -->

<!-- task: how-much-arrives -->

### Something in between

<!-- figure: 4 -->

<!-- task: better-or-worse -->

<!-- task: true-for-plates -->

## Read it before you run it {#together}
<!-- locator: Idea 3 -->
<!-- concept: wireless-charging -->
<!-- short -->

<!-- task: coil-code -->

### Tell a friend
A coil in the plate makes a field that changes all the time. The coil in the phone turns it back into a voltage. What misses the phone’s coil becomes heat.

Next puzzle: in the phone’s coil the current goes back and forth, but a battery needs one way only. What lets charge through in one direction?

## Two coils, one field {#full-coils}
<!-- locator: Full text -->

Send a current back and forth through one coil, and its field grows and shrinks. If a second coil lies in that field, each of its turns gets a voltage. If all of the field goes through both, each turn gets the same:

**volts above ÷ volts below = turns above ÷ turns below**

With iron inside both coils, nearly all of the field stays together. That’s a transformer. Without iron and with glass in between, as in your phone, some of the field misses the second coil. But it doesn’t have to touch.

## Why so fast? {#full-speed}
<!-- locator: Full text -->

In the plug, current goes back and forth 50 or 60 times in a second. A charging plate does it 100,000 to 200,000 times. Volts go with how fast the field changes. So at a high speed, small coils with few turns are enough.

But the faster it changes, the more it heats pieces of metal that lie around. That’s why plates look for them.

## What the heat does {#full-heat}
<!-- locator: Full text -->

The cable loses 10%, the plate 30 to 50%. All of it becomes heat, and some of it in your phone. Batteries age faster when they’re warm. So phones slow down their charging when they get too hot.

It helps to put the phone exactly in the middle. New phones have a ring of small magnets for that: they pull it into place.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Faraday’s Law of Induction](https://openstax.org/books/college-physics-2e/pages/23-2-faradays-law-of-induction-lenzs-law) in College Physics 2e by OpenStax, a free textbook.
