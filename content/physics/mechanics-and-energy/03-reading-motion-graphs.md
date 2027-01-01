---
slug: reading-motion-graphs
title: Reading motion graphs
objectives:
- Tell a graph of position from a graph of velocity
- Read velocity and acceleration from the steepness of a line
- Get the distance moved from the area under a velocity line
concepts:
- motion-graphs
- area-under-velocity
exercises:
- key: height-or-steepness
  concept: motion-graphs
  kind: check
  dimension: application
  format: sort
  groups:
    At the height:
    - Where is the cart at 3 s?
    - Has it passed the flag?
    At the steepness:
    - How fast is it at 3 s?
    - Is it going left or right?
  replies:
  - piece: Is it going left or right?
    note: Up means to the right, down means to the left.
  prompt: You have a graph of **position**. Where do you look for each answer?
  reference_answer: On a graph of position, height is a place and steepness is a velocity.
  difficulty: 2
- key: height-or-steepness-2
  concept: motion-graphs
  kind: check
  dimension: application
  format: sort
  groups:
    At the height:
    - How fast is the cart at 3 s?
    - Is it going left or right?
    At the steepness:
    - How hard is it braking?
    - How quickly does it gain speed?
  replies:
  - piece: Is it going left or right?
    note: Above zero means right, below zero means left. Height tells you.
  prompt: You have a graph of **velocity**. Where do you look for each answer?
  reference_answer: On a graph of velocity, height is the velocity and steepness is the acceleration.
  difficulty: 2
  case_of: height-or-steepness
- key: height-or-steepness-3
  concept: motion-graphs
  kind: check
  dimension: application
  format: sort
  groups:
    Graph of position:
    - Flat means standing still
    - Steep means fast
    Graph of velocity:
    - Flat means a steady speed
    - Steep means a big change of speed
  replies:
  - piece: Flat means standing still
    note: The same place, second after second.
  - piece: Flat means a steady speed
    note: The velocity stays, so the cart keeps rolling.
  prompt: A flat line, a steep line. Which graph makes each sentence true?
  reference_answer: The same shape says something else as soon as the name on the axis changes.
  difficulty: 2
  case_of: height-or-steepness
- key: read-the-line
  concept: motion-graphs
  kind: check
  dimension: application
  format: steps
  plane:
    x:
    - 0
    - 6
    y:
    - 0
    - 8
    names:
    - seconds
    - meters
    arrows:
    - from:
      - 1
      - 1
      at:
      - 3
      - 7
      t: Ada
  solved:
  - 'Read both ends of the line: across, then up.'
  - 'Velocity: how much it rises, for each second across.'
  - Go on from the last point, second by second.
  parts:
  - kind: number
    ask: What is Ada’s velocity, in m/s?
    right: 3
    reply: 6 m in 2 s is 3 m/s.
    slips:
    - t: 7
      note: 'That’s the height at the end: a place, not a velocity.'
    - t: 6
      note: That’s how far the line rises or falls. It took 2 s.
    - t: -3
      note: Right size. Does the line go up or down?
    - t: 2.3333
      note: The line doesn’t start at zero. Count from where it starts.
  - kind: number
    ask: If Ada goes on like that, what’s the position at 5 s, in m?
    right: 13
    reply: 7 + 2 × 3 = 13.
    slips:
    - t: 15
      note: That forgets where the line started.
    - t: 10
      note: That’s one second later only.
    - t: 7
      note: That’s the place at 3 s. Go on from there.
  prompt: This is a graph of position. Ada keeps the same velocity from 1 s to 3 s.
  reference_answer: The line goes from 1 m to 7 m in 2 s, so 3 m/s. At 5 s that gives 13 m.
  difficulty: 2
