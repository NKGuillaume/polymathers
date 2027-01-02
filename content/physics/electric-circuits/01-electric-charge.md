---
slug: electric-charge
title: Electric charge
objectives:
- 'Keep the books on charge: what one side gains, the other one loses'
- Say whether two things pull or push, and how much harder when they get closer
- Tell a charged thing from a neutral one by one simple test
concepts:
- electric-charge
exercises:
- key: who-gave-to-whom
  concept: electric-charge
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - 'A smaller one: cup and cloth start at 0. After rubbing, the cup has +2.'
  - Only electrons move, and each of them is negative. So the cup lost some, and the cloth has them now.
  - Both together still have 0, so the cloth has −2.
  parts:
  - kind: number
    ask: Which charge does your hair have now?
    right: 6
    slips:
    - t: -6
      note: Then there would be −12 more in the world than before.
    - t: 0
      note: The balloon’s −6 came from somewhere.
    reply: −6 + 6 = 0, as before.
  - kind: choice
    ask: What moved?
    right:
    - Electrons, from hair to balloon
    wrong:
    - t: Positive charge, from balloon to hair
      note: The positive parts sit tight in the atoms. Only electrons get around.
    - t: New charge, made by the rubbing
      note: Rubbing only moves charge. It can’t make any.
    reply: Electrons are negative. Where they go, it gets negative.
  prompt: You rub a balloon on your hair. Both start with a charge of 0. Afterward the balloon has −6.
  reference_answer: The total stays at 0. The balloon got electrons, and your hair misses them.
  difficulty: 2
- key: who-gave-to-whom-2
  concept: electric-charge
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - 'A smaller one: cup and cloth start at 0. After rubbing, the cup has +2.'
  - Only electrons move, and each of them is negative. So the cup lost some, and the cloth has them now.
  - Both together still have 0, so the cloth has −2.
  parts:
  - kind: number
    ask: Which charge does the hat have?
    right: -4
    slips:
    - t: 4
      note: Then the total would have gone up by 8.
    - t: 0
      note: What your hair misses must be somewhere.
    reply: 4 − 4 = 0.
  - kind: choice
    ask: Why does your hair stand up?
    right:
    - Each hair has the same kind of charge
    wrong:
    - t: The hat pulled it up, and it stays that way
      note: The hat is off, and the hair still stands.
    - t: Charged hair is lighter than other hair
      note: It’s the push between the hairs, not the weight.
    reply: All hairs are positive, so they push each other away.
  prompt: You pull off a wool hat. The hat started with 0 and so did your hair. Now your hair has +4.
  reference_answer: The hat has the electrons. The hairs are all positive, so they keep apart.
  difficulty: 2
  case_of: who-gave-to-whom
- key: who-gave-to-whom-3
  concept: electric-charge
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - 'A smaller one: cup and cloth start at 0. After rubbing, the cup has +2.'
  - Only electrons move, and each of them is negative. So the cup lost some, and the cloth has them now.
  - Both together still have 0, so the cloth has −2.
  parts:
  - kind: number
    ask: Which charge do they have together?
    right: 6
    slips:
    - t: 10
      note: The −2 counts against the +8.
    reply: 8 − 2 = 6.
  - kind: number
    ask: They share it evenly. How much does each have now?
    right: 3
    slips:
    - t: 6
      note: That’s both together.
    - t: 5
      note: 'Add first: 8 − 2. Then share.'
    reply: Half of 6.
  prompt: Two equal metal balls. One has +8, the other −2. You let them touch, and then pull them apart.
  reference_answer: 'The total is 6 before and after. Equal balls share it: 3 each.'
  difficulty: 2
  case_of: who-gave-to-whom
- key: pull-or-push
  concept: electric-charge
  kind: check
  dimension: application
  format: sort
  groups:
    Pull together:
    - +3 and −1
    - −5 and +5
    Push apart:
    - +3 and +1
    - −2 and −4
  replies:
  - piece: +3 and −1
    note: Different signs. The sizes don’t have to match.
  - piece: −2 and −4
    note: Both negative, so equal signs.
  prompt: Two things hang side by side. What do they do?
  reference_answer: Different signs pull, equal signs push. How big the numbers are changes only how hard.
  difficulty: 2
