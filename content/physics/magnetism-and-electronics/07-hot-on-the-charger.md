---
slug: hot-on-the-charger
title: Hot on the charger
objectives:
- Tell a bad battery from a bad charger by one measurement
- Find out where the missing watts go
- Say which result would prove you wrong
concepts:
- claim-and-evidence
exercises:
- key: hot-and-slow
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  confidence: true
  code:
  - with a cable     18 W, cool
  - plate gives      10 W
  - phone gets       3 W
  - ring on back     70 degrees
  solved:
  - 'A smaller case: a plate gives 8 W, and the phone gets 5. So 3 W are missing.'
  - 'Missing watts are heat. Feel where it’s hot: that’s who took them.'
  - Then change only that, and measure the same two numbers again.
  parts:
  - kind: choice
    ask: 'Your claim: what’s going on?'
    right:
    - The metal ring eats up the field
    wrong:
    - t: The battery is worn out
      note: Line 1 says that it takes 18 W with a cable.
    - t: The plate is too weak
      note: It gives 10 W. But where do they go?
    - t: The phone’s coil is broken
      note: Then it would get 0 W.
    reply: A ring for a car holder sticks to the back of the phone.
  - kind: line
    ask: 'Your evidence: tap the line that backs you up.'
    right: 4
    miss: Line 1 clears the battery. Lines 2 and 3 show that 7 W are missing. Which line shows who has them?
    isLog: true
    reply: 'Hot metal in a changing field: that’s where they are.'
  - kind: fix
    ask: 'Your fix: what should the customer do before charging?'
    text: 'before charging: {{take off the ring}}'
    tiles:
    - t: take off the glass
      note: The field goes through glass without any trouble.
    - t: turn off the screen
      note: That saves a little. But 7 W are missing.
    reply: Then the field reaches the coil.
  - kind: choice
    ask: What would prove you wrong?
    right:
    - Without the ring, it still gets 3 W
    wrong:
    - t: Without the ring, it gets 7 W
      note: That’s what you expect.
    - t: With a second ring, it gets only 1 W
      note: That speaks for you.
    reply: Then something else takes the watts.
  prompt: 'A customer writes: “On your plate, my phone gets really hot and barely charges. The battery must be dying!”'
  reference_answer: 10 W go in, 3 W arrive. The ring is a coil with one thick turn, and it gets hot.
  difficulty: 4
- key: hot-and-slow-2
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  confidence: true
  code:
  - plate gives          10 W
  - phone gets           4 W
  - moved by 12 mm       7 W
  - metal on the back    none
  solved:
  - 'A smaller case: a plate gives 8 W, and the phone gets 5. So 3 W are missing.'
  - 'Missing watts are heat. Feel where it’s hot: that’s who took them.'
  - Then change only that, and measure the same two numbers again.
  parts:
  - kind: choice
    ask: 'Your claim: what’s going on?'
    right:
    - The phone often lies off the center
    wrong:
    - t: The plate fails every second night
      note: Line 3 says that a small move is enough to fix it.
    - t: There’s metal between them
      note: Line 4 says there isn’t.
    - t: The phone’s battery is too small
      note: It’s full on some nights.
    reply: In the dark, it lands somewhere else each time.
  - kind: line
    ask: 'Your evidence: tap the line that backs you up.'
    right: 3
    miss: Lines 1 and 2 show that watts are missing. Which line shows what brings them back?
    isLog: true
    reply: Only the place has changed, and 7 W arrive.
  - kind: fix
    ask: 'Your fix: how far off the center should it lie, at most?'
    text: 'off the center: at most {{3 mm}}'
    tiles:
    - t: 3 cm
      note: At 12 mm, more than half is lost already.
    - t: 30 mm
      note: 'That’s the same as 3 cm: nearly nothing would arrive.'
    reply: A mark on the plate is enough. Or a phone with magnets.
  - kind: choice
    ask: What would prove you wrong?
    right:
    - Exactly in the center, it gets only 4 W on some nights
    wrong:
    - t: At the edge, it gets only 4 W every night
      note: That speaks for you.
    - t: Exactly in the center, it gets 7 W every night
      note: That’s what you expect.
    reply: Then it isn’t the place.
  prompt: 'A customer writes: “Some nights it’s full in the morning, some nights it’s half empty and warm. Your
    plate is broken!”'
  reference_answer: The field is strong only right above the coil. 12 mm cost more than a third of it.
  difficulty: 4
  case_of: hot-and-slow