- key: read-the-line-2
  concept: motion-graphs
  kind: check
  dimension: application
  format: steps
  plane:
    x:
    - 0
    - 6
    y:
    - 0
    - 8
    names:
    - seconds
    - meters
    arrows:
    - from:
      - 1
      - 8
      at:
      - 3
      - 4
      t: Bo
  solved:
  - 'Read both ends of the line: across, then up.'
  - 'Velocity: how much it rises, for each second across.'
  - Go on from the last point, second by second.
  parts:
  - kind: number
    ask: What is Bo’s velocity, in m/s?
    right: -2
    reply: −4 m in 2 s is −2 m/s.
    slips:
    - t: 4
      note: 'That’s the height at the end: a place, not a velocity.'
    - t: -4
      note: That’s how far the line rises or falls. It took 2 s.
    - t: 2
      note: Right size. Does the line go up or down?
    - t: 1.3333
      note: The line doesn’t start at zero. Count from where it starts.
  - kind: number
    ask: If Bo goes on like that, what’s the position at 4 s, in m?
    right: 2
    reply: 4 − 1 × 2 = 2.
    slips:
    - t: -8
      note: That forgets where the line started.
    - t: 4
      note: That’s the place at 3 s. Go on from there.
  prompt: This is a graph of position. Bo keeps the same velocity from 1 s to 3 s.
  reference_answer: The line goes from 8 m to 4 m in 2 s, so −2 m/s. At 4 s that gives 2 m.
  difficulty: 2
  case_of: read-the-line
- key: read-the-line-3
  concept: motion-graphs
  kind: check
  dimension: application
  format: steps
  plane:
    x:
    - 0
    - 6
    y:
    - 0
    - 8
    names:
    - seconds
    - meters
    arrows:
    - from:
      - 2
      - 1
      at:
      - 5
      - 7
      t: Cy
  solved:
  - 'Read both ends of the line: across, then up.'
  - 'Velocity: how much it rises, for each second across.'
  - Go on from the last point, second by second.
  parts:
  - kind: number
    ask: What is Cy’s velocity, in m/s?
    right: 2
    reply: 6 m in 3 s is 2 m/s.
    slips:
    - t: 7
      note: 'That’s the height at the end: a place, not a velocity.'
    - t: 6
      note: That’s how far the line rises or falls. It took 3 s.
    - t: -2
      note: Right size. Does the line go up or down?
    - t: 1.4
      note: The line doesn’t start at zero. Count from where it starts.
  - kind: number
    ask: If Cy goes on like that, what’s the position at 8 s, in m?
    right: 13
    reply: 7 + 3 × 2 = 13.
    slips:
    - t: 16
      note: That forgets where the line started.
    - t: 9
      note: That’s one second later only.
    - t: 7
      note: That’s the place at 5 s. Go on from there.
  prompt: This is a graph of position. Cy keeps the same velocity from 2 s to 5 s.
  reference_answer: The line goes from 1 m to 7 m in 3 s, so 2 m/s. At 8 s that gives 13 m.
  difficulty: 2
  case_of: read-the-line
- key: read-the-line-4
  concept: motion-graphs
  kind: check
  dimension: application
  format: steps
  plane:
    x:
    - 0
    - 6
    y:
    - 0
    - 9
    names:
    - seconds
    - meters
    arrows:
    - from:
      - 1
      - 2
      at:
      - 3
      - 8
      t: Dee
  solved:
  - 'Read both ends of the line: across, then up.'
  - 'Velocity: how much it rises, for each second across.'
  - Go on from the last point, second by second.
  parts:
  - kind: number
    ask: What is Dee’s velocity, in m/s?
    right: 3
    reply: 6 m in 2 s is 3 m/s.
    slips:
    - t: 8
      note: 'That’s the height at the end: a place, not a velocity.'
    - t: 6
      note: That’s how far the line rises or falls. It took 2 s.
    - t: -3
      note: Right size. Does the line go up or down?
    - t: 2.6667
      note: The line doesn’t start at zero. Count from where it starts.
  - kind: number
    ask: If Dee goes on like that, what’s the position at 6 s, in m?
    right: 17
    reply: 8 + 3 × 3 = 17.
    slips:
    - t: 18
      note: That forgets where the line started.
    - t: 11
      note: That’s one second later only.
    - t: 8
      note: That’s the place at 3 s. Go on from there.
  prompt: This is a graph of position. Dee keeps the same velocity from 1 s to 3 s.
  reference_answer: The line goes from 2 m to 8 m in 2 s, so 3 m/s. At 6 s that gives 17 m.
  difficulty: 2
  case_of: read-the-line
