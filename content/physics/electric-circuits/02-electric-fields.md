---
slug: electric-fields
title: Electric fields
objectives:
- Find the field at a spot with a small test charge
- Predict the force on any other charge at that spot
- Add the fields of two charges, with their directions
concepts:
- electric-field
exercises:
- key: measure-the-field
  concept: electric-field
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - 'A smaller one: a charge of 4 µC feels 12 mN.'
  - Each µC feels 12 ÷ 4 = 3 mN. That’s the field at this spot.
  - Put 10 µC there, and it feels 10 × 3 = 30 mN. Put −10 µC there, and it’s 30 mN the other way.
  parts:
  - kind: number
    ask: How strong is the field there, in mN for each µC?
    right: 5
    slips:
    - t: 20
      note: 'Divide: how much does each single µC get?'
    - t: 0.2
      note: Upside down. The force belongs on top.
    reply: 10 ÷ 2 = 5 mN for each µC.
  - kind: number
    ask: You take it away and put +6 µC in the same place. Which force acts on it, in mN?
    right: 30
    slips:
    - t: 10
      note: More charge feels more.
    - t: 60
      note: 6 µC, and each gets 5 mN.
    reply: 6 × 5 = 30 mN.
  - kind: choice
    ask: And if it’s −6 µC?
    right:
    - 30 mN to the left
    wrong:
    - t: 30 mN to the right
      note: A minus is pulled where a plus is pushed away.
    - t: No force at all
      note: The field works on both kinds.
    reply: Same strength, other direction.
  prompt: You hold a test charge of +2 µC at some spot. It’s pushed to the right with 10 mN.
  reference_answer: The field is 5 mN for each µC, to the right. A minus feels it the other way around.
  difficulty: 2
- key: measure-the-field-2
  concept: electric-field
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - 'A smaller one: a charge of 4 µC feels 12 mN.'
  - Each µC feels 12 ÷ 4 = 3 mN. That’s the field at this spot.
  - Put 10 µC there, and it feels 10 × 3 = 30 mN. Put −10 µC there, and it’s 30 mN the other way.
  parts:
  - kind: number
    ask: Which force acts on a charge of 0.5 µC, in mN?
    right: 100
    slips:
    - t: 400
      note: You divided. Half a µC gets half of it.
    reply: 0.5 × 200 = 100 mN.
  - kind: choice
    ask: An electron flies through. Which way is it bent?
    right:
    - Down
    wrong:
    - t: Up
      note: Up is for a plus. An electron has a minus.
    - t: It flies on straight
      note: It has a charge, so it feels the field.
    reply: The field points to where a plus is pushed.
  prompt: Inside an old TV, the field is 200 mN for each µC, upward.
  reference_answer: A plus goes along with the field, an electron goes against it.
  difficulty: 2
  case_of: measure-the-field
- key: measure-the-field-3
  concept: electric-field
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - 'A smaller one: a charge of 4 µC feels 12 mN.'
  - Each µC feels 12 ÷ 4 = 3 mN. That’s the field at this spot.
  - Put 10 µC there, and it feels 10 × 3 = 30 mN. Put −10 µC there, and it’s 30 mN the other way.
  parts:
  - kind: number
    ask: Which field do you find, in mN for each µC?
    right: 4
    slips:
    - t: 36
      note: Divide, don’t multiply.
    reply: 12 ÷ 3 = 4.
  - kind: choice
    ask: And your friend?
    right:
    - The same as you
    wrong:
    - t: Twice as much
      note: Twice the force, but shared by twice the charge.
    - t: Half as much
      note: 24 ÷ 6. Work it out.
    reply: 24 ÷ 6 = 4. The field belongs to the spot, not to the charge you use.
  prompt: At one spot, a charge of +3 µC feels 12 mN. A friend uses +6 µC in the same place and gets 24 mN.
  reference_answer: 'Both find 4. That’s why you divide: what’s left says something about the place alone.'
  difficulty: 2
  case_of: measure-the-field
- key: which-way
  concept: electric-field
  kind: check
  dimension: application
  format: sort
  groups:
    To the right:
    - 2 cm to the right of +Q
    - 9 cm to the right of +Q
    To the left:
    - 2 cm to the left of +Q
    - 5 cm to the left of +Q
  replies:
  - piece: 9 cm to the right of +Q
    note: Weaker, but still away from it.
  prompt: A big +Q sits in the middle of a line. Which way does the field point at each spot?
  reference_answer: A field points away from a plus. How far away changes only how strong it is.
  difficulty: 2