- key: pull-or-push-2
  concept: electric-charge
  kind: check
  dimension: application
  format: sort
  groups:
    A has a plus:
    - A moves away from B
    - A moves toward a ball with −2
    A has a minus:
    - A moves toward B
    - A moves away from a ball with −2
  replies:
  - piece: A moves toward a ball with −2
    note: Different signs pull.
  prompt: Ball A is charged, but you don’t know how. B has +2. What do you see?
  reference_answer: 'Away from a plus or toward a minus: A has a plus.'
  difficulty: 2
  case_of: pull-or-push
- key: pull-or-push-3
  concept: electric-charge
  kind: check
  dimension: application
  format: sort
  groups:
    Jumps to the comb:
    - A bit of paper with charge 0
    - A bit with the other sign
    Jumps away:
    - A bit with the same sign as the comb
    - A bit that touched the comb and took some of its charge
  replies:
  - piece: A bit of paper with charge 0
    note: The comb pulls one kind of its charge closer. The closer part wins.
  prompt: You hold a charged comb over some bits. Each bit is free to move. What does it do?
  reference_answer: Even something with charge 0 is pulled, because its own charges shift a little. After touching,
    it has the same sign.
  difficulty: 2
  case_of: pull-or-push
- key: how-much-harder
  concept: electric-charge
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: two charges push with 9. You move them 3 times as far apart.'
  - 'Distance counts twice: 3 × 3 = 9 times weaker.'
  - 9 ÷ 9 = 1 is left. Closer works the same way, only the other way around.
  parts:
  - kind: number
    ask: You bring them to 3 cm. What’s the force now, in mN?
    right: 8
    slips:
    - t: 4
      note: 'Half the distance counts twice: 2 × 2 times as strong.'
    - t: 1
      note: Closer means stronger.
    reply: '2 × 2 = 4 times as strong: 4 × 2 = 8 mN.'
  - kind: number
    ask: At 3 cm, you put 3 times the charge on one of them. And now, in mN?
    right: 24
    slips:
    - t: 72
      note: Only the distance counts twice. The charge counts once.
    - t: 11
      note: Times, not plus.
    reply: 3 × 8 = 24 mN.
  prompt: Two charged balls are 6 cm apart. They push each other with a force of 2 mN.
  reference_answer: 'Half as far: 4 times the force. 3 times the charge: 3 times the force.'
  difficulty: 2
- key: how-much-harder-2
  concept: electric-charge
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: two charges push with 9. You move them 3 times as far apart.'
  - 'Distance counts twice: 3 × 3 = 9 times weaker.'
  - 9 ÷ 9 = 1 is left. Closer works the same way, only the other way around.
  parts:
  - kind: number
    ask: How strong is it at twice the distance?
    right: 25
    slips:
    - t: 50
      note: Distance counts twice.
    - t: 200
      note: Farther means weaker.
    reply: 100 ÷ 4 = 25.
  - kind: number
    ask: And at 10 times the distance?
    right: 1
    slips:
    - t: 10
      note: 10 × 10 = 100 times weaker.
    reply: 100 ÷ 100 = 1.
  prompt: An electron is pulled by the middle of its atom. Say the force is 100 at the usual distance.
  reference_answer: 'Twice as far: a quarter. Ten times as far: a hundredth. That’s why the outer electrons get
    away most easily.'
  difficulty: 2
  case_of: how-much-harder
- key: how-much-harder-3
  concept: electric-charge
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: two charges push with 9. You move them 3 times as far apart.'
  - 'Distance counts twice: 3 × 3 = 9 times weaker.'
  - 9 ÷ 9 = 1 is left. Closer works the same way, only the other way around.
  parts:
  - kind: number
    ask: What’s the force now, in mN?
    right: 48
    slips:
    - t: 24
      note: That’s with one of them doubled. Now double the other one, too.
    reply: 2 × 2 × 12 = 48 mN.
  - kind: number
    ask: How many times as far apart must they be to get back to 12 mN?
    right: 2
    slips:
    - t: 4
      note: 'Distance counts twice: 4 times as far would make it 16 times weaker.'
    reply: '2 × 2 = 4 times weaker: 48 ÷ 4 = 12.'
  prompt: Two charged balls pull each other with 12 mN. You double both charges.
  reference_answer: Each charge counts once, the distance counts twice.
  difficulty: 2
  case_of: how-much-harder