- key: home-by-the-graph
  concept: area-under-velocity
  kind: check
  dimension: application
  format: sort
  groups:
    Back at the start:
    - 2 s at 3 m/s, 2 s at −3 m/s
    - 1 s at 6 m/s, 3 s at −2 m/s
    Somewhere else:
    - 4 s at 1 m/s
    - 3 s at 2 m/s, 1 s at −2 m/s
  replies:
  - piece: 1 s at 6 m/s, 3 s at −2 m/s
    note: 6 m out, and 3 × 2 = 6 m back.
  - piece: 3 s at 2 m/s, 1 s at −2 m/s
    note: 6 m out, only 2 m back.
  prompt: Each run is told by its velocity. Which ones end where they began?
  reference_answer: Above zero adds meters, below zero takes them away. Equal areas bring you home.
  difficulty: 2
- key: home-by-the-graph-2
  concept: area-under-velocity
  kind: check
  dimension: application
  format: sort
  groups:
    6 m:
    - 3 s at 2 m/s
    - From 0 to 6 m/s in 2 s, evenly
    12 m:
    - 3 s at 4 m/s
    - From 0 to 6 m/s in 4 s, evenly
  replies:
  - piece: From 0 to 6 m/s in 2 s, evenly
    note: The average is 3 m/s, for 2 s.
  - piece: From 0 to 6 m/s in 4 s, evenly
    note: The average is 3 m/s, for 4 s.
  prompt: How far does each run go to the right overall?
  reference_answer: A flat line makes a rectangle. An even climb from 0 makes half of one.
  difficulty: 2
  case_of: home-by-the-graph
- key: home-by-the-graph-3
  concept: area-under-velocity
  kind: check
  dimension: application
  format: sort
  groups:
    Height of the line:
    - The velocity at 2 s
    Steepness of the line:
    - The acceleration at 2 s
    Area under the line:
    - The meters from 0 to 2 s
  replies:
  - piece: The meters from 0 to 2 s
    note: m/s times s leaves meters.
  prompt: One graph of velocity. What gives you each answer?
  reference_answer: Three questions, three ways to read the same line.
  difficulty: 2
  case_of: home-by-the-graph
- key: under-the-line
  concept: area-under-velocity
  kind: check
  dimension: application
  format: steps
  plane:
    x:
    - 0
    - 6
    y:
    - 0
    - 8
    names:
    - seconds
    - m/s
    arrows:
    - from:
      - 0
      - 0
      at:
      - 4
      - 6
      t: The kart
  solved:
  - An even change has its average in the middle.
  - Average velocity times seconds gives meters.
  - 'Check it: count the squares under the line.'
  parts:
  - kind: number
    ask: What is the average velocity, in m/s?
    right: 3
    reply: Halfway between 0 and 6.
    slips:
    - t: 6
      note: Take the middle of the two, not the sum.
    - t: 1.5
      note: 'That’s how quickly it changes: the steepness.'
  - kind: number
    ask: How far does it move in that time, in m?
    right: 12
    reply: '3 m/s for 4 s: 12 m. That’s the area under the line.'
    slips:
    - t: 24
      note: That’s the whole rectangle. The line cuts part of it off.
    - t: 3
      note: That’s the average. Keep it up for all the seconds.
    - t: 6
      note: That’s the velocity at the end, not the way it went.
  prompt: This is a graph of velocity. The kart goes from 0 m/s to 6 m/s, changing evenly.
  reference_answer: Halfway between 0 and 6 is 3 m/s. For 4 s that’s 12 m, the area under the line.
  difficulty: 2
- key: under-the-line-2
  concept: area-under-velocity
  kind: check
  dimension: application
  format: steps
  plane:
    x:
    - 0
    - 6
    y:
    - 0
    - 8
    names:
    - seconds
    - m/s
    arrows:
    - from:
      - 0
      - 2
      at:
      - 2
      - 6
      t: The sled
  solved:
  - An even change has its average in the middle.
  - Average velocity times seconds gives meters.
  - 'Check it: count the squares under the line.'
  parts:
  - kind: number
    ask: What is the average velocity, in m/s?
    right: 4
    reply: Halfway between 2 and 6.
    slips:
    - t: 6
      note: That’s the fastest moment only.
    - t: 8
      note: Take the middle of the two, not the sum.
    - t: 2
      note: 'That’s how quickly it changes: the steepness.'
  - kind: number
    ask: How far does it move in that time, in m?
    right: 8
    reply: '4 m/s for 2 s: 8 m. That’s the area under the line.'
    slips:
    - t: 12
      note: That’s the whole rectangle. The line cuts part of it off.
    - t: 4
      note: That’s the average. Keep it up for all the seconds.
    - t: 6
      note: That’s the velocity at the end, not the way it went.
  prompt: This is a graph of velocity. The sled goes from 2 m/s to 6 m/s, changing evenly.
  reference_answer: Halfway between 2 and 6 is 4 m/s. For 2 s that’s 8 m, the area under the line.
  difficulty: 2
  case_of: under-the-line
