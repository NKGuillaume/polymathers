---
slug: one-step-at-a-time
title: Euler’s method
objectives:
- Turn a rule about change into a loop, and do two steps by hand
- Say what a shorter step gains and what it costs
- Notice when a step is too long
concepts:
- euler-method
- time-step
exercises:
- key: two-steps-by-hand
  concept: euler-method
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - 'A smaller one: the rule is 6 − 2 × velocity, from rest, with steps of 0.5 s.'
  - 'At 0 the rule gives 6: 0 + 6 × 0.5 = 3 m/s.'
  - 'At 3 it gives 0: 3 + 0 × 0.5 = 3 m/s. Put in the new velocity each time.'
  parts:
  - kind: number
    ask: How fast is it after one step, in m/s?
    right: 3
    reply: 0 + 12 × 0.25 = 3.
    slips:
    - t: 12
      note: That would be the change in a whole second. The step is only 0.25 s.
    - t: 48
      note: Multiply by the step, don’t divide.
  - kind: number
    ask: What does the rule give now, at 3 m/s, in m/s²?
    right: 6
    reply: 12 − 2 × 3 = 6.
    slips:
    - t: 12
      note: That was at 0 m/s. Put the new velocity into the rule.
  - kind: number
    ask: And how fast is it after the second step, in m/s?
    right: 4.5
    reply: 3 + 6 × 0.25 = 4.5.
    slips:
    - t: 6
      note: That uses the old change twice. Take the new one.
    - t: 1.5
      note: That’s what this step adds. What did it have before?
    - t: 9
      note: Multiply the change by the step first.
  prompt: A boat speeds up. The rule for its acceleration is 12 − 2 × velocity. It starts from rest. Work with steps
    of 0.25 s.
  reference_answer: 'At 0 m/s the change is 12: 0 + 12 × 0.25 = 3 m/s. Then it’s 12 − 2 × 3 = 6: 3 + 6 × 0.25 =
    4.5 m/s.'
  difficulty: 2
- key: two-steps-by-hand-2
  concept: euler-method
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - 'A smaller one: the rule is 6 − 2 × velocity, from rest, with steps of 0.5 s.'
  - 'At 0 the rule gives 6: 0 + 6 × 0.5 = 3 m/s.'
  - 'At 3 it gives 0: 3 + 0 × 0.5 = 3 m/s. Put in the new velocity each time.'
  parts:
  - kind: number
    ask: How fast is it after one step, in m/s?
    right: 5
    reply: 0 + 10 × 0.5 = 5.
    slips:
    - t: 10
      note: That would be the change in a whole second. The step is only 0.5 s.
    - t: 20
      note: Multiply by the step, don’t divide.
  - kind: number
    ask: What does the rule give now, at 5 m/s, in m/s²?
    right: 5
    reply: 10 − 1 × 5 = 5.
    slips:
    - t: 10
      note: That was at 0 m/s. Put the new velocity into the rule.
  - kind: number
    ask: And how fast is it after the second step, in m/s?
    right: 7.5
    reply: 5 + 5 × 0.5 = 7.5.
    slips:
    - t: 10
      note: Multiply the change by the step first.
    - t: 2.5
      note: That’s what this step adds. What did it have before?
  prompt: A feather falls. The rule for its acceleration is 10 − 1 × velocity. It starts from rest. Work with steps
    of 0.5 s.
  reference_answer: 'At 0 m/s the change is 10: 0 + 10 × 0.5 = 5 m/s. Then it’s 10 − 1 × 5 = 5: 5 + 5 × 0.5 = 7.5
    m/s.'
  difficulty: 2
  case_of: two-steps-by-hand