- key: true-for-charge
  concept: electric-charge
  kind: check
  dimension: application
  format: steps
  solved:
  - 'Take another claim: “a big thing pulls harder on a small one than the small one pulls back.”'
  - Hang both on threads and look how hard each of them is pulled.
  - The forces are equal, always. The small one only gives way more easily. The claim breaks.
  parts:
  - kind: choice
    ask: Does it hold?
    right:
    - Not always
    wrong:
    - t: Yes, always
      note: Does a balloon stick to your wall?
    inOrder:
    - Yes, always
    - Not always
    reply: It pulls on neutral things as well.
  - kind: choice
    ask: Which test does show that both are charged?
    right:
    - They push each other away
    wrong:
    - t: They pull each other and then stick
      note: A neutral wall does that, too.
    - t: Both were rubbed for a long time
      note: Rubbing often works, but it’s no proof.
    reply: A push takes two charged things with the same sign.
  prompt: '**Claim:** if a charged balloon pulls on a thing, that thing is charged, too.'
  reference_answer: A pull proves only that one of them is charged. A push proves it for both.
  difficulty: 2
- key: true-for-charge-2
  concept: electric-charge
  kind: check
  dimension: application
  format: steps
  solved:
  - 'Take another claim: “a big thing pulls harder on a small one than the small one pulls back.”'
  - Hang both on threads and look how hard each of them is pulled.
  - The forces are equal, always. The small one only gives way more easily. The claim breaks.
  parts:
  - kind: choice
    ask: Is that so?
    right:
    - Not always
    wrong:
    - t: Yes, always
      note: What’s your hand made of?
    inOrder:
    - Yes, always
    - Not always
    reply: It’s full of both kinds, equally many.
  - kind: choice
    ask: What shows that?
    right:
    - A neutral comb can be charged by rubbing
    wrong:
    - t: A neutral comb doesn’t pull on paper
      note: That shows only that the two kinds cancel.
    - t: A neutral comb weighs just as much
      note: Weight tells you nothing here.
    reply: If there were no charges in it, there would be none to move.
  prompt: '**Claim:** a thing with charge 0 has no charges in it.'
  reference_answer: Neutral means balanced, not empty.
  difficulty: 2
  case_of: true-for-charge
- key: true-for-charge-3
  concept: electric-charge
  kind: check
  dimension: application
  format: steps
  solved:
  - 'Take another claim: “a big thing pulls harder on a small one than the small one pulls back.”'
  - Hang both on threads and look how hard each of them is pulled.
  - The forces are equal, always. The small one only gives way more easily. The claim breaks.
  parts:
  - kind: choice
    ask: Does it hold?
    right:
    - Yes, always
    wrong:
    - t: Not always
      note: Try to make a single charge without its partner. Nobody has managed it yet.
    inOrder:
    - Yes, always
    - Not always
    reply: No experiment has ever broken this rule.
  - kind: choice
    ask: Two things in the box were at 0. One now has −7. What do you know?
    right:
    - The rest of the box has +7
    wrong:
    - t: The other thing has +7, for sure
      note: Maybe the walls got some of it.
    - t: The box is at −7 now
      note: Nothing came in, so the box stays at 0.
    reply: Somewhere in the box. Not necessarily on the other thing.
  prompt: '**Claim:** in a closed box, the total charge stays what it is, whatever goes on inside.'
  reference_answer: Charge moves around, but the total stays. That’s as firm as anything in physics.
  difficulty: 2
  case_of: true-for-charge
- key: why-it-sticks
  concept: electric-charge
  kind: check
  dimension: application
  format: order
  items:
  - The balloon takes electrons from your hair
  - Its minus pushes electrons in the wall away
  - Near the balloon, the wall is a bit positive
  - Plus is closer than minus, so the pull wins
  - The balloon sticks
  decoys:
  - The wall gives its charge to the balloon
  replies:
  - piece: The wall gives its charge to the balloon
    note: Then the balloon would lose its charge and fall. In a dry room it sticks for hours.
  - piece: Near the balloon, the wall is a bit positive
    before: Its minus pushes electrons in the wall away
    note: Something has to move in the wall first.
  prompt: You rub a balloon and it sticks to the wall. Build the chain. One piece doesn’t belong.
  reference_answer: The wall stays neutral. Its charges only shift a bit, and the closer ones count more.
  difficulty: 2