- key: under-the-line-3
  concept: area-under-velocity
  kind: check
  dimension: application
  format: steps
  plane:
    x:
    - 0
    - 6
    y:
    - 0
    - 8
    names:
    - seconds
    - m/s
    arrows:
    - from:
      - 0
      - 8
      at:
      - 3
      - 0
      t: The bus
  solved:
  - An even change has its average in the middle.
  - Average velocity times seconds gives meters.
  - 'Check it: count the squares under the line.'
  parts:
  - kind: number
    ask: What is the average velocity, in m/s?
    right: 4
    reply: Halfway between 8 and 0.
    slips:
    - t: 8
      note: Take the middle of the two, not the sum.
    - t: 2.6667
      note: 'That’s how quickly it changes: the steepness.'
  - kind: number
    ask: How far does it move in that time, in m?
    right: 12
    reply: '4 m/s for 3 s: 12 m. That’s the area under the line.'
    slips:
    - t: 24
      note: That’s the whole rectangle. The line cuts part of it off.
    - t: 4
      note: That’s the average. Keep it up for all the seconds.
    - t: 0
      note: That’s the velocity at the end, not the way it went.
  prompt: This is a graph of velocity. The bus goes from 8 m/s to 0 m/s, changing evenly.
  reference_answer: Halfway between 8 and 0 is 4 m/s. For 3 s that’s 12 m, the area under the line.
  difficulty: 2
  case_of: under-the-line
- key: under-the-line-4
  concept: area-under-velocity
  kind: check
  dimension: application
  format: steps
  plane:
    x:
    - 0
    - 6
    y:
    - 0
    - 8
    names:
    - seconds
    - m/s
    arrows:
    - from:
      - 0
      - 3
      at:
      - 4
      - 7
      t: The train
  solved:
  - An even change has its average in the middle.
  - Average velocity times seconds gives meters.
  - 'Check it: count the squares under the line.'
  parts:
  - kind: number
    ask: What is the average velocity, in m/s?
    right: 5
    reply: Halfway between 3 and 7.
    slips:
    - t: 7
      note: That’s the fastest moment only.
    - t: 10
      note: Take the middle of the two, not the sum.
    - t: 1
      note: 'That’s how quickly it changes: the steepness.'
  - kind: number
    ask: How far does it move in that time, in m?
    right: 20
    reply: '5 m/s for 4 s: 20 m. That’s the area under the line.'
    slips:
    - t: 28
      note: That’s the whole rectangle. The line cuts part of it off.
    - t: 5
      note: That’s the average. Keep it up for all the seconds.
    - t: 7
      note: That’s the velocity at the end, not the way it went.
  prompt: This is a graph of velocity. The train goes from 3 m/s to 7 m/s, changing evenly.
  reference_answer: Halfway between 3 and 7 is 5 m/s. For 4 s that’s 20 m, the area under the line.
  difficulty: 2
  case_of: under-the-line
- key: read-from-a-list
  concept: motion-graphs
  kind: check
  dimension: application
  format: steps
  code:
  - 'x = [9, 6, 3, 0]   # m, at 0 to 3 s'
  - first = x[1] - x[0]
  - last = x[3] - x[2]
  - 'print(first == last)   # True'
  solved:
  - 'A smaller one: x = [1, 4], one second apart.'
  - It climbed 4 − 1 = 3 m in 1 s. The last height alone would give 4.
  - 'So ask: does the code use how high the line is, or how much it climbed?'
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 0
    miss: Work it out by hand and compare. Sometimes the code is right.
    reply: Nothing’s wrong here.
  - kind: choice
    ask: How do you know it’s fine?
    right:
    - It loses 3 m in every second
    wrong:
    - t: The code ran without an error
      note: Broken code often runs without one too.
    - t: A list that goes down always slows
      note: 9, 6, 3, 0 goes down by the same step each time.
    reply: 'Falling evenly means a steady velocity to the left: −3 m/s.'
  prompt: 'The position list goes down. A tester says: “It’s slowing down, so the velocity should shrink.”'
  reference_answer: The places fall, the steps don’t change. It moves left at a steady 3 m/s.
  difficulty: 2
