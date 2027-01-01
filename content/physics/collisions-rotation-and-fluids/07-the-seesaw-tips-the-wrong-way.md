---
slug: the-seesaw-tips-the-wrong-way
title: The seesaw tips the wrong way
objectives:
- Say in one sentence what a seesaw in a game gets wrong
- Point to the line of a log that backs you up
- Tell a wrong rule from a wrong number
concepts:
- claim-and-evidence
exercises:
- key: small-kid-far-out
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  code:
  - left    Ada, 40 kg, 1 m from post
  - right   Bo, 20 kg, 3 m from post
  - screen  left side goes down
  - rule    down = side with more kg
  - post    under the middle
  solved: &id001
  - Say in one sentence what the game gets wrong.
  - Find the line that would be there only if you’re right.
  - Fix the cause, not only this one case.
  parts:
  - kind: choice
    ask: 'Your claim: what’s going on?'
    right:
    - The rule leaves out how far out they sit
    wrong:
    - t: Ada’s weight is too high
      note: '40 kg is what the player says as well: twice as much as Bo.'
    - t: The post stands in the wrong place
      note: Line 5 says that it’s under the middle, as it should be.
    - t: The picture shows left and right swapped
      note: Then the rule would have picked Bo. It picks Ada, and the screen shows that.
    reply: It weighs them like a scale in a shop. A seesaw compares torques.
  - kind: line
    ask: 'Your evidence: tap the line that backs you up.'
    right: 4
    miss: Lines 1 and 2 are right, and line 3 is the complaint. Line 5 is fine, too.
    reply: Only kg, no meters. So Bo could sit anywhere, and nothing would change.
    isLog: true
  - kind: fix
    ask: 'Your fix: what does each side count with?'
    text: turn = {{mass * arm}}
    tiles:
    - t: mass / arm
      note: Then sitting further out would help less, not more.
    - t: arm
      note: Now the mass is left out instead. A mouse far out would beat Ada.
    reply: 'Ada: 400 N·m. Bo: 600 N·m. Bo’s side goes down.'
    typed:
    - turn = arm * mass
    - turn = mass * 10 * arm
    slips:
    - t: turn = mass
      note: That’s the rule the game has now.
  - kind: choice
    ask: What would prove you wrong?
    right:
    - With the fix, Ada’s side still goes down
    wrong:
    - t: With both at 1 m, Ada’s side goes down
      note: 'It should: 400 N·m against 200.'
    - t: With the fix, Bo’s side goes down with a bump
      note: That’s what you’d expect if you’re right.
    reply: Then the distance wouldn’t be the cause.
  prompt: 'A player writes: “Bo is half as heavy as Ada, but sits three times as far out. Bo’s side should go down.
    In the game Ada’s does!”'
  reference_answer: A seesaw compares mass × distance, not mass. Ada has 40 × 10 × 1 = 400 N·m, Bo has 20 × 10 ×
    3 = 600 N·m.
  difficulty: 4