- key: hot-and-slow-3
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  confidence: true
  code:
  - cable          full in 25 min
  - plate          full in 60 min
  - battery, new   16 Wh
  - battery, now   7 Wh
  solved:
  - 'A smaller case: a plate gives 8 W, and the phone gets 5. So 3 W are missing.'
  - 'Missing watts are heat. Feel where it’s hot: that’s who took them.'
  - Then change only that, and measure the same two numbers again.
  parts:
  - kind: choice
    ask: 'Your claim: what’s going on?'
    right:
    - The battery is old and holds little
    wrong:
    - t: The plate fills it only halfway
      note: The phone says 100%, with the cable as well.
    - t: The plate is too strong
      note: It gives less than the cable.
    - t: The phone forgets to charge
      note: It’s full quickly, every time.
    reply: 'Full soon and empty soon: little fits in.'
  - kind: line
    ask: 'Your evidence: tap the line that backs you up.'
    right: 4
    miss: Lines 1 and 2 show that it’s full soon, whoever charges it. Which line says why?
    isLog: true
    reply: Less than half of what it was.
  - kind: fix
    ask: 'Your fix: what should be replaced?'
    text: 'replace: {{the battery}}'
    tiles:
    - t: the plate
      note: With the cable, it’s the same.
    - t: the cable
      note: With the plate, it’s the same.
    reply: After four years, that’s normal.
  - kind: choice
    ask: What would prove you wrong?
    right:
    - With a new battery, it’s still empty by noon
    wrong:
    - t: With a new battery, it lasts until night
      note: That’s what you expect.
    - t: With another plate, it’s still empty by noon
      note: That speaks for you.
    reply: Then something in the phone takes too many watts.
  prompt: 'A customer writes: “Since I use your plate, my battery is full in no time and empty by noon. Your plate
    has ruined it!”'
  reference_answer: 'The same trouble with cable and plate: so it’s neither of them. The battery holds 7 of 16 Wh.'
  difficulty: 4
  case_of: hot-and-slow
- key: battery-or-charger
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  code:
  - battery 20%         7 W, 36 degrees
  - battery 60%         7 W, 37 degrees
  - battery 90%         2 W, 34 degrees
  - then phone 2, 20%   7 W
  solved:
  - 'A smaller case: phone A charges slowly on a plate, and phone B charges fast on it.'
  - So the plate can do it. Look at phone A.
  - If both were slow, you’d look at the plate, or at what feeds it.
  parts:
  - kind: choice
    ask: 'Your claim: what’s going on?'
    right:
    - The phone asks for less when it’s nearly full
    wrong:
    - t: The plate gets too hot after an hour
      note: Line 3 says 34 degrees. That’s cooler than before.
    - t: The battery is broken
      note: Nearly full, each of them takes less.
    - t: The field gets used up over time
      note: A field doesn’t get used up.
    reply: That protects the battery.
  - kind: line
    ask: 'Your evidence: tap the line that clears the plate.'
    right: 4
    miss: Lines 1 to 3 show what happens. Which line shows that the plate can still give its 7 W?
    isLog: true
    reply: Right afterward, another phone gets the full 7 W.
  - kind: number
    ask: At 90%, how many Wh come in during half an hour?
    right: 1
    slips:
    - t: 2
      note: That’s in a whole hour.
    - t: 4
      note: Half an hour at 2 W.
    reply: 2 W × 0.5 h.
  prompt: 'A customer writes: “At first it charges fast, then slower and slower. Your plate gets tired!”'
  reference_answer: Nothing is broken. Near the end, every phone slows down on purpose, with a cable, too.
  difficulty: 4