- key: why-it-sticks-2
  concept: electric-charge
  kind: check
  dimension: application
  format: order
  items:
  - Your shoes rub electrons off the carpet
  - They spread over your body
  - Your finger gets close to the metal
  - The pull gets so strong that the air lets them through
  - A spark jumps
  decoys:
  - The metal handle makes new electrons
  replies:
  - piece: The metal handle makes new electrons
    note: Nothing makes electrons here. They came from the carpet.
  - piece: The pull gets so strong that the air lets them through
    before: Your finger gets close to the metal
    note: From far away the pull is too weak.
  prompt: You walk over a carpet and reach for the door handle. Build the chain. One piece doesn’t belong.
  reference_answer: Charge collects, gets close, then breaks through the air.
  difficulty: 2
  case_of: why-it-sticks
- key: why-it-sticks-3
  concept: electric-charge
  kind: check
  dimension: application
  format: order
  items:
  - The phone puts a little charge under the glass
  - Your finger comes close
  - The charge pulls the opposite kind into your fingertip
  - More charge fits on that spot of the phone
  - The chip notices on which spot
  decoys:
  - Your finger pushes the glass down
  replies:
  - piece: Your finger pushes the glass down
    note: It works with the lightest touch. But it doesn’t work with a wooden stick.
  - piece: The charge pulls the opposite kind into your fingertip
    before: Your finger comes close
    note: First the finger has to be there.
  prompt: A phone finds your finger on its glass. Build the chain. One piece doesn’t belong.
  reference_answer: Your finger doesn’t press anything. It’s enough that charge can move in it.
  difficulty: 2
  case_of: why-it-sticks
- key: charge-code
  concept: electric-charge
  kind: check
  dimension: application
  format: steps
  code:
  - force_at_1 = 36
  - d = 3
  - print(force_at_1 / d)
  solved:
  - 'A smaller one: force 8 at distance 1, and now the distance is 2.'
  - Divided by the distance once, you get 4. Divided twice, you get 2.
  - Nature divides twice. So `/ d` must be `/ d**2`.
  parts:
  - kind: number
    ask: What does it print?
    right: 12
    slips:
    - t: 4
      note: That’s what nature does. How often does line 3 divide?
    reply: 36 / 3 = 12.
  - kind: choice
    ask: Which change makes it right?
    right:
    - Divide by d * d
    wrong:
    - t: Multiply by d
      note: Farther would mean stronger then.
    - t: Divide by 2 * d
      note: That’s 6. Distance counts twice, and that means d × d.
    reply: 36 ÷ 9 = 4.
  prompt: Two charges push with 36 at a distance of 1. What is it at 3? Read the code before you run it.
  reference_answer: The right force is 36 ÷ (3 × 3) = 4.
  difficulty: 2
- key: charge-code-2
  concept: electric-charge
  kind: check
  dimension: application
  format: steps
  code:
  - charges = [9, 0, -3]
  - total = sum(charges)
  - print(total / len(charges))
  solved:
  - 'A smaller one: force 8 at distance 1, and now the distance is 2.'
  - Divided by the distance once, you get 4. Divided twice, you get 2.
  - Nature divides twice. So `/ d` must be `/ d**2`.
  parts:
  - kind: number
    ask: What does it print?
    right: 2
    slips:
    - t: 6
      note: That’s the total. One more step follows.
    - t: 4
      note: The −3 counts against the others.
    reply: 9 + 0 − 3 = 6, and 6 / 3 = 2.
  - kind: choice
    ask: What does the code take for granted?
    right:
    - All three balls are the same size
    wrong:
    - t: All three balls start with a plus
      note: One of them has −3, and that’s fine.
    - t: The balls are far apart
      note: They have to touch.
    reply: A bigger ball would take more than its third.
  prompt: Three balls touch and part again. Read the code before you run it.
  reference_answer: 'Add with the signs, then share: 6 ÷ 3 = 2. Nothing is wrong here, as long as the balls are
    equal.'
  difficulty: 2
  case_of: charge-code