- key: small-kid-far-out-2
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  code:
  - plank   6 m long, post at 3 m
  - left    Cleo, 30 kg, place 1 m
  - right   Dan, 20 kg, place 5 m
  - rule    arm = place
  - turn    Cleo 30, Dan 100
  solved: *id001
  parts:
  - kind: choice
    ask: 'Your claim: what’s going on?'
    right:
    - The distance is counted from the end of the plank
    wrong:
    - t: The masses are swapped
      note: 'Lines 2 and 3 have them right: 30 kg for Cleo, 20 kg for Dan.'
    - t: The rule leaves out the distances
      note: Line 4 uses one. Is it the right one?
    - t: The plank is much too long on the side where Dan sits
      note: The post is at 3 m of 6 m, so both halves are equal.
    reply: Places count from the left end. So everybody on the right looks far out.
  - kind: line
    ask: 'Your evidence: tap the line that backs you up.'
    right: 4
    miss: Lines 1 to 3 are right. Line 5 shows what comes of the mistake.
    reply: A place isn’t a distance from the post.
    isLog: true
  - kind: fix
    ask: 'Your fix: how far is somebody from the post?'
    text: arm = {{abs(place - post)}}
    tiles:
    - t: place + post
      note: Cleo would be at 4 m, Dan at 8 m. Nobody sits that far out.
    - t: post
      note: Then everybody would sit 3 m out.
    reply: 'Both sit 2 m out: 600 against 400 N·m. Cleo’s side goes down.'
    typed:
    - arm = abs(post - place)
    - arm = abs(place - 3)
    slips:
    - t: arm = place - 3
      note: 'Good for Dan. For Cleo it gives −2: is that a distance?'
  - kind: choice
    ask: What would prove you wrong?
    right:
    - With the fix, Dan’s side still goes down
    wrong:
    - t: With the fix, Cleo’s side goes down
      note: That’s what you’d expect if you’re right.
    - t: Dan’s side goes down when Cleo gets off
      note: It should, in any game.
    reply: Then the distances wouldn’t be the cause.
  prompt: 'A player writes: “Cleo and Dan both sit 2 m from the post. Cleo is heavier, and still Dan’s side goes
    down!”'
  reference_answer: 'Turning happens around the post, so distances start there: 5 − 3 = 2 m for Dan, and 3 − 1 =
    2 m for Cleo.'
  difficulty: 4
  case_of: small-kid-far-out
- key: small-kid-far-out-3
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  code:
  - left    Ada, 40 kg, 1 m from post
  - right   Bo, 20 kg, 3 m from post
  - turn    Ada 41, Bo 23
  - screen  left side goes down
  - rule    turn = mass + arm
  solved: *id001
  parts:
  - kind: choice
    ask: 'Your claim: what’s going on?'
    right:
    - Mass and distance are added, not multiplied
    wrong:
    - t: The rule leaves out the distance
      note: It’s in there. But 1 m more changes the turn by only 1.
    - t: Bo didn’t really move
      note: Line 2 has 3 m, just as the player says.
    - t: The screen shows the wrong side going down
      note: 41 is more than 23, so the screen does what the rule says.
    reply: 'Kilograms plus meters: that sum has no meaning.'
  - kind: line
    ask: 'Your evidence: tap the line that backs you up.'
    right: 5
    miss: Lines 1 and 2 are right. Line 3 shows the odd numbers, and line 4 the complaint.
    reply: 'A unit check finds it at once: kg and m can’t be added.'
    isLog: true
  - kind: fix
    ask: Your fix.
    text: turn = mass {{* arm}}
    tiles:
    - t: '- arm'
      note: Now sitting further out makes you count less.
    - t: + 10 * arm
      note: Still a sum of two different things.
    reply: 40 for Ada, 60 for Bo. Bo’s side goes down.
    typed:
    - turn = arm * mass
    - turn = mass * arm * 10
    slips:
    - t: turn = mass + arm * arm
      note: 41 for Ada and 29 for Bo. Ada still wins, and it’s still a sum.
  - kind: choice
    ask: What would prove you wrong?
    right:
    - With the fix, twice as far out doesn’t double the turn
    wrong:
    - t: With the fix, and both at one place, Ada’s side goes down
      note: 'It should: then only the mass is different.'
    - t: The numbers in the log get bigger
      note: 'They should: 40 and 60 instead of 41 and 23.'
    reply: Doubling is what a product does. That tests the rule itself.
  prompt: 'A player writes: “I moved Bo out to 3 m, and Ada’s side still goes down. Distance does almost nothing
    in this game!”'
  reference_answer: Torque is force times distance. Added up, 40 kg always beat 20 kg, because a few meters hardly
    change the sum.
  difficulty: 4
  case_of: small-kid-far-out