- key: battery-or-charger-2
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  code:
  - home, wall plug           7 W
  - office, laptop port       1.5 W
  - office, phone 2           1.5 W
  - plate at the office       cool
  solved:
  - 'A smaller case: phone A charges slowly on a plate, and phone B charges fast on it.'
  - So the plate can do it. Look at phone A.
  - If both were slow, you’d look at the plate, or at what feeds it.
  parts:
  - kind: choice
    ask: 'Your claim: what’s going on?'
    right:
    - The laptop’s port gives the plate too little
    wrong:
    - t: The plate was damaged on the way
      note: At home it works again.
    - t: The office has a weaker field
      note: The plate makes its own.
    - t: The phone is used more at the office
      note: Phone 2 gets just as little there.
    reply: The plate can’t give more than it gets.
  - kind: line
    ask: 'Your evidence: tap the line that clears the phone.'
    right: 3
    miss: Line 1 says that all is well at home. Line 2 says that it isn’t at the office. Which line shows that it’s
      not about this one phone?
    isLog: true
    reply: Another phone has the same trouble there.
  - kind: number
    ask: The port has 5 V and gives at most 0.5 A. How many watts is that?
    right: 2.5
    slips:
    - t: 10
      note: Volts × amps.
    - t: 5.5
      note: Times, not plus.
    reply: 5 × 0.5. And some of it gets lost on the plate.
  prompt: 'A customer writes: “At home your plate is great. At the office, the same plate hardly charges at all.”'
  reference_answer: 2.5 W go in, so 7 W can’t come out. Take a real charger to the office.
  difficulty: 4
  case_of: battery-or-charger
- key: battery-or-charger-3
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  code:
  - garage, navigation on   7 W, 38 degrees
  - sun, battery at 40%     0 W
  - sun, phone              46 degrees
  solved:
  - 'A smaller case: phone A charges slowly on a plate, and phone B charges fast on it.'
  - So the plate can do it. Look at phone A.
  - If both were slow, you’d look at the plate, or at what feeds it.
  parts:
  - kind: choice
    ask: 'Your claim: what’s going on?'
    right:
    - The phone is too hot, so it stops charging
    wrong:
    - t: The plate in the car is too weak
      note: In the garage, it gives 7 W.
    - t: The battery is full
      note: Line 2 says 40%.
    - t: Navigation takes more than 7 W
      note: In the garage, it’s on as well, and it’s fine.
    reply: The sun and the plate heat it together.
  - kind: line
    ask: 'Your evidence: tap the line that backs you up.'
    right: 3
    miss: Line 1 shows that the plate is fine. Which line shows what’s different in the sun?
    isLog: true
    reply: At 46 degrees, each phone pauses to protect its battery.
  - kind: number
    ask: In the garage, 7 W come in and navigation takes 4 W. How many Wh does the battery gain in 2 hours?
    right: 6
    slips:
    - t: 14
      note: Navigation takes some of it.
    - t: 3
      note: That’s in one hour.
    reply: 3 W for 2 hours.
  prompt: 'A customer writes: “In the car it says it’s charging, but the percent don’t go up. Is the plate in the
    car too weak?”'
  reference_answer: Put it in front of the air vent, not in the sun. The pause is no fault, it’s protection.
  difficulty: 4
  case_of: battery-or-charger
