---
slug: the-crate-that-never-slows
title: The crate that never slows
objectives:
- Say in one sentence what a game gets wrong about friction
- Tell missing friction from friction that only behaves oddly
- Fix the cause, and name what would prove you wrong
concepts:
- claim-and-evidence
exercises:
- key: never-slows
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  code:
  - crate   20 kg, v = 6 m/s
  - floor   flat, sliding number 0.3
  - key     released, push = 0 N
  - rule    rub = -0.3 * support * way
  - rule    way = sign(push)
  - result  rub = 0 N
  solved:
  - 'Another game: a fan blows only while you hold the key, but papers should fly on after that.'
  - 'Claim: the wind follows the key. The line “wind = key” is there only if that’s true.'
  - '“The papers stop” only repeats the complaint. Fix: wind follows the fan’s own speed.'
  - If the papers stop while the key is held, the claim was wrong.
  parts:
  - kind: choice
    ask: 'Your claim: what’s going on?'
    right:
    - The rubbing follows the push, not the sliding
    wrong:
    - t: This floor is as smooth as ice
      note: Line 2 gives it a sliding number of 0.3.
    - t: The crate is far too heavy for this floor to slow it
      note: 'The mass cancels: heavy and light ones lose the same speed each second.'
    - t: Somebody is still pushing it
      note: Line 3 says that the key is released.
    reply: No push, so way is 0, and then the friction is 0 as well.
  - kind: line
    ask: 'Your evidence: tap the line that backs you up.'
    right: 5
    miss: Lines 1 to 3 are true and tell you what ought to happen. Line 6 repeats the trouble. Line 4 is right,
      if it gets the right way.
    reply: sign(0) is 0. The moment you let go, the friction is switched off.
    isLog: true
  - kind: fix
    ask: 'Your fix: rub against the sliding.'
    text: way = {{sign(v)}}
    tiles:
    - t: sign(-push)
      note: The push is 0, so this is still 0.
    - t: '1'
      note: Right for a crate going right. One going left would be pushed along.
    reply: Now rub = −60 N. It loses 3 m/s each second and stops after 2 s.
    typed:
    - way = sign(v)
    slips:
    - t: way = v
      note: That makes the friction grow with the speed.
  - kind: choice
    ask: What would prove you wrong?
    right:
    - The friction is 0 even while you push it along
    wrong:
    - t: A crate at rest stays at rest
      note: It should, with your bug and without it.
    - t: The crate slows down sooner if the floor is rougher
      note: 'It should: the number is bigger there.'
    reply: While you push, way isn’t 0. If the friction is missing there too, look somewhere else.
  prompt: 'A player writes: “I give a crate one shove on the flat floor and let go. It slides on forever!”'
  reference_answer: Friction works against the sliding, whoever pushes. Take the way from the velocity, and the
    crate loses 3 m/s every second.
  difficulty: 4