- key: read-from-a-list-2
  case_of: read-from-a-list
  concept: motion-graphs
  kind: check
  dimension: application
  format: steps
  code:
  - 'x = [0, 2, 5, 8]   # m, at 0 to 3 s'
  - seconds = 3 - 1
  - velocity = x[3] / seconds
  - 'print(velocity)   # 4.0'
  solved:
  - 'A smaller one: x = [1, 4], one second apart.'
  - It climbed 4 − 1 = 3 m in 1 s. The last height alone would give 4.
  - 'So ask: does the code use how high the line is, or how much it climbed?'
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 3
    miss: How far did it get between 1 s and 3 s? Which line uses something else?
    reply: Line 3 reads the height, not the climb.
  - kind: fix
    ask: Fix it.
    text: velocity = ({{x[3] - x[1]}}) / seconds
    tiles:
    - t: x[3] + x[1]
      note: A sum of two places isn’t a way.
    - t: x[1]
      note: That’s where it was at 1 s.
    reply: 'From 2 m to 8 m in 2 s: 3 m/s.'
    typed:
    - velocity = (x[3]-x[1]) / 2
    - velocity = (8 - 2) / 2
    slips:
    - t: velocity = x[3] - x[1]
      note: That’s the way, 6 m. It took 2 s.
  - kind: choice
    ask: When would line 3 have been right?
    right:
    - If it had been at 0 m at 1 s
    wrong:
    - t: If it had moved a lot faster
      note: The speed isn’t the trouble, the starting place is.
    - t: If the list were longer
      note: Extra numbers don’t change this line.
    reply: The height is only the climb when you start at zero.
  prompt: A list holds the position at each second. The game should show the velocity between 1 s and 3 s. It looks
    too fast.
  reference_answer: 'Steepness is the climb over the time: (8 − 2) ÷ 2 = 3 m/s.'
  difficulty: 2
- key: read-from-a-list-3
  concept: motion-graphs
  kind: check
  dimension: application
  format: steps
  code:
  - 'v = [1, 3, 5, 7, 9]   # m/s'
  - change = v[4] - v[0]
  - a = 4 / change
  - 'print(a)   # 0.5'
  solved:
  - 'A smaller one: x = [1, 4], one second apart.'
  - It climbed 4 − 1 = 3 m in 1 s. The last height alone would give 4.
  - 'So ask: does the code use how high the line is, or how much it climbed?'
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 3
    miss: 'Look at the list: how much does each second add? Which line turns it around?'
    reply: Line 3 is upside down.
  - kind: fix
    ask: Fix it.
    text: a = {{change / 4}}
    tiles:
    - t: change * 4
      note: That gives 32. It took longer, so it should be less.
    - t: v[4] / 4
      note: That forgets the 1 m/s at the start.
    reply: '8 m/s in 4 s: 2 m/s each second.'
    typed:
    - a = (v[4] - v[0]) / 4
    - a = 8 / 4
    slips:
    - t: a = change
      note: That’s the change over all 4 s.
  - kind: choice
    ask: What did 0.5 tell you?
    right:
    - The seconds needed for 1 m/s more
    wrong:
    - t: The meters it moves in each second
      note: That would be the velocity.
    - t: Half the acceleration
      note: It’s 1 divided by it, which only looks like a half or a quarter.
    reply: Seconds on top, so it answers “how long”, not “how quickly”.
  prompt: A list holds the velocity at each second. The game should show the acceleration between 0 s and 4 s.
  reference_answer: 'Steepness is climb over time: 8 ÷ 4 = 2 m/s².'
  difficulty: 2
  case_of: read-from-a-list