- key: another-odd-seesaw
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  code:
  - left    Ada, 40 kg, arm = 1
  - right   dog, 10 kg, arm = 150
  - rule    turn = mass * 10 * arm
  - turn    Ada 400, dog 15000
  - post    under the middle
  solved: *id001
  parts:
  - kind: choice
    ask: 'Your claim: what’s going on?'
    right:
    - The dog’s distance is in centimeters
    wrong:
    - t: The rule leaves out the distance
      note: Line 3 has it, and the rule is right.
    - t: The dog’s mass is wrong
      note: 10 kg is right for this dog.
    - t: The dog sits further out, so it must win
      note: It sits further out, but 1.5 m with 10 kg isn’t enough.
    reply: 1.5 m became 150, and the rule takes it for meters.
  - kind: line
    ask: 'Your evidence: tap the line that backs you up.'
    right: 2
    miss: Line 3 is right this time. Line 4 shows the effect, and lines 1 and 5 are fine.
    reply: Nobody sits 150 m from the post.
    isLog: true
  - kind: fix
    ask: 'Your fix: get meters from centimeters.'
    text: arm = {{cm / 100}}
    tiles:
    - t: cm * 100
      note: Now the dog sits 15 km away.
    - t: cm / 10
      note: That gives 15 m. The dog would still win.
    reply: The dog has 150 N·m, Ada has 400. Ada’s side goes down.
    typed:
    - arm = cm * 0.01
    - arm = 0.01 * cm
    slips:
    - t: arm = 1.5
      note: Right for this dog, wrong as soon as it moves.
  - kind: choice
    ask: What would prove you wrong?
    right:
    - With 1.5 m in the log, the dog still wins
    wrong:
    - t: With 1.5 m in the log, Ada’s side goes down
      note: That’s what you’d expect if you’re right.
    - t: A heavier dog at the same place wins
      note: With more than about 27 kg it should.
    reply: Then the unit wouldn’t be the cause.
  prompt: 'A tester writes: “Now a 10 kg dog lifts Ada, 40 kg! Ada sits 1 m from the post, the dog one and a half.”'
  reference_answer: The rule was right, a number wasn’t. 10 × 10 × 1.5 = 150 N·m can’t lift Ada’s 400.
  difficulty: 4
- key: another-odd-seesaw-2
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  code:
  - plank   6 m long, 30 kg
  - post    2 m from the left end
  - kids    nobody
  - rule    turn = kids only
  - turn    left 0, right 0
  solved: *id001
  parts:
  - kind: choice
    ask: 'Your claim: what’s going on?'
    right:
    - The rule forgets the weight of the plank
    wrong:
    - t: The distances are counted from the left end
      note: There’s nobody on it, so no distance of a kid can be wrong.
    - t: The post didn’t really move
      note: Line 2 says 2 m from the left end. The middle is at 3 m.
    - t: An empty seesaw never turns
      note: With the post under its middle, that’s right. Here it isn’t there.
    reply: As long as the post stood under the middle, nobody could notice.
  - kind: line
    ask: 'Your evidence: tap the line that backs you up.'
    right: 4
    miss: Lines 1 to 3 describe the test. Line 5 is what comes out of it.
    reply: '“Kids only”: 30 kg of plank count for nothing.'
    isLog: true
  - kind: fix
    ask: 'Your fix: the torque of the plank, in N·m.'
    text: plank = 300 * {{1}}
    tiles:
    - t: '3'
      note: 3 m is where its middle is, from the end. How far is that from the post?
    - t: '2'
      note: That’s how far the post is from the end.
    reply: 'Its middle is 1 m to the right of the post: 300 N·m to the right.'
    typed:
    - plank = 300
    - plank = 30 * 10 * 1
    slips:
    - t: plank = 300 * 6
      note: Its weight doesn’t act at the far end, but at its middle.
  - kind: choice
    ask: What would prove you wrong?
    right:
    - With the fix, the empty seesaw still stays level
    wrong:
    - t: With the fix and the post in the middle, it stays level
      note: 'It should: then the distance is 0.'
    - t: With the fix, the long side goes down
      note: That’s what you’d expect if you’re right.
    reply: Then the plank wouldn’t be the cause.
  prompt: 'A tester writes: “I moved the post 1 m to the left, with nobody on the seesaw. It should tip to the long
    side. It stays level.”'
  reference_answer: The Earth pulls the plank as well, and that acts at its middle. 30 × 10 × 1 = 300 N·m tip it
    to the long side.
  difficulty: 4
  case_of: another-odd-seesaw