- key: never-slows-2
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  code:
  - 'slope   0 degrees: rub = 0 N'
  - 'slope   30 degrees: rub = 30 N'
  - crate   20 kg, earth = 200 N
  - rule    support = earth*sin(slope)
  - rule    rub = 0.3 * support
  - sound   scraping, plays as it should
  solved:
  - 'Another game: a fan blows only while you hold the key, but papers should fly on after that.'
  - 'Claim: the wind follows the key. The line “wind = key” is there only if that’s true.'
  - '“The papers stop” only repeats the complaint. Fix: wind follows the fan’s own speed.'
  - If the papers stop while the key is held, the claim was wrong.
  parts:
  - kind: choice
    ask: 'Your claim: what’s going on?'
    right:
    - On flat ground, the floor’s push comes out as 0
    wrong:
    - t: The flat floor has no friction number
      note: Line 5 uses 0.3 for every floor.
    - t: The crate has no weight while it’s on the flat floor
      note: Line 3 says 200 N, whatever the slope.
    - t: The slope pushes the crate harder
      note: A slope carries less of the weight than a flat floor does.
    reply: No push from the floor, no friction. And flat ground carries the whole weight.
  - kind: line
    ask: 'Your evidence: tap the line that backs you up.'
    right: 4
    miss: Lines 1 and 2 are the complaint in numbers. Lines 3 and 5 are right.
    reply: sin 0° is 0, so a flat floor would push with 0 N. It has to be the other part of the weight.
    isLog: true
  - kind: fix
    ask: 'Your fix: the part that presses on the floor.'
    text: support = earth * {{cos(slope)}}
    tiles:
    - t: sin(-slope)
      note: That’s still 0 on the flat floor.
    - t: slope
      note: 0 times the weight is 0 as well.
    reply: 'cos 0° is 1: the flat floor pushes with 200 N, and rub is 60 N.'
    typed:
    - support = cos(slope) * earth
    - support = earth*cos(slope)
    slips:
    - t: support = earth
      note: Right on the flat floor, too much on a slope.
  - kind: choice
    ask: What would prove you wrong?
    right:
    - The log shows 200 N on the flat floor
    wrong:
    - t: A steep slope rubs less than a flat floor
      note: 'It should: it carries less of the weight.'
    - t: A crate gets faster and faster on a very steep slope
      note: The Earth pulls it along. That’s no bug.
    reply: Then the floor’s push was right all along, and the claim is dead.
  prompt: 'A player writes: “The ramp rubs against my crates, as it should. The flat floor doesn’t. They never slow
    down there!”'
  reference_answer: 'The floor carries the cosine part of the weight: all 200 N when it’s flat. With the sine, it
    carried nothing there.'
  difficulty: 4
  case_of: never-slows
- key: never-slows-3
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  code:
  - before  support 200 N, rub 60 N
  - falls   support 0 N, rub 0 N
  - lands   v = 6 m/s to the right
  - after   support 0 N, rub 0 N
  - sound   a thud, as it should
  solved:
  - 'Another game: a fan blows only while you hold the key, but papers should fly on after that.'
  - 'Claim: the wind follows the key. The line “wind = key” is there only if that’s true.'
  - '“The papers stop” only repeats the complaint. Fix: wind follows the fan’s own speed.'
  - If the papers stop while the key is held, the claim was wrong.
  parts:
  - kind: choice
    ask: 'Your claim: what’s going on?'
    right:
    - The floor’s push isn’t switched on again
    wrong:
    - t: The fall made the crate faster
      note: Faster or not, a rough floor should slow it down.
    - t: The crate lost its mass in the fall
      note: A mass doesn’t change by falling.
    - t: There should be friction in the air as well
      note: Nothing touches it there. Line 2 is right.
    reply: In the air nothing holds it. Once it lies on the floor, something has to.
  - kind: line
    ask: 'Your evidence: tap the line that backs you up.'
    right: 4
    miss: 'Line 1 is how it ought to be. Line 2 is right as well: nothing touches it in the air. Line 3 says only
      how fast it is.'
    reply: It lies on the floor, and the floor pushes with 0 N. Without that push there’s no friction.
    isLog: true
  - kind: fix
    ask: 'Your fix, for the moment it lands:'
    text: support = {{mass * g}}
    tiles:
    - t: mass
      note: 'That’s in kilograms: 20 instead of 200 N.'
    - t: '0'
      note: That’s what it has already.
    reply: 20 × 10 = 200 N, so rub is 60 N again.
    typed:
    - support = g * mass
    - support = earth
    slips: []
  - kind: choice
    ask: What would prove you wrong?
    right:
    - After landing, support is 200 N, and it still never slows
    wrong:
    - t: The crate still slides a few meters before it comes to a stop
      note: 'It should: from 6 m/s it takes 2 s.'
    - t: Crates that never fell slow down
      note: They should. Their support was never switched off.
    reply: Then the missing push wasn’t the cause.
  prompt: 'A player writes: “When a crate falls off a ledge and lands on the flat floor, it slides on and never
    slows down.”'
  reference_answer: No support, no friction. In the air that’s right. After the landing the floor carries the crate
    again.
  difficulty: 4
  case_of: never-slows