- key: add-up-the-seconds
  concept: area-under-velocity
  kind: check
  dimension: application
  format: steps
  code:
  - 'velocities = [2, 4, 4]   # m/s'
  - x = 0
  - 'for v in velocities:'
  - '    x = v * 1'
  - print(x)
  solved:
  - 'A smaller one: 1 m/s for a second, then 3 m/s for a second. That’s 1 + 3 = 4 m.'
  - 'Walk through the loop: does x keep the meters it already had?'
  - Area means adding up every second, with its sign.
  parts:
  - kind: number
    ask: What does it print?
    right: 4
    slips:
    - t: 10
      note: That’s what it should be. Does line 4 keep the old x?
    reply: Every turn throws the old x away, so only the last 4 is left.
  - kind: choice
    ask: For which run would this code be right?
    right:
    - One that moves only in the last second
    wrong:
    - t: One that keeps the same velocity all along
      note: Then it still forgets every second but one.
    - t: One that runs to the right and ends where it began
      note: Then x should be 0, and the code shows the last second.
    reply: 'The area is a sum, so every second has to be added: x = x + v.'
  prompt: Each number is the velocity for one whole second. The runner should end at 10 m. Read the code before
    you run it.
  reference_answer: 'Each second adds its own piece of area: 2 + 4 + 4 = 10 m.'
  difficulty: 2
- key: add-up-the-seconds-2
  concept: area-under-velocity
  kind: check
  dimension: application
  format: steps
  code:
  - seconds = 4
  - 'end_velocity = 6   # m/s'
  - moved = end_velocity * seconds
  - print(moved)
  solved:
  - 'A smaller one: 1 m/s for a second, then 3 m/s for a second. That’s 1 + 3 = 4 m.'
  - 'Walk through the loop: does x keep the meters it already had?'
  - Area means adding up every second, with its sign.
  parts:
  - kind: number
    ask: What does it print?
    right: 24
    slips:
    - t: 12
      note: That’s the real height. Which velocity does line 3 use?
    reply: 6 × 4 = 24. The real height is 3 × 4 = 12 m.
  - kind: choice
    ask: Which area did the code work out?
    right:
    - The whole rectangle
    wrong:
    - t: The triangle under the line
      note: 'That’s half as much: 12.'
    - t: The steepness of the line
      note: That would be 6 ÷ 4.
    reply: The line climbs from 0, so the area below it is a triangle.
  prompt: A rocket climbs from 0 m/s to 6 m/s in 4 s, evenly. Read the code before you run it.
  reference_answer: The velocity grows evenly from 0 to 6, so the average is 3 m/s, and 3 × 4 = 12 m.
  difficulty: 2
  case_of: add-up-the-seconds
- key: add-up-the-seconds-3
  concept: area-under-velocity
  kind: check
  dimension: application
  format: steps
  code:
  - 'x = 5          # m, at the start'
  - 'for v in [3, 3, -3, -3]:'
  - '    x = x + v'
  - print(x)
  solved:
  - 'A smaller one: 1 m/s for a second, then 3 m/s for a second. That’s 1 + 3 = 4 m.'
  - 'Walk through the loop: does x keep the meters it already had?'
  - Area means adding up every second, with its sign.
  parts:
  - kind: number
    ask: What does it print?
    right: 5
    slips:
    - t: 0
      note: The runs cancel. Where did it start?
    - t: 17
      note: Two of the steps are negative.
    reply: 5 + 3 + 3 − 3 − 3 = 5.
  - kind: choice
    ask: A tester says that x must be 0. What do you answer?
    right:
    - The areas cancel, and the start stays
    wrong:
    - t: You’re right, the loop should begin at 0 m
      note: Then the start at 5 m would get lost.
    - t: You’re right, somewhere a minus sign is missing
      note: Two steps go right, two go left. Both signs are there.
    reply: The area says how far it moved, not where it is.
  prompt: The runner starts at 5 m and runs 2 s right, then 2 s left. Read the code before you run it.
  reference_answer: 6 m right and 6 m left change the position by 0. From 5 m, that’s 5 m.
  difficulty: 2
  case_of: add-up-the-seconds
- key: graphs-recall-1
  concept: motion-graphs
  kind: end_check
  stage: recall
  dimension: application
  prompt: 'Two graphs look the same: a straight line, steadily up. One shows position, the other velocity. In which
    one does the runner feel a push the whole time?'
  reference_answer: Steepness is the velocity on a graph of position, and the acceleration on a graph of velocity.
    Only the second runner keeps getting faster.
  difficulty: 1
  format: choice
  options:
  - text: In the graph of velocity
    correct: true
  - text: In the graph of position
    note: A straight line there means a steady velocity.
  - text: In both of them, since both go up
    note: Steepness means something else on each graph.