- key: another-odd-seesaw-3
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  code:
  - left    Ada, 40 kg, 1 m from post
  - right   Eli, 25 kg, now at 2 m
  - rule    turn = mass * 10 * arm
  - arm     read once, at the start
  - turn    Ada 400, Eli 250
  solved: *id001
  parts:
  - kind: choice
    ask: 'Your claim: what’s going on?'
    right:
    - The game still uses the place where Eli began
    wrong:
    - t: The rule leaves out the distance
      note: Line 3 has it. But is the distance up to date?
    - t: Eli is too light to win from there
      note: 25 × 10 × 2 = 500 N·m, more than Ada’s 400.
    - t: Eli’s distance is in centimeters, not in meters
      note: Then his number would be far too big, not too small.
    reply: 250 = 25 × 10 × 1. That’s Eli at the start.
  - kind: line
    ask: 'Your evidence: tap the line that backs you up.'
    right: 4
    miss: Lines 1 to 3 are right. Line 5 shows an old number. Where does it come from?
    reply: Kids move. A distance that’s read once gets old.
    isLog: true
  - kind: fix
    ask: 'Your fix: which distance goes into each frame?'
    text: arm = {{distance now}}
    tiles:
    - t: distance at the start
      note: That’s what the game does already.
    - t: distance now + start
      note: Eli would count as 3 m out.
    reply: Eli has 500 N·m at 2 m. His side goes down.
    typed: []
    slips:
    - t: arm = 2
      note: Right for this moment, wrong for the next one.
  - kind: choice
    ask: What would prove you wrong?
    right:
    - With the fix, Eli’s turn still shows 250 at 2 m
    wrong:
    - t: With the fix, it tips before Eli has got out to 2 m
      note: 'It should: at 1.6 m both sides are equal.'
    - t: With Eli back at 1 m, Ada’s side goes down
      note: 'It should: 400 against 250.'
    reply: Then the old number would come from somewhere else.
  prompt: 'A tester writes: “Eli starts at 1 m and slides out to 2 m. By then his side should go down. It doesn’t.”'
  reference_answer: The rule was right, but it was fed an old distance. Read it again in each frame.
  difficulty: 4
  case_of: another-odd-seesaw
- key: the-line-that-shows-it
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  code:
  - bolt    needs 12 N·m
  - wrench  0.4 m, lies to the right
  - hand    pulls with 90 N
  - pull    points to the right
  solved:
  - Which line would be missing if the claim were false?
  - Lines that say “it ran” don’t explain anything.
  - A good test could come out against you.
  parts:
  - kind: line
    ask: Which line backs it up?
    right: 4
    miss: Lines 1 to 3 would be the same in a game where it turns. 90 N at 0.4 m could give 36 N·m.
    reply: 'To the right, along the wrench: the distance at a right angle is 0.'
    isLog: true
  - kind: choice
    ask: What would prove it wrong?
    right:
    - Pulled straight down, the bolt still doesn’t turn
    wrong:
    - t: Pulled to the right with 200 N, it still doesn’t turn
      note: That’s what you expect if you’re right.
    - t: Pulled straight down, the bolt turns
      note: That’s what you expect if you’re right.
    reply: Then the direction wasn’t the trouble.
  prompt: '**Claim:** the bolt doesn’t turn because the player pulls along the wrench.'
  reference_answer: The line of the pull runs through the bolt, so the torque is 0. At a right angle it would be
    36 N·m.
  difficulty: 3