- key: which-way-2
  concept: electric-field
  kind: check
  dimension: application
  format: sort
  groups:
    To the right:
    - 3 cm to the left of −Q
    - 8 cm to the left of −Q
    To the left:
    - 3 cm to the right of −Q
    - 6 cm to the right of −Q
  replies:
  - piece: 3 cm to the left of −Q
    note: A plus there would be pulled to −Q, so to the right.
  prompt: A big −Q sits in the middle of a line. Which way does the field point at each spot?
  reference_answer: A field points toward a minus. From its left side, that’s to the right.
  difficulty: 2
  case_of: which-way
- key: which-way-3
  concept: electric-field
  kind: check
  dimension: application
  format: sort
  groups:
    To the right:
    - A grain with +1
    - A drop with +40
    To the left:
    - A single electron
    - A speck with −3
  replies:
  - piece: A drop with +40
    note: 40 times the force, but the same way as +1.
  - piece: A single electron
    note: It has a minus.
  prompt: The field points to the right. Which way is each of these pushed?
  reference_answer: Plus goes along with the field, minus goes against it.
  difficulty: 2
  case_of: which-way
- key: add-two-fields
  concept: electric-field
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: the first charge makes 5 to the right, the second one 2 to the left.'
  - 'They pull in different directions, so take one away from the other: 5 − 2 = 3.'
  - 'The bigger one wins: 3 to the right.'
  parts:
  - kind: number
    ask: How strong is the field there?
    right: 5
    slips:
    - t: 11
      note: They point in different directions. So they work against each other.
    reply: 8 − 3 = 5.
  - kind: choice
    ask: Which way?
    right:
    - To the right
    wrong:
    - t: To the left
      note: A is stronger here.
    - t: Both ways at once
      note: 'At one spot there’s only one field: the sum.'
    reply: The bigger one wins.
  prompt: At one spot, charge A makes a field of 8 to the right. Charge B makes one of 3 to the left.
  reference_answer: 8 to the right and 3 to the left leave 5 to the right.
  difficulty: 2
- key: add-two-fields-2
  concept: electric-field
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: the first charge makes 5 to the right, the second one 2 to the left.'
  - 'They pull in different directions, so take one away from the other: 5 − 2 = 3.'
  - 'The bigger one wins: 3 to the right.'
  parts:
  - kind: number
    ask: How strong is the field here?
    right: 8
    slips:
    - t: 0
      note: Away from +Q is to the right. Toward −Q is to the right as well.
    reply: 'Both to the right: 4 + 4 = 8.'
  - kind: number
    ask: You swap −Q for another +Q. How strong is it now?
    right: 0
    slips:
    - t: 8
      note: Now one of them pushes to the right and the other to the left.
    reply: 4 − 4 = 0.
  prompt: You stand in the middle between +Q and −Q. +Q is on your left, and each of them makes a field of 4 here.
  reference_answer: Plus and minus help each other in between. Two equal ones cancel right in the middle.
  difficulty: 2
  case_of: add-two-fields
- key: add-two-fields-3
  concept: electric-field
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: the first charge makes 5 to the right, the second one 2 to the left.'
  - 'They pull in different directions, so take one away from the other: 5 − 2 = 3.'
  - 'The bigger one wins: 3 to the right.'
  parts:
  - kind: number
    ask: How strong is its field at your spot?
    right: 1
    slips:
    - t: 3
      note: Three times as far, and distance counts twice.
    reply: 9 ÷ 9 = 1.
  - kind: number
    ask: Another charge makes 4 to the left there. How strong is the field in all?
    right: 3
    slips:
    - t: 5
      note: One points to the right, one to the left.
    reply: 4 − 1 = 3, to the left.
  prompt: A plus sits on the left and makes a field of 9 at 1 cm. Your spot is 3 cm to the right of it.
  reference_answer: '1 to the right, 4 to the left: 3 to the left.'
  difficulty: 2
  case_of: add-two-fields