- key: charge-code-3
  concept: electric-charge
  kind: check
  dimension: application
  format: steps
  code:
  - a = -2
  - b = -3
  - print("push" if a * b > 0 else "pull")
  solved:
  - 'A smaller one: force 8 at distance 1, and now the distance is 2.'
  - Divided by the distance once, you get 4. Divided twice, you get 2.
  - Nature divides twice. So `/ d` must be `/ d**2`.
  parts:
  - kind: choice
    ask: What does it print?
    right:
    - push
    wrong:
    - t: pull
      note: −2 × −3 is +6. Look at line 3.
    reply: −2 × −3 = 6, and 6 is more than 0.
  - kind: choice
    ask: What happens if one of them is 0?
    right:
    - It says “pull”, and that can even be true
    wrong:
    - t: It says “push”, and that’s wrong
      note: 0 is not more than 0.
    - t: It stops with an error
      note: 0 is a fine number.
    reply: A charged comb does pull neutral paper. But the code didn’t think of that.
  prompt: Do two charges pull or push? Read the code before you run it.
  reference_answer: Equal signs give a plus, and that’s a push.
  difficulty: 2
  case_of: charge-code
- key: charge-recall-1
  concept: electric-charge
  kind: end_check
  stage: recall
  dimension: application
  format: blanks
  prompt: You pull a shirt out of the dryer, and a sock sticks to it. Both had a charge of 0 before.
  reference_answer: The total stays at 0, and different signs pull.
  difficulty: 1
  text: The shirt has −3 now, so the sock has {{+3}}. They stick because their signs are {{different}}. In the dryer,
    {{electrons}} moved.
  decoys:
  - −3
  - equal
  - atoms
- key: charge-recall-2
  concept: electric-charge
  kind: end_check
  stage: recall
  dimension: application
  format: numeric
  prompt: Two charged beads are 2 cm apart and push with 18 mN. You pull them to 6 cm. Which force is left, in mN?
  reference_answer: '3 times as far: 9 times weaker. 18 ÷ 9 = 2.'
  difficulty: 1
  answer: 2
  tolerance: 0
  unit: mN
- key: charge-recall-3
  concept: electric-charge
  kind: end_check
  stage: recall
  dimension: application
  format: blanks
  prompt: Two strips of tape were pulled off the same roll. You hold them side by side, and they fly apart.
  reference_answer: Only a push proves that both are charged.
  difficulty: 1
  text: So {{both}} of them are charged, and with {{the same}} sign. If they had come together, one of them could
    be {{neutral}}.
  decoys:
  - one
  - different
  - heavy
- key: charge-apply-1
  concept: electric-charge
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: Three equal metal balls have +10, −4 and 0. All three touch, then you part them. How much does each have?
  reference_answer: 10 − 4 + 0 = 6, shared by 3.
  difficulty: 2
  answer: 2
  tolerance: 0
- key: charge-apply-2
  concept: electric-charge
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A lamp is part of a closed loop. In each second, 0.5 units of charge go in through one wire. How many
    have come out through the other wire after 10 s?
  reference_answer: Charge doesn’t get used up, and it doesn’t pile up in the lamp.
  difficulty: 2
  answer: 5
  tolerance: 0
- key: charge-distinguish-1
  concept: electric-charge
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: You want to know whether a pen is charged. You have a ball that is surely positive. What does each result
    tell you?
  reference_answer: The ball has its own charge, so it’s pulled by a neutral pen as well. Only a push is proof.
  difficulty: 3
  groups:
    The pen is charged:
    - The ball is pushed away from it
    - It makes a second pen fly off
    You still can’t say:
    - The ball is pulled to it
    - The pen was rubbed with wool
  replies:
  - piece: The ball is pulled to it
    note: The ball would pull on a neutral pen, too.
- key: charge-transfer-1
  concept: electric-charge
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: A tanker truck is connected to the ground with a cable before the fuel flows. What’s the cable for?
  reference_answer: Flowing fuel rubs on the hose, and charge collects. Without a way out, it could jump as a spark.
  difficulty: 3
  options:
  - text: Charge from the rubbing fuel can run off
    correct: true
  - text: The ground gives the pump more power
    note: No power comes through that cable.
  - text: The fuel gets heavier and flows faster
    note: Charge has nothing to do with its weight.