- key: two-steps-by-hand-3
  concept: euler-method
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - 'A smaller one: the rule is 6 − 2 × velocity, from rest, with steps of 0.5 s.'
  - 'At 0 the rule gives 6: 0 + 6 × 0.5 = 3 m/s.'
  - 'At 3 it gives 0: 3 + 0 × 0.5 = 3 m/s. Put in the new velocity each time.'
  parts:
  - kind: number
    ask: How fast is it after one step, in m/s?
    right: 2
    reply: 0 + 20 × 0.1 = 2.
    slips:
    - t: 20
      note: That would be the change in a whole second. The step is only 0.1 s.
    - t: 200
      note: Multiply by the step, don’t divide.
  - kind: number
    ask: What does the rule give now, at 2 m/s, in m/s²?
    right: 10
    reply: 20 − 5 × 2 = 10.
    slips:
    - t: 20
      note: That was at 0 m/s. Put the new velocity into the rule.
  - kind: number
    ask: And how fast is it after the second step, in m/s?
    right: 3
    reply: 2 + 10 × 0.1 = 3.
    slips:
    - t: 4
      note: That uses the old change twice. Take the new one.
    - t: 1
      note: That’s what this step adds. What did it have before?
    - t: 12
      note: Multiply the change by the step first.
  prompt: A sled gets a steady push. The rule for its acceleration is 20 − 5 × velocity. It starts from rest. Work
    with steps of 0.1 s.
  reference_answer: 'At 0 m/s the change is 20: 0 + 20 × 0.1 = 2 m/s. Then it’s 20 − 5 × 2 = 10: 2 + 10 × 0.1 =
    3 m/s.'
  difficulty: 2
  case_of: two-steps-by-hand
- key: place-and-velocity
  concept: euler-method
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: height 5 m, velocity 2 m/s, acceleration −10 m/s², step 0.1 s.'
  - 'Height: 5 + 2 × 0.1 = 5.2 m.'
  - 'Velocity: 2 + (−10) × 0.1 = 1 m/s.'
  parts:
  - kind: number
    ask: The new height, in m?
    right: 19.5
    reply: 20 + (−5) × 0.1 = 19.5.
    slips:
    - t: 19.4
      note: That’s with the new velocity. Here, take the one from the start of the step.
    - t: 15
      note: That’s a whole second. The step is 0.1 s.
    - t: 20.5
      note: Look at the sign of the velocity.
  - kind: number
    ask: The new velocity, in m/s?
    right: -6
    reply: −5 + (−10) × 0.1 = −6.
    slips:
    - t: -15
      note: That’s a whole second. The step is 0.1 s.
    - t: -4
      note: Look at the sign of the acceleration.
    - t: -1
      note: That’s the change. Add it to what was there.
  prompt: 'A stone falls. Now: height 20 m, velocity −5 m/s, acceleration −10 m/s². Do one step of 0.1 s. Take all
    numbers from the start of the step.'
  reference_answer: 'Height: 20 + (−5) × 0.1 = 19.5 m. Velocity: −5 + (−10) × 0.1 = −6 m/s.'
  difficulty: 2
- key: place-and-velocity-2
  concept: euler-method
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: height 5 m, velocity 2 m/s, acceleration −10 m/s², step 0.1 s.'
  - 'Height: 5 + 2 × 0.1 = 5.2 m.'
  - 'Velocity: 2 + (−10) × 0.1 = 1 m/s.'
  parts:
  - kind: number
    ask: The new place, in m?
    right: 7
    reply: 3 + 8 × 0.5 = 7.
    slips:
    - t: 6.5
      note: That’s with the new velocity. Here, take the one from the start of the step.
    - t: 11
      note: That’s a whole second. The step is 0.5 s.
    - t: -1
      note: Look at the sign of the velocity.
  - kind: number
    ask: The new velocity, in m/s?
    right: 7
    reply: 8 + (−2) × 0.5 = 7.
    slips:
    - t: 6
      note: That’s a whole second. The step is 0.5 s.
    - t: 9
      note: Look at the sign of the acceleration.
    - t: -1
      note: That’s the change. Add it to what was there.
  prompt: 'A kart brakes. Now: place 3 m, velocity 8 m/s, acceleration −2 m/s². Do one step of 0.5 s. Take all numbers
    from the start of the step.'
  reference_answer: 'Place: 3 + 8 × 0.5 = 7 m. Velocity: 8 + (−2) × 0.5 = 7 m/s.'
  difficulty: 2
  case_of: place-and-velocity