- key: the-line-that-shows-it-2
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  code:
  - gate    2 m wide, hinges at 0 m
  - robot   pushes with 50 N
  - robot   touches it at 0.2 m
  - hinges  oiled yesterday
  solved:
  - Which line would be missing if the claim were false?
  - Lines that say “it ran” don’t explain anything.
  - A good test could come out against you.
  parts:
  - kind: line
    ask: Which line backs it up?
    right: 3
    miss: Line 2 says how hard it pushes, not where. Lines 1 and 4 are the same for a good robot.
    reply: 50 N at 0.2 m are only 10 N·m.
    isLog: true
  - kind: choice
    ask: What would prove it wrong?
    right:
    - Pushed at 1.8 m, the gate is just as slow
    wrong:
    - t: Pushed at 1.8 m, the gate is quicker
      note: That’s what you expect if you’re right.
    - t: The gate was slow yesterday and is slow today
      note: That says nothing about where the robot pushes.
    reply: Then the place wasn’t the trouble.
  prompt: '**Claim:** the gate moves so slowly because the robot pushes close to the hinges.'
  reference_answer: At 1.8 m the same 50 N give 90 N·m, 9 times as much. If that doesn’t help, look for something
    else.
  difficulty: 3
  case_of: the-line-that-shows-it
- key: the-line-that-shows-it-3
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  code:
  - left    30 kg at 2 m
  - right   40 kg at 1.5 m
  - post    painted green
  - screen  level for 10 s
  solved:
  - Which line would be missing if the claim were false?
  - Lines that say “it ran” don’t explain anything.
  - A good test could come out against you.
  parts:
  - kind: line
    ask: Which line backs it up?
    right: 2
    miss: 'Line 4 is what you want to explain. Line 1 is only half of it: you need the other side to compare.'
    reply: 30 × 2 = 60, and 40 × 1.5 = 60.
    isLog: true
  - kind: choice
    ask: What would prove it wrong?
    right:
    - With one kid gone, it still stays level
    wrong:
    - t: With both kids gone, it still stays level
      note: It does that either way, so it tells you nothing.
    - t: With one kid gone, it tips
      note: That’s what you expect if you’re right.
    reply: Then it would be stuck after all.
  prompt: '**Claim:** the seesaw stays level because both sides turn it equally, not because it’s stuck.'
  reference_answer: 'Equal torques keep it level. A test that could go against you: take one side away.'
  difficulty: 3
  case_of: the-line-that-shows-it
- key: seesaw-recall-a
  concept: claim-and-evidence
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  text: It compares weight {{times}} distance, and the distance counts from the {{post}}. So a light kid can win
    by sitting {{further out}}.
  decoys:
  - plus
  - end of the plank
  - closer in
  prompt: What does a seesaw compare?
  reference_answer: 'The torques of both sides: weight times distance from the post.'
  difficulty: 1
- key: seesaw-recall-b
  concept: claim-and-evidence
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  text: It’s evidence if it would look {{different}} when your claim is {{false}}. A line that’s {{the same}} either
    way doesn’t help.
  decoys:
  - longer
  - 'true'
  prompt: You’ve found a line in a log. When is it evidence for your claim?
  reference_answer: When it would look different if the claim were false.
  difficulty: 1
- key: seesaw-apply-a
  concept: claim-and-evidence
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 1.5
  tolerance: 0
  unit: m
  prompt: 'You claim: “The game leaves out the distance.” Mia has 24 kg and sits 2 m out, Tom has 32 kg on the other
    side. With a right rule, how far out must Tom sit to keep it level, in m?'
  reference_answer: 24 × 2 = 48, and 48 ÷ 32 = 1.5 m. If the game stays level there, your claim is in trouble.
  difficulty: 2