- key: true-for-fields
  concept: electric-field
  kind: check
  dimension: application
  format: steps
  solved:
  - 'Take another claim: “where the field is 0, there are no charges around.”'
  - Stand right in the middle between two equal plus charges.
  - Both push equally hard, from both sides. The field is 0, and the charges are still there. The claim breaks.
  parts:
  - kind: choice
    ask: Does it hold?
    right:
    - Yes, always
    wrong:
    - t: Not always
      note: Would the next charge be pushed if you put it there?
    inOrder:
    - Yes, always
    - Not always
    reply: The test charge only shows it. It doesn’t make it.
  - kind: choice
    ask: What’s a good comparison?
    right:
    - A slope is there, even without a ball on it
    wrong:
    - t: A sound is there only if somebody hears it
      note: The air swings without you as well.
    - t: A shadow goes away when the lamp goes out
      note: Nobody switches off the charge that makes the field.
    reply: The ball only shows which way is down.
  prompt: '**Claim:** the field at a spot is there even if no test charge sits in it.'
  reference_answer: The big charge makes the field all around it. Any charge that gets there feels it.
  difficulty: 2
- key: true-for-fields-2
  concept: electric-field
  kind: check
  dimension: application
  format: steps
  solved:
  - 'Take another claim: “where the field is 0, there are no charges around.”'
  - Stand right in the middle between two equal plus charges.
  - Both push equally hard, from both sides. The field is 0, and the charges are still there. The claim breaks.
  parts:
  - kind: choice
    ask: Does it hold?
    right:
    - Yes, always
    wrong:
    - t: Not always
      note: The charge isn’t 0, or you couldn’t call it a charge. So what must be 0?
    inOrder:
    - Yes, always
    - Not always
    reply: Force = charge × field. If the force is 0 and the charge isn’t, the field is.
  - kind: choice
    ask: Your radio is silent in a metal elevator. What could be the reason?
    right:
    - Charge in the metal shifts
    wrong:
    - t: The metal swallows all sounds
      note: The radio waves don’t even get in. It’s not about sound.
    - t: Inside metal there is no charge
      note: It’s full of electrons that can move. That’s the point.
    reply: The electrons in the metal shift until the field inside is almost gone.
  prompt: '**Claim:** if a charge feels no force, there’s no field at that spot.'
  reference_answer: No force on a charge means no field. And a closed metal box makes just such a place.
  difficulty: 2
  case_of: true-for-fields
- key: true-for-fields-3
  concept: electric-field
  kind: check
  dimension: application
  format: steps
  solved:
  - 'Take another claim: “where the field is 0, there are no charges around.”'
  - Stand right in the middle between two equal plus charges.
  - Both push equally hard, from both sides. The field is 0, and the charges are still there. The claim breaks.
  parts:
  - kind: choice
    ask: Does it?
    right:
    - Not always
    wrong:
    - t: Yes, always
      note: 'Work it out: 4 mN on 1 µC, and 8 mN on 2 µC.'
    inOrder:
    - Yes, always
    - Not always
    reply: 4 for each µC, both times.
  - kind: choice
    ask: What does double, then?
    right:
    - The force
    wrong:
    - t: The distance
      note: Nobody moved anything.
    - t: The big charge that makes the field
      note: It’s the same one as before.
    reply: Twice the charge, twice the force, the same field.
  prompt: '**Claim:** twice as much test charge means twice as much field.'
  reference_answer: The field is the force for each bit of charge. So the test charge drops out.
  difficulty: 2
  case_of: true-for-fields
- key: from-here-to-there
  concept: electric-field
  kind: check
  dimension: application
  format: order
  items:
  - You connect the battery
  - At this end, electrons are pushed together
  - The field along the wire changes, almost at the speed of light
  - Electrons at the far end feel it and start to move
  - The lamp goes on
  decoys:
  - One electron races from the battery to the lamp
  replies:
  - piece: One electron races from the battery to the lamp
    note: Electrons drift through a wire slower than a snail. They were all there before.
  - piece: Electrons at the far end feel it and start to move
    before: The field along the wire changes, almost at the speed of light
    note: They need something to feel first.
  prompt: In a wire, an electron moves at one end, and at the other end something happens. Build the chain. One
    piece doesn’t belong.
  reference_answer: The electrons crawl, but the field rushes ahead. That’s why the lamp is on at once.
  difficulty: 2