- key: place-and-velocity-3
  concept: euler-method
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: height 5 m, velocity 2 m/s, acceleration −10 m/s², step 0.1 s.'
  - 'Height: 5 + 2 × 0.1 = 5.2 m.'
  - 'Velocity: 2 + (−10) × 0.1 = 1 m/s.'
  parts:
  - kind: number
    ask: The new height, in m?
    right: 12.8
    reply: 12 + 4 × 0.2 = 12.8.
    slips:
    - t: 12.92
      note: That’s with the new velocity. Here, take the one from the start of the step.
    - t: 16
      note: That’s a whole second. The step is 0.2 s.
    - t: 11.2
      note: Look at the sign of the velocity.
  - kind: number
    ask: The new velocity, in m/s?
    right: 4.6
    reply: 4 + 3 × 0.2 = 4.6.
    slips:
    - t: 7
      note: That’s a whole second. The step is 0.2 s.
    - t: 3.4
      note: Look at the sign of the acceleration.
    - t: 0.6
      note: That’s the change. Add it to what was there.
  prompt: 'A drone climbs faster and faster. Now: height 12 m, velocity 4 m/s, acceleration 3 m/s². Do one step
    of 0.2 s. Take all numbers from the start of the step.'
  reference_answer: 'Height: 12 + 4 × 0.2 = 12.8 m. Velocity: 4 + 3 × 0.2 = 4.6 m/s.'
  difficulty: 2
  case_of: place-and-velocity
- key: not-only-motion
  concept: euler-method
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: 100 liters, and each hour a tenth of what’s there runs out.'
  - 'First hour: 10 go, so 90 are left.'
  - 'Second hour: a tenth of 90 is 9, so 81. Not 10 again.'
  parts:
  - kind: number
    ask: How warm is it after 1 minute, in °C?
    right: 68
    reply: 84 − 16 = 68.
    slips:
    - t: 63
      note: That’s a quarter of 84. The rule says a quarter of the gap, and the gap is 64.
    - t: 16
      note: That’s the change. Add it to what was there, or take it off.
  - kind: number
    ask: And after 2 minutes, in °C?
    right: 56
    reply: 'Now the change is −12: 68 − 12 = 56.'
    slips:
    - t: 52
      note: That uses the old change again. Work it out anew.
    - t: 12
      note: That’s only the change.
  prompt: Soup at 84 °C stands in a room at 20 °C. Each minute it loses a quarter of the gap between soup and room.
    Use steps of 1 minute.
  reference_answer: The change is −16 first, so 68 °C. Then it’s −12, so 56 °C.
  difficulty: 2
- key: not-only-motion-2
  concept: euler-method
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: 100 liters, and each hour a tenth of what’s there runs out.'
  - 'First hour: 10 go, so 90 are left.'
  - 'Second hour: a tenth of 90 is 9, so 81. Not 10 again.'
  parts:
  - kind: number
    ask: How many fish are there after 1 year?
    right: 1000
    reply: 800 + 200 = 1000.
    slips:
    - t: 825
      note: A quarter of 800 is 200, not 25.
    - t: 200
      note: That’s the change. Add it to what was there, or take it off.
  - kind: number
    ask: And after 2 years?
    right: 1250
    reply: 'Now the change is 250: 1000 + 250 = 1250.'
    slips:
    - t: 1200
      note: That uses the old change again. Work it out anew.
    - t: 250
      note: That’s only the change.
  prompt: There are 800 fish in a lake. Each year, a quarter of what’s there comes on top. Use steps of 1 year.
  reference_answer: The change is 200 first, so 1000 fish. Then it’s 250, so 1250 fish.
  difficulty: 2
  case_of: not-only-motion
- key: not-only-motion-3
  concept: euler-method
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: 100 liters, and each hour a tenth of what’s there runs out.'
  - 'First hour: 10 go, so 90 are left.'
  - 'Second hour: a tenth of 90 is 9, so 81. Not 10 again.'
  parts:
  - kind: number
    ask: How many know it after 1 day?
    right: 100
    reply: 0 + 100 = 100.
    slips:
    - t: 10
      note: That’s a hundredth. A tenth of 1000 is more.
  - kind: number
    ask: And after 2 days?
    right: 190
    reply: 'Now the change is 90: 100 + 90 = 190.'
    slips:
    - t: 200
      note: That uses the old change again. Work it out anew.
    - t: 90
      note: That’s only the change.
  prompt: 'A new song: 1000 people could like it, and nobody knows it yet. Each day, a tenth of those who don’t
    know it hear it. Use steps of 1 day.'
  reference_answer: The change is 100 first, so 100 people. Then it’s 90, so 190 people.
  difficulty: 2
  case_of: not-only-motion