- key: only-looks-the-same
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  code:
  - stone   number 0.5, stops in 1.2 s
  - wood    number 0.3, stops in 2 s
  - carpet  number 0.06, stops in 10 s
  - rule    rub = number * support
  - crate   6 m/s at the start, on all
  solved:
  - 'Another game: one of three doors opens too slowly.'
  - 'One wrong, two right: so look for what only this door has, not for the rule they share.'
  - Its line says 0.1 where the others have 1. That line is your evidence.
  - If it’s still slow with 1, the claim was wrong.
  parts:
  - kind: choice
    ask: 'Your claim: what’s going on?'
    right:
    - Somebody mistyped the number for the carpet
    wrong:
    - t: The friction rule is broken
      note: Then stone and wood would be wrong, too.
    - t: The crate was already faster on the carpet
      note: Line 5 says 6 m/s on all three.
    - t: The floor’s push is missing
      note: Then it wouldn’t stop at all. It does, after 10 s.
    reply: One floor is wrong, two are right. So it isn’t the rule.
  - kind: line
    ask: 'Your evidence: tap the line that backs you up.'
    right: 3
    miss: Lines 1 and 2 show what works. Lines 4 and 5 are the same for all three floors.
    reply: A carpet should hold better than wood. This number is five times smaller.
    isLog: true
  - kind: fix
    ask: 'Your fix: one digit.'
    text: carpet = {{0.6}}
    tiles:
    - t: '6'
      note: Now the crate stops as if it had hit a wall.
    - t: '0.006'
      note: That’s even smoother.
    reply: With 0.6 it stops in 1 s, sooner than on stone.
    typed:
    - carpet = .6
    slips: []
  - kind: choice
    ask: What would prove you wrong?
    right:
    - With 0.6 in the list, it still takes 10 s
    wrong:
    - t: Crates stop sooner on stone than they do on wood
      note: They should. The stone is rougher.
    - t: A heavy crate takes just as long
      note: 'It should: the mass cancels.'
    reply: Then the game doesn’t use this number at all.
  prompt: 'A player writes: “On the carpet, crates slide on for ages. The stone floor works fine.”'
  reference_answer: 'If one floor misbehaves and the others don’t, look at what is different about it: its number.'
  difficulty: 4
- key: only-looks-the-same-2
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  code:
  - crate   20 kg, support = 200 N
  - start   8 m/s
  - then    4, 2, 1 m/s, each second
  - rule    rub = -10 * v
  - floor   flat, no wind
  solved:
  - 'Another game: one of three doors opens too slowly.'
  - 'One wrong, two right: so look for what only this door has, not for the rule they share.'
  - Its line says 0.1 where the others have 1. That line is your evidence.
  - If it’s still slow with 1, the claim was wrong.
  parts:
  - kind: choice
    ask: 'Your claim: what’s going on?'
    right:
    - The friction fades as the crate slows
    wrong:
    - t: The friction number of this floor is too small
      note: Then it would lose the same small amount each second. Here it’s 4, then 2, then 1.
    - t: There’s no friction at all
      note: 'It does lose speed: 4 m/s in the first second.'
    - t: The support is 0
      note: Line 1 says 200 N.
    reply: Half the speed, half the friction. It never gets to zero.
  - kind: line
    ask: 'Your evidence: tap the line that backs you up.'
    right: 4
    miss: Line 3 is the complaint in numbers. Lines 1, 2 and 5 are in order.
    reply: That’s the rule for dust in the air. Sliding friction hardly cares about speed.
    isLog: true
  - kind: fix
    ask: 'Your fix: friction with a size of its own. The crate moves to the right.'
    text: rub = {{-0.3 * support}}
    tiles:
    - t: -5 * v
      note: Now it fades even more slowly.
    - t: -0.3 * mass
      note: 6 N are far too few. Use the floor’s push in newtons.
    reply: '60 N all the time: it loses 3 m/s every second.'
    typed:
    - rub = -support * 0.3
    slips: []
  - kind: choice
    ask: What would prove you wrong?
    right:
    - It still loses less speed each second
    wrong:
    - t: It stops sooner than before
      note: 'It should: before, it never stopped.'
    - t: A lighter crate takes as long to stop
      note: 'It should: the mass cancels.'
    reply: Equal losses each second would show the new rule at work.
  prompt: 'A player writes: “The crate gets slower and slower, but it never quite stops.”'
  reference_answer: Dust fades to a stop, a crate doesn’t. Sliding friction keeps its size until the crate stands
    still.
  difficulty: 4
  case_of: only-looks-the-same