- key: graphs-recall-2
  concept: motion-graphs
  kind: end_check
  stage: recall
  dimension: recall
  format: numeric
  answer: 2
  tolerance: 0
  unit: m/s
  prompt: On a graph of position, a line goes from 3 m at 0 s to 11 m at 4 s. What is the velocity, in m/s?
  reference_answer: 'It climbs 8 m in 4 s: 2 m/s.'
  difficulty: 1
- key: graphs-apply-1
  concept: motion-graphs
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 2
  tolerance: 0
  unit: m/s
  prompt: On a graph of position, Ada’s line goes from 0 m to 12 m in 3 s. Bo’s goes from 6 m to 12 m in the same
    3 s. How much faster is Ada, in m/s?
  reference_answer: 'Ada: 12 ÷ 3 = 4 m/s. Bo: 6 ÷ 3 = 2 m/s. The difference is 2. They end side by side.'
  difficulty: 2
- key: graphs-distinguish-1
  concept: motion-graphs
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  groups:
    Graph of position:
    - It moves left at a steady pace
    - It gets closer to the flag
    Graph of velocity:
    - It brakes while going right
    - It has a steady negative acceleration
  replies:
  - piece: It brakes while going right
    note: Still above zero, so still to the right.
  prompt: Both graphs show a straight line going down, above zero. What does it mean on each?
  reference_answer: On a graph of position the place goes left. On a graph of velocity the cart still goes right,
    slower and slower.
  difficulty: 3
- key: graphs-transfer-1
  concept: motion-graphs
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  options:
  - text: The amount of water stays the same
    correct: true
  - text: The tub is empty
    note: Empty is a height of zero, not a flat line.
  - text: The water flows in steadily
    note: Then the line would climb.
  prompt: A graph shows the water in a tub, in liters, against minutes. It climbs, stays flat, then falls steeply.
    What does the flat part mean?
  reference_answer: The height is the amount of water. Flat means that the amount doesn’t change.
  difficulty: 3
- key: area-recall-1
  concept: area-under-velocity
  kind: end_check
  stage: recall
  dimension: application
  prompt: 'A graph of velocity: 2 s at 3 m/s, then 3 s at −2 m/s.'
  reference_answer: '2 × 3 = 6 and 3 × −2 = −6. Together 0: it’s back.'
  difficulty: 1
  format: blanks
  text: The area above zero is {{6}} m, the area below is {{−6}} m. So the cart ends {{where it began}}.
  decoys:
  - '5'
  - 12 m away
  - −1
- key: area-recall-2
  concept: area-under-velocity
  kind: end_check
  stage: recall
  dimension: recall
  format: numeric
  answer: 15
  tolerance: 0
  unit: m
  prompt: A cart has a steady 3 m/s for 5 s. How big is the area under its velocity line, in m?
  reference_answer: 3 × 5 = 15.
  difficulty: 1
- key: area-apply-1
  concept: area-under-velocity
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 50
  tolerance: 0
  unit: m
  prompt: A bus goes from 0 m/s to 10 m/s in 4 s, evenly, and then keeps 10 m/s for 3 s. How far does it get, in
    m?
  reference_answer: '10 × 4 ÷ 2 = 20 m, then 10 × 3 = 30 m: 50 m.'
  difficulty: 2
- key: area-distinguish-1
  concept: area-under-velocity
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  groups:
    The graph tells you:
    - How far it moved in 4 s
    - When it turned around
    You need more:
    - Where it is at 4 s
    - Who was ahead at the start
  replies:
  - piece: Where it is at 4 s
    note: Two runners with the same graph can start on different spots.
  - piece: When it turned around
    note: That’s where the line crosses zero.
  prompt: You only have the graph of velocity. What can you know for sure?
  reference_answer: The area gives the change in position. Where it began isn’t on the graph.
  difficulty: 3