- key: half-the-step
  concept: time-step
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: with steps of 0.2 s, a loop misses by 10 cm.'
  - With 0.1 s it freezes each number only half as long.
  - 'So the miss is about half as big: 5 cm.'
  parts:
  - kind: number
    ask: About how big do you expect the miss to be, in m?
    right: 0.4
    reply: 'Half the step, about half the miss: 0.8 ÷ 2 = 0.4.'
    slips:
    - t: 0.8
      note: Shorter steps come closer to the truth.
    - t: 1.6
      note: The steps got shorter, not longer.
    - t: 0
      note: It shrinks with each cut, but it doesn’t vanish.
  prompt: A jump in a game. The loop works out 6 s in steps of 0.1 s, and misses the truth by 0.8 m. Then you cut
    the step in half.
  reference_answer: '6 ÷ 0.05 = 120 steps, twice as many as before. The miss is about half as big: 0.4 m.'
  difficulty: 2
- key: half-the-step-2
  concept: time-step
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: with steps of 0.2 s, a loop misses by 10 cm.'
  - With 0.1 s it freezes each number only half as long.
  - 'So the miss is about half as big: 5 cm.'
  parts:
  - kind: number
    ask: About how big do you expect the miss to be, in m?
    right: 1.5
    reply: 'Half the step, about half the miss: 3 ÷ 2 = 1.5.'
    slips:
    - t: 3
      note: Shorter steps come closer to the truth.
    - t: 6
      note: The steps got shorter, not longer.
    - t: 0
      note: It shrinks with each cut, but it doesn’t vanish.
  prompt: A rocket in a game. The loop works out 10 s in steps of 0.5 s, and misses the truth by 3 m. Then you cut
    the step in half.
  reference_answer: '10 ÷ 0.25 = 40 steps, twice as many as before. The miss is about half as big: 1.5 m.'
  difficulty: 2
  case_of: half-the-step
- key: half-the-step-3
  concept: time-step
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: with steps of 0.2 s, a loop misses by 10 cm.'
  - With 0.1 s it freezes each number only half as long.
  - 'So the miss is about half as big: 5 cm.'
  parts:
  - kind: number
    ask: About how big do you expect the miss to be, in m/s?
    right: 0.3
    reply: 'Half the step, about half the miss: 0.6 ÷ 2 = 0.3.'
    slips:
    - t: 0.6
      note: Shorter steps come closer to the truth.
    - t: 1.2
      note: The steps got shorter, not longer.
    - t: 0
      note: It shrinks with each cut, but it doesn’t vanish.
  prompt: A skydiver in a game. The loop works out 8 s in steps of 0.2 s, and misses the truth by 0.6 m/s. Then
    you cut the step in half.
  reference_answer: '8 ÷ 0.1 = 80 steps, twice as many as before. The miss is about half as big: 0.3 m/s.'
  difficulty: 2
  case_of: half-the-step
- key: short-enough
  concept: time-step
  kind: check
  dimension: application
  format: sort
  groups:
    Short enough:
    - The moon, 27 days a round, step 1 hour
    - Soup that cools for an hour, step 1 s
    Much too long:
    - A bee’s wing, 200 beats a second, step 1 s
    - A spring, 5 rounds a second, step 0.2 s
  replies:
  - piece: The moon, 27 days a round, step 1 hour
    note: An hour is long for us, but the moon hardly moves on its round in that time.
  - piece: A spring, 5 rounds a second, step 0.2 s
    note: One step would be a whole round.
  prompt: Is the step short enough? Compare it with how quickly the thing changes.
  reference_answer: A step is short if little changes during it. An hour can be short, and a second can be long.
  difficulty: 2
- key: short-enough-2
  concept: time-step
  kind: check
  dimension: application
  format: sort
  groups:
    Doubles:
    - The number of steps
    - The work for the computer
    About halves:
    - The miss at the end
    Stays:
    - The time that you simulate
  replies:
  - piece: The time that you simulate
    note: 4 s of flight are still 4 s. They’re cut into more pieces.
  prompt: You cut the step in half. What happens to each of these?
  reference_answer: Twice the work, half the miss, for the same stretch of time.
  difficulty: 2
  case_of: short-enough
- key: short-enough-3
  concept: time-step
  kind: check
  dimension: application
  format: sort
  groups:
    Look at the step:
    - Half the step, and the jumping is gone
    - It’s wild only when the computer is slow
    Look at the rule:
    - Half the step, and it’s wrong as before
    - It falls up instead of down
  replies:
  - piece: Half the step, and it’s wrong as before
    note: If shorter steps don’t help, the steps weren’t the trouble.
  prompt: A simulation shows something odd. Is the step too long, or is something else wrong?
  reference_answer: 'Halving the step is a test: what goes away came from the step.'
  difficulty: 2
  case_of: short-enough