- key: only-looks-the-same-3
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  code:
  - crate   v = 1, -2, 1, -2, 1 m/s
  - rule    v = v - 3 * sign(v)
  - floor   flat, sliding number 0.3
  - key     released, push = 0 N
  solved:
  - 'Another game: one of three doors opens too slowly.'
  - 'One wrong, two right: so look for what only this door has, not for the rule they share.'
  - Its line says 0.1 where the others have 1. That line is your evidence.
  - If it’s still slow with 1, the claim was wrong.
  parts:
  - kind: choice
    ask: 'Your claim: what’s going on?'
    right:
    - The friction goes on after the stop and turns it around
    wrong:
    - t: The player keeps tapping the key
      note: Line 4 says that it’s released.
    - t: The floor tilts left and right
      note: Line 3 says it’s flat.
    - t: There’s too little friction to hold the crate where it stops
      note: Too little would let it slide on, not shake.
    reply: From 1 m/s it takes away 3, and ends at −2. Then the same thing backward.
  - kind: line
    ask: 'Your evidence: tap the line that backs you up.'
    right: 2
    miss: Line 1 is what the player sees. Lines 3 and 4 say that nothing else is at work.
    reply: It takes 3 m/s away every time, even if only 1 is left.
    isLog: true
  - kind: fix
    ask: 'Your fix: never take more than there is.'
    text: v = v - {{min(3, abs(v))}} * sign(v)
    tiles:
    - t: abs(v)
      note: That stops every crate dead at once, at any speed.
    - t: 2 * 3
      note: Now it shakes even harder.
    reply: From 1 m/s it takes 1 away, and the crate rests.
    typed:
    - v = v - min(abs(v), 3) * sign(v)
    slips: []
  - kind: choice
    ask: What would prove you wrong?
    right:
    - It still jumps from plus to minus
    wrong:
    - t: It slows down just as quickly at first
      note: 'It should: 3 m/s every second until the end.'
    - t: Another crate slides further
      note: With more speed at the start, it should.
    reply: After the fix, the velocity may reach 0 and never go past it.
  prompt: 'A player writes: “The crate slows down nicely. But then it never comes to rest, it shakes back and forth
    on the spot!”'
  reference_answer: Friction can stop a thing. It can’t send it back. Take away at most what’s left.
  difficulty: 4
  case_of: only-looks-the-same
- key: the-line-that-counts
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  code:
  - sled    10 kg, load 30 kg
  - rule    support = sled * 10
  - 'stops   after 24 m, plan: 6 m'
  - snow    flat, same as last week
  solved:
  - 'Another claim: “the clock is late because its battery is weak.”'
  - '“It’s 10 min late” fits either way. “Battery: 5%” is there only if you’re right.'
  - 'Test: put in a new battery. If it still runs late, the claim was wrong.'
  parts:
  - kind: line
    ask: Which line backs it up?
    right: 2
    miss: Line 1 is true with or without the bug. Line 3 is the trouble itself.
    reply: The ground has to carry 40 kg. This line counts only 10.
    isLog: true
  - kind: choice
    ask: What would prove it wrong?
    right:
    - The empty sled slides too far as well
    wrong:
    - t: The loaded sled slows with more friction now
      note: That’s what you’d expect after the fix.
    - t: The sled is painted red
      note: The color has nothing to do with it.
    reply: Without a load, this line is right. If the empty sled is wrong too, something else is broken.
  prompt: '**Claim:** the loaded sled slides too far because its load isn’t counted.'
  reference_answer: 'The floor’s push has to hold everything on the sled: 400 N, not 100.'
  difficulty: 3