- key: area-transfer-1
  concept: area-under-velocity
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  answer: 20
  tolerance: 0
  unit: liters
  prompt: A tap’s flow falls evenly from 8 to 0 liters per minute in 5 minutes. How many liters come out?
  reference_answer: 'The average flow is 4 liters per minute: 4 × 5 = 20.'
  difficulty: 3
- key: area-connect-1
  concept: area-under-velocity
  kind: end_check
  stage: connect
  dimension: synthesis
  format: fix
  code: true
  lines:
  - 'x = 2          # m'
  - 'for v in [4, -1, 3]:'
  - '    x = v'
  - print(x)
  wrong: 2
  fix: '    x = x + v'
  decoys:
  - '    x = x * v'
  - '    x = 2 + v'
  replies:
  - piece: '    x = 2 + v'
    note: That starts again from 2 m every second.
  prompt: Each number is the velocity for one second. The runner starts at 2 m and should end at 8 m. Fix the wrong
    line.
  reference_answer: 'Add each second’s meters to the position: 2 + 4 − 1 + 3 = 8.'
  difficulty: 3
---

## The lines cross. Who’s faster? {#graphs}
<!-- locator: Idea 1 -->
<!-- concept: motion-graphs -->
<!-- short -->

Your game can draw every run as a line. Here are two runners on one graph of position.

<!-- figure: 1 -->

### Draw this run
Turn a story into a line.

<!-- figure: 2 -->

### At the crossing
Same place, same moment. But not the same velocity.

<!-- figure: 3 -->

<!-- task: height-or-steepness -->

<!-- task: read-the-line -->

## Meters hide under the line {#area}
<!-- locator: Idea 2 -->
<!-- concept: area-under-velocity -->
<!-- short -->

### Find the meters
This graph shows **velocity**. Nothing on it says how far the runner gets. Or does it?

<!-- figure: 1 -->

### Why squares turn into meters
Each square is 1 second wide and 1 m/s high.

<!-- figure: 2 -->

<!-- task: home-by-the-graph -->

<!-- task: under-the-line -->

### Rolling back, or just slower?
The line on this graph of velocity goes down: 6, then 4, then 2.

<!-- figure: 3 -->

## Find it, fix it, say why {#together}
<!-- locator: Idea 3 -->
<!-- concept: area-under-velocity -->
<!-- short -->

<!-- task: read-from-a-list -->

<!-- task: add-up-the-seconds -->

### Tell a friend
Read the name of the axis first. Steepness tells you how fast the thing on the axis changes. The area under a velocity line tells you how far something moved, but not where it started.

Next puzzle: your character runs right **and** jumps up. How do you describe a move that goes two ways at once?

## Height and steepness {#full-graphs}
<!-- locator: Full text -->

A graph of **position** shows a place at each second. Its height says where, its steepness says how fast. A line that falls is a runner going left. A flat line is a runner standing still.

A graph of **velocity** looks the same and says something else. Its height says how fast and which way. Its steepness is the acceleration. A flat line is a steady velocity, so the runner is still moving. A line that falls but stays above zero is a runner who brakes while going right.

Where two lines cross on a graph of position, two runners are at the same place. The steeper line belongs to the faster one.

## The area under the velocity {#full-area}
<!-- locator: Full text -->

Three meters per second for five seconds makes 15 m. On the graph, that’s a rectangle 5 wide and 3 high. **The area under a velocity line is the change in position.**

If the velocity climbs evenly from zero, the area is a triangle: half of the rectangle. From 0 to 6 m/s in 4 s the average is 3 m/s, which makes 12 m.

Area below zero counts as negative, because the runner moves back.

In code, you add up one thin piece after another: for every frame, position plus velocity times the length of the frame. That’s what your game does.

## Where it stops working {#full-limits}
<!-- locator: Full text -->

The area tells you how far something moved, not where it is. For that, you also need the starting place, and a graph of velocity doesn’t show it.

Adding up pieces is exact only if the velocity stays the same during each piece. If it changes within one, the sum is a bit off. Thinner pieces make the error smaller.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Graphical Analysis of One-Dimensional Motion](https://openstax.org/books/college-physics-2e/pages/2-8-graphical-analysis-of-one-dimensional-motion) in College Physics 2e by OpenStax, a free textbook.
- [The Moving Man](https://phet.colorado.edu/en/simulations/moving-man) by PhET, which draws position, velocity and acceleration while the man walks.