- key: true-for-steps
  concept: time-step
  kind: check
  dimension: application
  format: steps
  solved:
  - 'Take another claim: “with short steps, there is no miss.”'
  - With 0.1 s it was 8 cm, with 0.05 s it was 4 cm, with 0.025 s it was 2 cm.
  - It gets smaller each time, but it isn’t 0. Ask what stays frozen during a step.
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Yes, always
    wrong:
    - t: Not always
      note: Try to break it. You can’t.
    reply: The step only hurts if something changes in it.
    inOrder:
    - Yes, always
    - Not always
  - kind: choice
    ask: What makes it true?
    right:
    - A frozen number that never changes isn’t old
    wrong:
    - t: Long steps are more exact than short ones
      note: Never more exact. Here they’re just as good.
    - t: The velocity doesn’t change
      note: It does change, by the same amount each second.
    reply: 10 m/s² for 3 s is 30 m/s, in one step or in 300.
  prompt: '**Claim:** if the acceleration never changes, even long steps give the right velocity.'
  reference_answer: 'A loop misses because the change gets old. Here it can’t. (The place would still be off: the
    velocity does change during a step.)'
  difficulty: 2
- key: true-for-steps-2
  case_of: true-for-steps
  concept: time-step
  kind: check
  dimension: application
  format: steps
  solved:
  - 'Take another claim: “with short steps, there is no miss.”'
  - With 0.1 s it was 8 cm, with 0.05 s it was 4 cm, with 0.025 s it was 2 cm.
  - It gets smaller each time, but it isn’t 0. Ask what stays frozen during a step.
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Not always
    wrong:
    - t: Yes, always
      note: Look for one case that breaks it.
    reply: It adds exactly what you tell it to add.
    inOrder:
    - Yes, always
    - Not always
  - kind: choice
    ask: Where does the miss come from?
    right:
    - The change is frozen during each step
    wrong:
    - t: The computer drops the digits after the point
      note: It keeps about 16 digits. The boat missed by more than 1 m/s.
    - t: The rule for the boat was only a guess
      note: The rule was right. The loop still missed.
    reply: In truth the change shrinks during the second. The loop notices only at the next step.
  prompt: '**Claim:** a computer adds without mistakes, so its simulation is exact.'
  reference_answer: The adding is fine. But each step uses a change that is already a bit old at its end.
  difficulty: 2
- key: true-for-steps-3
  concept: time-step
  kind: check
  dimension: application
  format: steps
  solved:
  - 'Take another claim: “with short steps, there is no miss.”'
  - With 0.1 s it was 8 cm, with 0.05 s it was 4 cm, with 0.025 s it was 2 cm.
  - It gets smaller each time, but it isn’t 0. Ask what stays frozen during a step.
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Not always
    wrong:
    - t: Yes, always
      note: Look for one case that breaks it.
    reply: A game has to be ready 60 times a second.
    inOrder:
    - Yes, always
    - Not always
  - kind: choice
    ask: What speaks against it?
    right:
    - Twice the work each time, for less gain
    wrong:
    - t: Short steps make the simulation explode
      note: It’s long steps that do that.
    - t: The result gets worse with each cut
      note: 'It gets better: 1.2, then 0.6, then 0.3.'
    reply: So you pick a step that’s short enough, and stop there.
  prompt: '**Claim:** the shortest step that a computer can do is always the best choice.'
  reference_answer: From a miss of 0.02 m to 0.01 m nobody sees a difference, but the computer works twice as long.
  difficulty: 2
  case_of: true-for-steps