- key: the-line-that-counts-2
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  code:
  - plan    push 800 N, top 20 m/s
  - screen  top 14 m/s
  - rule    net = push - drag - drag
  - road    flat, no wind
  solved:
  - 'Another claim: “the clock is late because its battery is weak.”'
  - '“It’s 10 min late” fits either way. “Battery: 5%” is there only if you’re right.'
  - 'Test: put in a new battery. If it still runs late, the claim was wrong.'
  parts:
  - kind: line
    ask: Which line backs it up?
    right: 3
    miss: Line 2 is the trouble, and line 1 is what you want. Line 4 would be the same without the bug.
    reply: The air pushes once. This line takes it off two times.
    isLog: true
  - kind: choice
    ask: What would prove it wrong?
    right:
    - With the drag taken off once, it still tops out at 14 m/s
    wrong:
    - t: With one drag, the kart gains speed sooner
      note: That’s what you’d expect after the fix.
    - t: A bigger kart has more drag
      note: True, and it says nothing about this kart.
    reply: Then the low top speed has another cause.
  prompt: '**Claim:** the kart’s top speed is too low because its drag is taken off twice.'
  reference_answer: Each force counts once. With twice the drag, it cancels the push too early.
  difficulty: 3
  case_of: the-line-that-counts
- key: the-line-that-counts-3
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  code:
  - box     100 N, sticks up to 50 N
  - screen  it moves at a push of 35 N
  - numbers stick 0.5, slide 0.3
  - 'rule    if push > 0.3 * 100: move'
  solved:
  - 'Another claim: “the clock is late because its battery is weak.”'
  - '“It’s 10 min late” fits either way. “Battery: 5%” is there only if you’re right.'
  - 'Test: put in a new battery. If it still runs late, the claim was wrong.'
  parts:
  - kind: line
    ask: Which line backs it up?
    right: 4
    miss: Line 1 is how it should be, and line 2 is the trouble. Line 3 lists two numbers that are both right.
    reply: 0.3 belongs to sliding. To get going, 0.5 × 100 = 50 N are needed.
    isLog: true
  - kind: choice
    ask: What would prove it wrong?
    right:
    - With 0.5 it still moves at 35 N
    wrong:
    - t: With 0.5 in the rule, it stays put at 35 N
      note: That’s what you’d expect if you’re right.
    - t: Once it moves, it goes on easily
      note: 'It should: sliding has the smaller number.'
    reply: Then the number in the rule wasn’t the cause.
  prompt: '**Claim:** the box slides off too early because the game uses the sliding number while it still sticks.'
  reference_answer: 'As long as it sticks, the sticking number counts: it holds up to 50 N.'
  difficulty: 3
  case_of: the-line-that-counts
- key: crate-recall-1
  concept: claim-and-evidence
  kind: end_check
  stage: recall
  dimension: recall
  format: order
  items:
  - Say in one sentence what the game gets wrong
  - Point to the line that shows it
  - Change the cause
  - Look for a result that would prove you wrong
  prompt: A player reports a strange crate. Put your steps in order.
  reference_answer: Claim, evidence, fix, test.
  difficulty: 1
- key: crate-recall-2
  concept: claim-and-evidence
  kind: end_check
  stage: recall
  dimension: application
  prompt: 'You claim: “the crate slides on because this floor’s number is 0.” Which tests could prove you wrong?'
  reference_answer: If the number isn’t 0, or 0.5 changes nothing, your claim is out. Seeing the same slide again
    fits every claim.
  difficulty: 1
  format: sort
  groups:
    Could prove you wrong:
    - Look up the floor’s number
    - Type in 0.5 and push again
    Can’t tell you:
    - Watch the crate slide once more
    - Ask a second player what they saw
- key: crate-apply-1
  concept: claim-and-evidence
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 0
  tolerance: 0
  unit: N
  prompt: You claim that a 50 kg crate has lost its friction. If you’re right, how big is the net force on it while
    it slides on a flat floor with nobody pushing, in N?
  reference_answer: 'Nothing else acts sideways, so nothing is left over: 0 N. That’s why it never slows.'
  difficulty: 2