- key: from-here-to-there-2
  concept: electric-field
  kind: check
  dimension: application
  format: order
  items:
  - Bits of ice rub on each other in the cloud
  - The bottom of the cloud gets a minus
  - The field between cloud and ground gets stronger
  - The air gives way and lets charge through
  - A lightning bolt
  decoys:
  - The ground makes new charge
  replies:
  - piece: The ground makes new charge
    note: 'Its own charges only shift: plus gathers below the cloud.'
  - piece: The air gives way and lets charge through
    before: The field between cloud and ground gets stronger
    note: At a weak field, air doesn’t let anything through.
  prompt: A thunderstorm builds up. Put the steps in order. One piece doesn’t belong.
  reference_answer: Air gives way at about 3 million newtons for each coulomb. Then it lets charge through.
  difficulty: 2
  case_of: from-here-to-there
- key: from-here-to-there-3
  concept: electric-field
  kind: check
  dimension: application
  format: order
  items:
  - A radio wave reaches the metal
  - Its field pushes electrons in the metal
  - They shift until they cancel the field inside
  - No field gets to the antenna
  - The phone shows no network
  decoys:
  - The metal makes the phone’s battery weak
  replies:
  - piece: The metal makes the phone’s battery weak
    note: The battery doesn’t notice the box at all.
  - piece: They shift until they cancel the field inside
    before: Its field pushes electrons in the metal
    note: They shift because the field pushes them.
  prompt: You put your phone in a closed metal box. Build the chain. One piece doesn’t belong.
  reference_answer: Charge that can move cancels the field. That’s what shields are made of.
  difficulty: 2
  case_of: from-here-to-there
- key: field-code
  concept: electric-field
  kind: check
  dimension: application
  format: steps
  code:
  - '# charges of 9 at 0 and at 4, I am at 1'
  - from_left = 9 / 1**2
  - from_right = 9 / 3**2
  - print(from_left + from_right)
  solved:
  - 'A smaller one: on a line, a plus of 4 sits at 0, and you stand at 2. Its field is 4 ÷ (2 × 2) = 1.'
  - 'You’re to the right of it, so it points to the right: +1.'
  - 'On the other side, at −2, it’s just as strong, but to the left: −1.'
  parts:
  - kind: number
    ask: What does it print?
    right: 10
    slips:
    - t: 8
      note: That’s what it should be. Look at the sign in the last line.
    - t: 9
      note: That’s the first one alone.
    reply: 9 / 1 + 9 / 9 = 10.
  - kind: choice
    ask: What should the last line do?
    right:
    - Take the second one away
    wrong:
    - t: Take the average of the two
      note: Fields add up. Nobody shares anything.
    - t: Nothing else, it’s right
      note: The charge at 4 is to your right. Which way does it push?
    reply: 'The one at 4 pushes you to the left: 9 − 1 = 8.'
  prompt: Two plus charges sit at 0 and at 4. You stand at 1. To the right counts as plus. Read the code before
    you run it.
  reference_answer: The left one pushes to the right with 9, the right one to the left with 1. The field is 8.
  difficulty: 2
- key: field-code-2
  concept: electric-field
  kind: check
  dimension: application
  format: steps
  code:
  - 'force = 14    # on the test charge'
  - charge = 2
  - field = force / charge
  - print(field * -1)
  solved:
  - 'A smaller one: on a line, a plus of 4 sits at 0, and you stand at 2. Its field is 4 ÷ (2 × 2) = 1.'
  - 'You’re to the right of it, so it points to the right: +1.'
  - 'On the other side, at −2, it’s just as strong, but to the left: −1.'
  parts:
  - kind: number
    ask: What does it print?
    right: -7
    slips:
    - t: 7
      note: Look at the sign of the electron.
    - t: -28
      note: 'Line 3 divides first: 14 / 2.'
    reply: 14 / 2 = 7, and 7 × −1 = −7.
  - kind: choice
    ask: What does the minus mean?
    right:
    - It’s pushed the other way
    wrong:
    - t: It’s pushed less hard than nothing
      note: A minus is a direction here.
    - t: There’s a mistake in the code
      note: Nothing is wrong. Electrons go against the field.
    reply: 7, but to the left.
  prompt: You measure a field with a charge of 2, and then use it for an electron, charge −1. Read the code before
    you run it.
  reference_answer: The field is +7. The electron has a minus, so it goes the other way.
  difficulty: 2
  case_of: field-code