- key: loop-code
  concept: euler-method
  kind: check
  dimension: application
  format: steps
  code:
  - v, dt = 0, 0.5
  - 'for i in range(2):'
  - '    a = 8 - v / 2'
  - '    v = v + a'
  - print(v)
  solved:
  - 'A smaller one: v = 0, a = 4, two steps of 0.5 s. By hand: 2, then 4 m/s.'
  - If the code adds a without the step, it says 4, then 8.
  - 'And count the turns: turns × step is the time that has gone by.'
  parts:
  - kind: number
    ask: What does it print?
    right: 12
    slips:
    - t: 7
      note: That’s right for a boat. But does line 4 use dt?
    - t: 16
      note: The second time, a is 8 − 8 ÷ 2 = 4.
    reply: 0 + 8 = 8, then 8 + 4 = 12. With dt it’s 4, and then 4 + 6 × 0.5 = 7 m/s.
  - kind: choice
    ask: What would this game do on a screen with more frames?
    right:
    - Speed up even faster
    wrong:
    - t: Speed up at the same pace
      note: For that, each step has to be multiplied by dt.
    - t: Speed up more slowly
      note: Each frame adds a whole second.
    reply: Without dt, each frame counts as a whole second.
  prompt: The motorboat again, with 2 steps of 0.5 s. Read the code before you run it.
  reference_answer: Change per second × step. Here the step was left out.
  difficulty: 2
- key: loop-code-2
  concept: euler-method
  kind: check
  dimension: application
  format: steps
  code:
  - v, dt = 0, 0.5
  - 'for i in range(4):'
  - '    v = v + (8 - v / 2) * dt'
  - print(round(v, 1))
  solved:
  - 'A smaller one: v = 0, a = 4, two steps of 0.5 s. By hand: 2, then 4 m/s.'
  - If the code adds a without the step, it says 4, then 8.
  - 'And count the turns: turns × step is the time that has gone by.'
  parts:
  - kind: number
    ask: How many seconds does this loop work out?
    right: 2
    slips:
    - t: 4
      note: That’s the number of turns. Each one is half a second.
    - t: 8
      note: That’s how many turns it would need for 4 s.
    reply: 4 turns × 0.5 s = 2 s. So it stops halfway.
  - kind: choice
    ask: You fix that. Then somebody makes dt half as long. What else has to change?
    right:
    - The number of steps, doubled
    wrong:
    - t: Nothing, the loop takes care of it
      note: It just counts turns. It doesn’t know about seconds.
    - t: The 8 from the motor, halved
      note: The motor doesn’t care about your steps.
    reply: Turns × dt has to stay 4 s.
  prompt: The boat should run for 4 s, in steps of 0.5 s. Read the code before you run it.
  reference_answer: The number of steps is the time divided by the step.
  difficulty: 2
  case_of: loop-code
- key: loop-code-3
  concept: euler-method
  kind: check
  dimension: application
  format: steps
  code:
  - v, dt = 0, 1
  - 'for i in range(4):'
  - '    a = 8 - v / 2'
  - '    v = v + a * dt'
  - print(v)
  solved:
  - 'A smaller one: v = 0, a = 4, two steps of 0.5 s. By hand: 2, then 4 m/s.'
  - If the code adds a without the step, it says 4, then 8.
  - 'And count the turns: turns × step is the time that has gone by.'
  parts:
  - kind: number
    ask: What does it print?
    right: 15
    slips:
    - t: 13.8
      note: That’s the truth. The loop does only four long steps.
    - t: 32
      note: a gets smaller with each turn.
    reply: 8, 12, 14, 15.
  - kind: choice
    ask: 'A tester says: “My formula gives 13.8 m/s, so your rule is wrong!” What do you answer?'
    right:
    - With steps of 1 s, that’s normal
    wrong:
    - t: You’re right, the rule is wrong
      note: A shorter step would get closer with the same rule.
    - t: You’re wrong, a formula is never exact
      note: Here the formula is exact. The loop isn’t.
    reply: With steps of 0.1 s, the same rule gives about 13.9. So the miss comes from the step.
  prompt: The boat runs for 4 s, in steps of 1 s. Read the code before you run it.
  reference_answer: Rule and loop are right. The step is long, so the loop misses by about 1.2 m/s.
  difficulty: 2
  case_of: loop-code
- key: loop-recall-a
  concept: euler-method
  kind: end_check
  stage: recall
  dimension: application
  prompt: A kart has 4 m/s. The rule for its acceleration is 10 − 2 × velocity, and the step is 0.5 s.
  reference_answer: 10 − 2 × 4 = 2, and 2 × 0.5 = 1. Then it starts over with 5 m/s.
  difficulty: 1
  format: blanks
  text: Right now the rule gives {{2 m/s²}}, so one step adds {{1 m/s}}. For the next step, you put {{the new velocity}}
    into the rule.
  decoys:
  - 6 m/s²
  - 2 m/s
  - the old velocity