- key: crate-distinguish-1
  concept: claim-and-evidence
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  groups:
    Friction is missing:
    - 6, 6, 6, 6 m/s
    Friction fades with the speed:
    - 8, 4, 2, 1 m/s
    The number is too small:
    - 6, 5, 4, 3 m/s, and it should stop in 2 s
  replies:
  - piece: 8, 4, 2, 1 m/s
    note: It loses 4, then 2, then 1. Sliding friction would take the same each time.
  prompt: How does the crate behave, and what does that point to?
  reference_answer: 'Never slower: no friction. Slower by less each time: friction that fades. Too slow to stop,
    but evenly: a small number.'
  difficulty: 3
- key: crate-transfer-1
  concept: claim-and-evidence
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  options:
  - text: The phone dies just as early without the app
    correct: true
  - text: The app shows many pictures and plays sounds
    note: That fits the claim. It can’t prove it wrong.
  - text: A friend’s phone is newer
    note: Another phone tells you nothing about this one.
  prompt: “My phone’s battery is empty by noon because of the new app.” Which result would prove that wrong?
  reference_answer: If it’s empty by noon without the app too, the cause is something else.
  difficulty: 3
- key: crate-connect-1
  concept: claim-and-evidence
  kind: end_check
  stage: connect
  dimension: synthesis
  prompt: You changed way = push to way = v / abs(v), and crates slow down again. What should you try before you
    release it?
  reference_answer: At rest v is 0, and 0 / 0 crashes. A fix needs a test at its edges, too.
  difficulty: 3
  format: choice
  options:
  - text: A crate that stands still
    correct: true
  - text: A crate that slides twice as fast
    note: v / abs(v) is 1 at any speed to the right.
  - text: The same crate once more
    note: It will do the same thing again.
---

## The crate that never slows {#incident}
<!-- locator: Idea 1 -->
<!-- concept: claim-and-evidence -->
<!-- short -->

Your crates are in the game now, and players are writing in. There’s no new idea here, only a broken game.

Say what’s wrong, point to what shows it, fix it, then say what would prove you wrong. In these logs, **rub** is the friction, **support** is the floor’s push, and **sign(x)** is 1, 0 or −1: plus, zero or minus.

<!-- task: never-slows -->

<!-- task: only-looks-the-same -->

<!-- task: the-line-that-counts -->

### Case closed
Three crates slid on forever, each for another reason. Friction needs two things: a way to work against, and a floor that pushes. Lose one of them, and it’s gone.

Friction that’s there but behaves oddly is another bug: a wrong number, a rule for dust, or a stop that overshoots.

## Why the crate never slowed down {#full-incident}
<!-- locator: Full text -->

Sliding friction has a size and a direction. On a flat floor, its size is the sliding number times the support force. For this crate that’s 0.3 × 200 = 60 N. Its direction is against the sliding. So a 20 kg crate loses 60 ÷ 20 = 3 m/s every second, and from 6 m/s it stops after 2 s.

The broken game took the direction from the player’s push. While the key was held, that looked right, because crates slide the way you push them. Once the key was released, the push was 0. Then the direction was 0 and the friction too. What’s left is the first law: no force, no change.

Two other bugs give the same picture:

- **The support is worked out as 0.** On a slope, the floor carries only a part of the weight, earth × cos(slope). Flat ground carries all of it. Write the sine by mistake, and the flat floor carries nothing.
- **The support stays at 0 after a fall.** In the air that’s right. After the landing the floor has to push again.

## Bugs that only look alike {#full-others}
<!-- locator: Full text -->

Look at the velocities, second by second:

- 6, 6, 6: nothing holds the crate back. The friction is missing.
- 6, 5, 4: it’s slowed evenly, but not enough. Check the number.
- 8, 4, 2, 1: it loses less and less. Somebody used the rule for dust.
- 1, −2, 1, −2: the friction goes on after the stop. Take away no more speed than there is.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Simulation](https://box2d.org/documentation/md_simulation.html) in the handbook of Box2D, a physics engine used in many 2D games. Look for “Friction”.