- key: charge-transfer-2
  concept: electric-charge
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: A lamp shines on a wall. Like the force between charges, its light gets 4 times weaker at twice the distance.
    At 1 m it’s 90. What is it at 3 m?
  reference_answer: 3 × 3 = 9 times weaker.
  difficulty: 2
  answer: 10
  tolerance: 0
- key: charge-connect-1
  concept: electric-charge
  kind: end_check
  stage: connect
  dimension: synthesis
  format: fix
  prompt: Two charges of 2 and 3 push with 54 at a distance of 1 (the 9 stands for nature’s own number). At a distance
    of 3 it should print 6. Fix the wrong line.
  reference_answer: 9 × 2 × 3 ÷ 9 = 6.
  difficulty: 3
  code: true
  lines:
  - k = 9
  - q1, q2, d = 2, 3, 3
  - force = k * q1 * q2 / d
  - print(force)
  wrong: 2
  fix: force = k * q1 * q2 / d**2
  decoys:
  - force = k * (q1 + q2) / d**2
  - force = k * q1 * q2 * d**2
  replies:
  - piece: force = k * (q1 + q2) / d**2
    note: Twice one charge has to double the force. With a plus it doesn’t.
  - piece: force = k * q1 * q2 * d**2
    note: Farther has to be weaker.
---

## Rip, rub, and something moves {#kinds}
<!-- locator: Idea 1 -->
<!-- concept: electric-charge -->
<!-- short -->

Everything in your phone runs on tiny things that push and pull each other. You can meet them with a roll of tape.

<!-- figure: 1 -->

### Two kinds, one rule

<!-- figure: 2 -->

<!-- task: who-gave-to-whom -->

<!-- task: pull-or-push -->

## Closer is a lot stronger {#force}
<!-- locator: Idea 2 -->
<!-- concept: electric-charge -->
<!-- short -->

### Twice as far

<!-- figure: 3 -->

<!-- task: how-much-harder -->

### But the wall is neutral

<!-- figure: 4 -->

<!-- task: why-it-sticks -->

<!-- task: true-for-charge -->

## Read it before you run it {#together}
<!-- locator: Idea 3 -->
<!-- concept: electric-charge -->
<!-- short -->

<!-- task: charge-code -->

### Tell a friend
There are two kinds of charge. Equal ones push, different ones pull, and twice as close means 4 times as hard. Nobody makes or destroys charge, it only moves.

Next puzzle: the balloon pulls on the wall without touching it. How does the wall know that there’s a balloon?

## Where charge comes from {#full-atoms}
<!-- locator: Full text -->

Every atom has a heavy, positive middle and light, negative electrons around it. Usually there are as many of one kind as of the other, so from outside you notice nothing. That’s what neutral means.

Rub two materials on each other, and one of them takes some electrons from the other. Hair loses them to a balloon. Now the balloon has too many, the hair too few. Both are charged, with the same number and different signs.

One electron is almost nothing. In a flash from your finger to the door handle, about a trillion of them jump.

## How strong? {#full-coulomb}
<!-- locator: Full text -->

The force grows with each of the two charges, and it falls with the distance, twice over:

**force = k × charge 1 × charge 2 ÷ (distance × distance)**

Twice as far: a quarter. Three times as far: a ninth. It’s the same pattern as for gravity. But between two electrons, the electric push is far, far stronger than their gravity: by a 4 with 42 zeros.

Why don’t you notice it, then? Because plus and minus cancel almost perfectly in everything around you.

## What lets charge through {#full-conductors}
<!-- locator: Full text -->

In metals, some electrons belong to no atom in particular. They can move through the whole piece. So metals are **conductors**. In glass, rubber and plastic, each electron stays at home. Those are **insulators**: you can charge them, and the charge stays where you put it.

That’s why a wire is metal inside and plastic outside. And that’s why a balloon can keep its charge for hours in dry air, but a metal spoon in your hand can’t: through you, it runs off.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Static Electricity and Charge](https://openstax.org/books/college-physics-2e/pages/18-1-static-electricity-and-charge-conservation-of-charge) and [Coulomb’s Law](https://openstax.org/books/college-physics-2e/pages/18-3-coulombs-law) in College Physics 2e by OpenStax, a free textbook.
- [Balloons and Static Electricity](https://phet.colorado.edu/en/simulations/balloons-and-static-electricity) by PhET: rub a balloon and watch the charges.