- key: loop-recall-b
  concept: euler-method
  kind: end_check
  stage: recall
  dimension: recall
  format: numeric
  answer: 8
  tolerance: 0
  unit: m/s
  prompt: Right now a car has 6 m/s and an acceleration of 4 m/s². What does one step of 0.5 s give for its velocity,
    in m/s?
  reference_answer: 6 + 4 × 0.5 = 8 m/s.
  difficulty: 1
- key: loop-apply-a
  concept: euler-method
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 320
  tolerance: 0
  unit: liters
  prompt: 'A tank loses water through a crack: each hour, a fifth of what’s in it. It holds 500 liters now. What
    do two steps of 1 hour give, in liters?'
  reference_answer: 500 − 100 = 400, then 400 − 80 = 320 liters.
  difficulty: 2
- key: loop-distinguish-a
  concept: euler-method
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  groups:
    Stays as given:
    - The mass of the ball
    - The step dt
    New in each step:
    - The velocity
    - The drag, which grows with the speed
  replies:
  - piece: The drag, which grows with the speed
    note: When the speed changes, the drag does, too.
  prompt: A loop moves a ball in steps. Which numbers stay as given, and which ones are worked out anew in each
    step?
  reference_answer: What depends on the motion has to be worked out again.
  difficulty: 3
- key: loop-transfer-a
  concept: euler-method
  kind: end_check
  stage: transfer
  dimension: analysis
  format: choice
  options:
  - text: How many are inside now
    correct: true
  - text: How many came to the match
    note: The rule asks only for those who are still inside.
  - text: How long it takes until all are out
    note: That comes out of the loop. You don’t put it in.
  prompt: A match is over. Each minute, 1 in 5 of those still in the stadium get out. What do you need, to work
    out the next minute?
  reference_answer: A rule for the change needs only the numbers from now. That’s why it fits into a loop.
  difficulty: 3
- key: loop-connect-a
  concept: euler-method
  kind: end_check
  stage: connect
  dimension: synthesis
  format: fix
  code: true
  lines:
  - v, a, dt = 10, -4, 0.5
  - 'for i in range(3):'
  - '    v = v + a'
  - print(v)
  wrong: 2
  fix: '    v = v + a * dt'
  decoys:
  - '    v = v - a * dt'
  - '    v = a * dt'
  replies:
  - piece: '    v = v - a * dt'
    note: The acceleration is −4 already. Taking it off makes the kart faster.
  prompt: A kart drives at 10 m/s and brakes by 4 m/s each second. After 3 steps of 0.5 s it should have 4 m/s.
    Fix the wrong line.
  reference_answer: 'Each step takes off 4 × 0.5 = 2 m/s: 10, 8, 6, 4.'
  difficulty: 3
- key: step-recall-a
  concept: time-step
  kind: end_check
  stage: recall
  dimension: application
  prompt: With steps of 0.1 s, a loop takes 50 steps and misses by 8 cm. Now you take steps of 0.05 s.
  reference_answer: 'Half the step: twice the work, and about half the miss.'
  difficulty: 1
  format: blanks
  text: It takes {{100}} steps and misses by about {{4 cm}}. For a miss of about 2 cm, you need steps of {{0.025
    s}}.
  decoys:
  - '25'
  - 16 cm
  - 0.2 s
- key: step-recall-b
  concept: time-step
  kind: end_check
  stage: recall
  dimension: recall
  format: numeric
  answer: 150
  tolerance: 0
  unit: steps
  prompt: How many steps of 0.02 s does it take to simulate 3 s?
  reference_answer: 3 ÷ 0.02 = 150.
  difficulty: 1
- key: step-apply-a
  concept: time-step
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 0.6
  tolerance: 0
  unit: m
  prompt: With a step of 0.4 s, a loop misses the landing spot by 2.4 m. About how big is the miss with a step of
    0.1 s, in m?
  reference_answer: 0.1 is half of half of 0.4. So 2.4, then 1.2, then 0.6 m.
  difficulty: 2
- key: step-distinguish-a
  concept: time-step
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  groups:
    Yes, even with long steps:
    - The place, at a steady velocity
    - The velocity, at a steady acceleration
    No, it misses:
    - A velocity with drag
    - The place of a falling stone
  replies:
  - piece: The place of a falling stone
    note: Its velocity changes during the step, and the place depends on it.
  prompt: Does a loop with long steps get this right?
  reference_answer: If the change stays the same during a step, nothing gets old.
  difficulty: 3