- key: field-code-3
  concept: electric-field
  kind: check
  dimension: application
  format: steps
  code:
  - far = 8 / 2**2
  - near = 8 / 1**2
  - print(near / far)
  solved:
  - 'A smaller one: on a line, a plus of 4 sits at 0, and you stand at 2. Its field is 4 ÷ (2 × 2) = 1.'
  - 'You’re to the right of it, so it points to the right: +1.'
  - 'On the other side, at −2, it’s just as strong, but to the left: −1.'
  parts:
  - kind: number
    ask: What does it print?
    right: 4
    slips:
    - t: 2
      note: Distance counts twice.
    - t: 0.25
      note: Line 3 puts the closer one on top.
    reply: (8 / 1) / (8 / 4) = 4.
  - kind: choice
    ask: And if the charge was 80 instead of 8?
    right:
    - It would still print 4
    wrong:
    - t: It would print 40
      note: Both lines get 10 times as much, so what’s left when you divide?
    - t: It would print 0.4
      note: Both lines change equally.
    reply: How many times as strong depends only on the distances.
  prompt: The field of one charge, closer and closer. Read the code before you run it.
  reference_answer: 'Half as far: 4 times the field, for any charge.'
  difficulty: 2
  case_of: field-code
- key: field-recall-1
  concept: electric-field
  kind: end_check
  stage: recall
  dimension: application
  format: blanks
  prompt: A charge of +5 µC feels 20 mN upward. Next, a −2 µC charge will sit in the same place.
  reference_answer: 20 ÷ 5 = 4, and 2 × 4 = 8. A minus goes against the field.
  difficulty: 1
  text: The field there is {{4}} mN for each µC. The −2 µC charge will feel {{8}} mN, {{downward}}.
  decoys:
  - '100'
  - '10'
  - upward
- key: field-recall-2
  concept: electric-field
  kind: end_check
  stage: recall
  dimension: application
  format: numeric
  prompt: At your spot, one charge makes a field of 7 to the left, another one makes 10 to the right. How strong
    is the field in all?
  reference_answer: 10 − 7 = 3, to the right.
  difficulty: 1
  answer: 3
  tolerance: 0
- key: field-recall-3
  concept: electric-field
  kind: end_check
  stage: recall
  dimension: application
  format: blanks
  prompt: Two charges sit on a table, a plus on the left and a minus on the right. You look at the middle between
    them.
  reference_answer: Both point to the right.
  difficulty: 1
  text: The field of the plus points {{away from it}}, the field of the minus points {{toward it}}. So in the middle,
    they {{help each other}}.
  decoys:
  - cancel
  - nowhere
- key: field-apply-1
  concept: electric-field
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: Air lets a spark through at 3000 mN for each µC. Your finger makes 750 at 2 mm from a handle, and the
    field grows with 1 over distance × distance. At how many mm does the spark jump?
  reference_answer: 750 × 4 = 3000, so at half the distance.
  difficulty: 3
  answer: 1
  tolerance: 0
  unit: mm
- key: field-apply-2
  concept: electric-field
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: In an ink printer, drops with 0.002 µC fly through a field of 1500 mN for each µC. Which force bends them,
    in mN?
  reference_answer: 0.002 × 1500 = 3.
  difficulty: 2
  answer: 3
  tolerance: 0
  unit: mN
- key: field-distinguish-1
  concept: electric-field
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: What belongs to the spot, and what belongs to the charge you put there?
  reference_answer: The field is there before. The force takes both, the field and the charge.
  difficulty: 3
  groups:
    To the spot:
    - How strong the field is
    - Which way a plus would be pushed
    To the charge you put there:
    - How strong the force on it is
    - Whether it goes along with the field or against it
  replies:
  - piece: How strong the force on it is
    note: Twice the charge there, twice the force.