- key: which-test-decides
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  code:
  - my phone, my plate         2 W
  - friend’s phone, my plate   2 W
  - my phone, with a cable     18 W
  - my plate                   2 years old
  solved:
  - 'A smaller case: you blame the plate. “Phone is hot” fits a bad plate and a bad phone.'
  - “Another phone on this plate is hot, too” fits only the plate.
  - Look for the line where only one suspect is left.
  parts:
  - kind: line
    ask: Which line backs you up best?
    right: 2
    miss: Line 1 fits both. Line 3 clears your battery, but not the coil in your phone. Which line has the plate,
      but not your phone?
    isLog: true
    reply: Another phone, the same plate, the same trouble.
  - kind: choice
    ask: Which result would speak against you?
    right:
    - On your friend’s plate, your phone gets 2 W, too
    wrong:
    - t: On your friend’s plate, your phone gets 7 W
      note: That speaks for you.
    - t: On your plate, a third phone gets 2 W
      note: That speaks for you.
    reply: Then your phone has a trouble of its own.
  prompt: 'You claim: **“It’s the plate, not my phone.”**'
  reference_answer: Swap one of the two and see whether the trouble stays. That’s the quickest test there is.
  difficulty: 3
- key: which-test-decides-2
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  code:
  - case on, plate     3 W
  - case off, plate    7 W
  - case on, cable     18 W
  - case               4 mm thick
  solved:
  - 'A smaller case: you blame the plate. “Phone is hot” fits a bad plate and a bad phone.'
  - “Another phone on this plate is hot, too” fits only the plate.
  - Look for the line where only one suspect is left.
  parts:
  - kind: line
    ask: Which line backs you up best?
    right: 2
    miss: Line 1 is the trouble. Line 3 is about the cable, where a case doesn’t matter.
    isLog: true
    reply: Without the case, 7 W arrive.
  - kind: choice
    ask: When you took off the case, you also put the phone down anew. How do you rule out that it was the place?
    right:
    - Put the case back on, and aim for the same place
    wrong:
    - t: Put the phone down without the case once more
      note: Then you know nothing more about the case.
    - t: Weigh the case and measure how thick it is
      note: The number alone won’t tell you.
    reply: If it’s at 3 W again in the same place, it’s the case.
  prompt: 'You claim: **“The thick case is to blame.”**'
  reference_answer: 'Two things changed at once: case and place. A good test changes only one.'
  difficulty: 3
  case_of: which-test-decides
- key: which-test-decides-3
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  code:
  - plate and game     46 degrees
  - plate, no game     36 degrees
  - game, no plate     44 degrees
  - neither            30 degrees
  solved:
  - 'A smaller case: you blame the plate. “Phone is hot” fits a bad plate and a bad phone.'
  - “Another phone on this plate is hot, too” fits only the plate.
  - Look for the line where only one suspect is left.
  parts:
  - kind: line
    ask: Which line backs you up best?
    right: 3
    miss: In line 1, both are at work. Line 2 shows what the plate does alone. Which line has the game, but no plate?
    isLog: true
    reply: Almost as hot, without any plate.
  - kind: choice
    ask: What’s your advice?
    right:
    - Charge first, then play
    wrong:
    - t: Throw the plate away
      note: Alone, it makes only 36 degrees.
    - t: Play only on the plate
      note: Then both heat it.
    reply: Each on its own is fine.
  prompt: 'You claim: **“The game makes my phone hot, not the plate.”**'
  reference_answer: 'Take one away at a time: first the game, then the plate. So you see who does how much.'
  difficulty: 3
  case_of: which-test-decides
- key: charger-recall-1
  concept: claim-and-evidence
  kind: end_check
  stage: recall
  dimension: application
  format: blanks
  prompt: A phone charges slowly on the plate and slowly with a cable. Another phone is fast on both.
  reference_answer: The trouble goes along with the phone.
  difficulty: 1
  text: So the {{plate}} is fine, and the trouble is in {{the first phone}}. If a new battery {{changes nothing}},
    you look further inside it.
  decoys:
  - cable works badly
  - the second phone
  - helps