- key: seesaw-distinguish-a
  concept: claim-and-evidence
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  groups:
    The rule is wrong:
    - Moving a kid never changes anything, for no kid
    - Whoever has more kg wins on every seesaw
    A number is wrong:
    - Only the dog wins against everybody
    - It’s wrong only after a kid has moved
  replies:
  - piece: It’s wrong only after a kid has moved
    note: At the start it’s right, so the rule works. The distance gets old.
  prompt: Seesaws go wrong in two ways here. Which report points to the rule, and which one to a number that goes
    into it?
  reference_answer: A wrong rule is wrong for everybody. A wrong number shows only where it’s used.
  difficulty: 3
- key: seesaw-transfer-a
  concept: claim-and-evidence
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  options:
  - text: It’s just as slow with hard tires
    correct: true
  - text: It’s even slower with softer tires
    note: That’s what you’d expect if you’re right.
  - text: The tires are two years old
    note: Old tires can be hard or soft. It isn’t a test.
  prompt: “My bike is slow because the tires are soft.” Which result would prove that wrong?
  reference_answer: If it’s just as slow with hard tires, something else holds it back.
  difficulty: 3
- key: seesaw-connect-a
  concept: claim-and-evidence
  kind: end_check
  stage: connect
  dimension: synthesis
  format: fix
  code: true
  lines:
  - 'ada = 40 * 1   # kg, m'
  - 'bo = 20 + 3    # kg, m'
  - bo_goes_down = bo > ada
  - print(bo_goes_down)
  wrong: 1
  fix: 'bo = 20 * 3    # kg, m'
  decoys:
  - 'bo = 20        # kg, m'
  - 'bo = 20 / 3    # kg, m'
  replies:
  - piece: 'bo = 20        # kg, m'
    note: That leaves out where Bo sits.
  prompt: Ada has 40 kg and sits 1 m from the post. Bo has 20 kg and sits 3 m out, on the other side. Bo should
    go down, but the game says False. Fix the wrong line.
  reference_answer: 'Mass times distance for both: 40 against 60.'
  difficulty: 3
---

## The small kid should win {#incident}
<!-- locator: Idea 1 -->
<!-- concept: claim-and-evidence -->
<!-- short -->

The playground level is out, and the seesaw gets more messages than anything else in the game.

Say what’s wrong, point to what shows it, fix it, then say what would prove you wrong. In these logs, **arm** is the distance from the post in meters, and **turn** says how well each side turns the plank.

<!-- task: small-kid-far-out -->

<!-- task: another-odd-seesaw -->

<!-- task: the-line-that-shows-it -->

### Case closed
A seesaw isn’t a pair of scales. It compares weight × distance from the post.

If every kid is treated wrongly, look at the rule. If only one is, look at the number that goes into it.

## Why the wrong side went down {#full-incident}
<!-- locator: Full text -->

Ada has 40 kg and sits 1 m from the post. Bo has 20 kg and sits 3 m from it, on the other side. The game let Ada’s side go down, because Ada has more kilograms.

But a seesaw turns around its post, so torques decide. Take g = 10 m/s²:

- Ada: 400 N × 1 m = 400 N·m
- Bo: 200 N × 3 m = 600 N·m

Bo’s side goes down. To hold Bo, Ada would have to slide out to 1.5 m. Then both sides have 600 N·m.

The same wrong picture on the screen can come from other rules. One game counted the distance from the end of the plank and not from the post. Another one added kilograms and meters. A unit check finds that in a moment.

And some bugs only look alike. The rule can be right, and a number is in centimeters, or it’s old because the kid has moved on. Or the post stands off the middle, and somebody forgot that the plank weighs something, too.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Balancing Act](https://phet.colorado.edu/en/simulations/balancing-act) by PhET. Put a small weight far out and a big one close in, and check your guess.