- key: field-transfer-1
  concept: electric-field
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: A weather map shows the wind at every spot with an arrow. In what way is it like an electric field?
  reference_answer: 'A map of arrows: that’s a good picture of a field. What you put there only feels it.'
  difficulty: 3
  options:
  - text: Each spot has a strength and a direction
    correct: true
  - text: The arrows show things that are moving there
    note: In a field, nothing has to move at all.
  - text: The arrows are only there where a flag hangs
    note: The wind blows without a flag, too.
- key: field-transfer-2
  concept: electric-field
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: 'Gravity has a field as well: on Earth, each kg is pulled with 10 N. On the Moon, a rock of 5 kg is pulled
    with 8 N. How strong is the field there, in N for each kg?'
  reference_answer: 8 ÷ 5 = 1.6. Force for each kg, as before it was for each µC.
  difficulty: 3
  answer: 1.6
  tolerance: 0
  unit: N for each kg
- key: field-connect-1
  concept: electric-field
  kind: end_check
  stage: connect
  dimension: synthesis
  format: fix
  prompt: A charge of 3 feels a force of 12. Another one, with −2, goes to the same spot. The code should print
    −8. Fix the wrong line.
  reference_answer: 12 ÷ 3 = 4, and 4 × −2 = −8.
  difficulty: 3
  code: true
  lines:
  - force = 12
  - test_charge = 3
  - field = force * test_charge
  - print(field * -2)
  wrong: 2
  fix: field = force / test_charge
  decoys:
  - field = test_charge / force
  - field = force - test_charge
  replies:
  - piece: field = test_charge / force
    note: 'That’s 0.25: charge for each bit of force.'
  - piece: field = force - test_charge
    note: Newtons minus coulombs makes no sense.
---

## The spot knows {#spot}
<!-- locator: Idea 1 -->
<!-- concept: electric-field -->
<!-- short -->

How does a charge push another one without touching it? It changes the space around it. And you can measure that.

<!-- figure: 1 -->

### One number for each spot

<!-- figure: 2 -->

<!-- task: measure-the-field -->

<!-- task: which-way -->

## Two charges, one field {#sum}
<!-- locator: Idea 2 -->
<!-- concept: electric-field -->
<!-- short -->

### Walk from one to the other

<!-- figure: 3 -->

<!-- task: add-two-fields -->

<!-- task: true-for-fields -->

### No network in the box

<!-- figure: 4 -->

<!-- task: from-here-to-there -->

## Read it before you run it {#together}
<!-- locator: Idea 3 -->
<!-- concept: electric-field -->
<!-- short -->

<!-- task: field-code -->

### Tell a friend
A charge fills the space around it with a field. The field says how hard each bit of charge would be pushed there, and which way. Fields of several charges add up.

Next puzzle: a battery makes a field all along a wire. How hard does it push, and how much gets through?

## What is a field? {#full-field}
<!-- locator: Full text -->

Put a small charge at a spot and measure the force. Divide by the charge. What’s left no longer depends on the charge you used. It belongs to the spot:

**field = force ÷ charge**

In the usual units that’s newtons for each coulomb, N/C. 1 mN for each µC is 1000 N/C.

The other way around, it tells you the force on any other charge: **force = charge × field**. If the charge has a minus, the force points the other way.

## How to draw it {#full-lines}
<!-- locator: Full text -->

Draw lines that start at plus and end at minus, and always follow the field. Where the lines are close together, the field is strong. Near a single charge they’re packed, farther away they spread out.

Lines never cross. At each spot a charge can be pushed in only one direction.

Between two flat plates, one with plus and one with minus, all lines run straight across, equally far apart. There the field is the same everywhere. Under the glass of your phone there are such tiny plates.

## Nobody waits for the electrons {#full-signal}
<!-- locator: Full text -->

In a copper wire, electrons drift at less than a millimeter in a second. But the lamp is on at once. That’s because they don’t have to come from the battery. They’re in the whole wire already, and what rushes ahead is the change of the field: in a cable at about 200,000,000 m/s.

That’s the same kind of thing as light. In fact, a field that changes and runs on through space is what light is. You’ll build one in the unit on signals.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Electric Field](https://openstax.org/books/college-physics-2e/pages/18-4-electric-field-concept-of-a-field-revisited) in College Physics 2e by OpenStax, a free textbook.
- [Charges and Fields](https://phet.colorado.edu/en/simulations/charges-and-fields) by PhET: put charges on a board and see the arrows.