- key: step-transfer-a
  concept: time-step
  kind: end_check
  stage: transfer
  dimension: analysis
  format: choice
  options:
  - text: Looking at it more often
    correct: true
  - text: Walking faster between two looks
    note: You’d leave the path just as far.
  - text: Taking a compass with finer marks on it
    note: Each look was right. In between, you drifted off.
  prompt: You hike in thick fog and look at your compass only every 500 m. You end up far from the hut. What helps
    most?
  reference_answer: Between two looks you trust an old direction. Shorter steps mean that it’s never old for long.
  difficulty: 3
---

## Four seconds of gas {#gas}
<!-- locator: Idea 1 -->
<!-- concept: euler-method -->
<!-- short -->

On a spring, the force changes all the time. It’s the same for a boat in water: the faster it is, the more the water holds it back. How do you find out where such a thing will be?

<!-- figure: 1 -->

### One second at a time

<!-- figure: 2 -->

### What you just did

<!-- figure: 3 -->

<!-- task: two-steps-by-hand -->

### Look again each time

<!-- figure: 4 -->

### Place and velocity
A moving thing needs two of these lines. The velocity changes the place, and the acceleration changes the velocity. For now, take all numbers from the start of the step.

<!-- task: place-and-velocity -->

<!-- task: not-only-motion -->

## How long is a step? {#step}
<!-- locator: Idea 2 -->
<!-- concept: time-step -->
<!-- short -->

<!-- figure: 1 -->

### Cut it in half

<!-- figure: 2 -->

<!-- task: half-the-step -->

<!-- task: true-for-steps -->

### Much too long

<!-- figure: 3 -->

<!-- task: short-enough -->

## Read it before you run it {#together}
<!-- locator: Idea 3 -->
<!-- concept: euler-method -->
<!-- short -->

<!-- task: loop-code -->

### Tell a friend
If you know the rule for how something changes, you can follow it step by step: change per second × step, add it, look again. Shorter steps come closer to the truth and cost more work.

Next puzzle: you build a cart on a spring with this loop. Nothing rubs, and still it swings wider and wider. Who is pushing?

## A rule about change becomes a loop {#full-loop}
<!-- locator: Full text -->

Often you don’t know where something will be, but you do know how it changes. A boat’s motor adds 8 m/s in each second, and the water takes off half of the velocity in each second. So its acceleration is 8 − velocity ÷ 2.

Leonhard Euler described a simple way to use such a rule, more than 250 years ago. Pick a small time step, **dt**. Then:

1. Work out the change per second from the numbers you have now.
2. Multiply it by the step.
3. Add it to the old number, and start over.

With steps of 1 s the boat goes 0, 8, 12, 14, 15 m/s. Each step trusts that the change stays as it is until the next look.

For motion you need two lines. New place = place + velocity × step, and new velocity = velocity + acceleration × step. In the plain version of the method, both use the numbers from the start of the step.

The same loop works for soup that cools, fish in a lake, or a song that spreads. All it needs is a rule for the change.

## The size of the step {#full-step}
<!-- locator: Full text -->

The truth after 4 s is about 13.8 m/s. Steps of 1 s give 15, half a second gives 14.4, a quarter gives 14.1. Each time you cut the step in half, the miss is about halved as well. And each time, the computer has twice as much to do.

Why is there a miss? During a step, the boat gets faster, so the change gets smaller. The loop doesn’t notice that until the next step. If the change really stays the same, such as the velocity of a falling stone without air, then even long steps give the right velocity.

## Where it stops working {#full-limits}
<!-- locator: Full text -->

With one step of 4 s, the boat jumps to 32 m/s. The next step brings it back to 0, then 32 again. Nothing like that happens in water. With even longer steps, the numbers grow without end.

So if a simulation looks wild, try half the step. If the trouble goes away, it came from the step. If it stays, look at your rule.

There are better ways to take a step that miss far less for the same work. Most games still use something close to this loop, because it’s short and quick.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Numerical Integration](https://gafferongames.com/post/integration_basics/) by Glenn Fiedler, about this loop in game engines and better ones.
- [Euler’s Method](https://tutorial.math.lamar.edu/classes/de/eulersmethod.aspx) in Paul’s Online Math Notes, with the formulas and more examples.