- key: charger-recall-2
  concept: claim-and-evidence
  kind: end_check
  stage: recall
  dimension: application
  format: order
  prompt: A phone gets hot on a plate and charges slowly. In which order do you find out why?
  reference_answer: First see how much is missing, then who has it, then one change, then the test.
  difficulty: 1
  items:
  - Measure what goes in and what arrives
  - Look for where the missing watts make heat
  - Change only that one thing
  - Measure the same two numbers again
- key: charger-apply-1
  concept: claim-and-evidence
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A plate gives 12 W. The phone says that it gets 8 W. You claim that a coin takes half of what’s missing.
    How many watts must disappear when you take the coin away, if you’re right?
  reference_answer: 4 W are missing, and half of it is 2 W.
  difficulty: 2
  answer: 2
  tolerance: 0
  unit: W
- key: charger-distinguish-1
  concept: claim-and-evidence
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Which clue points to the battery, and which to the charger?
  reference_answer: Swap one of them. The trouble stays with the guilty one.
  difficulty: 3
  groups:
    The battery:
    - It’s full very soon and empty very soon
    - It’s the same with every charger
    The charger:
    - Every phone is slow on it
    - With another charger, all is fine
  replies:
  - piece: It’s the same with every charger
    note: Then the chargers have an alibi.
- key: charger-transfer-1
  concept: claim-and-evidence
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: A pan gets hot slowly on the stove. Which test tells you best whether it’s the pan or the stove?
  reference_answer: Same stove, other pan. If that one is slow as well, it’s the stove.
  difficulty: 3
  options:
  - text: Put another pan on the same spot
    correct: true
  - text: Put the same pan there once more, and wait longer
    note: Nothing has changed, so you learn nothing.
  - text: Cook something else in the same pan
    note: Pan and stove are still the same.
- key: charger-connect-1
  concept: claim-and-evidence
  kind: end_check
  stage: connect
  dimension: synthesis
  format: sort
  prompt: 'You claim: “My e-bike’s charger is broken, not its battery.” Which results speak for you, which against?'
  reference_answer: Swap them crosswise, and see where the trouble goes.
  difficulty: 3
  groups:
    For you:
    - My friend’s charger fills my battery in the normal time
    - My charger gives 0 V with nothing connected
    Against you:
    - My charger fills my friend’s battery just fine
    - My battery is at 60% after an hour with any charger
  replies:
  - piece: My charger fills my friend’s battery just fine
    note: A broken charger couldn’t do that.
---

## Hot, and hardly charged {#incident}
<!-- locator: Idea 1 -->
<!-- concept: claim-and-evidence -->
<!-- short -->

You work for a company that makes charging plates. Every morning, angry mail is waiting. Most people blame the plate. Some are right.

Say what’s wrong, point to what shows it, fix it, then say what would prove you wrong. In the lists, “gives” is what the plate sends out, and “gets” is what arrives in the battery.

<!-- task: hot-and-slow -->

<!-- task: battery-or-charger -->

<!-- task: which-test-decides -->

### Case closed
Missing watts always show up as heat somewhere. And to tell a bad battery from a bad charger, you don’t need any tools: swap one of them, and watch where the trouble goes.

## Battery, plate or in between? {#full-incident}
<!-- locator: Full text -->

**Swap one.** Same plate, other phone: still slow? Then it’s the plate or what feeds it. Same phone, cable instead of plate: still slow? Then it’s the phone or its battery.

**Count the watts.** What goes in and doesn’t arrive becomes heat. Look for the hot spot: a coin, a ring, the edge of the coil.

**Know what’s normal.** A plate loses 30% or more. A phone slows down when it’s nearly full, and it stops when it’s too hot. A battery that’s four years old holds less.

**An old battery** is full soon and empty soon, with every charger. That’s its fingerprint.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Faraday’s Law of Induction](https://openstax.org/books/college-physics-2e/pages/23-2-faradays-law-of-induction-lenzs-law) and [Electric Power and Energy](https://openstax.org/books/college-physics-2e/pages/20-4-electric-power-and-energy) in College Physics 2e by OpenStax, a free textbook.
