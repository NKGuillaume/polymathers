---
slug: flying-a-delivery-drone
title: 'Checkpoint: flying a delivery drone'
objectives:
- Solve new problems with every idea of the unit
- Pick the right idea when nobody tells you which one it is
- Work the answer out by hand and check it
concepts:
- position-and-displacement
- velocity-and-speed
- acceleration
- speeding-up-or-slowing-down
- motion-graphs
- area-under-velocity
- motion-components
- rebuilding-a-move
- unit-checking
- what-units-miss
- claim-and-evidence
exercises:
- key: where-it-took-off
  concept: position-and-displacement
  kind: check
  dimension: application
  format: steps
  solved:
  - You know the end. Undo the legs one by one.
  - Undoing a flight to the right goes left.
  - For the propellers, add both legs.
  parts:
  - kind: number
    ask: At which position did it take off, in m?
    right: -2
    reply: 3 − (12 − 7) = −2.
    slips:
    - t: 8
      note: 'That plays the trip once more. Go backward: undo each leg.'
    - t: 5
      note: That’s how far the trip carried it. Take it off where it hovers now.
    - t: 2
      note: Right size. Play the trip from there and see where you end.
  - kind: number
    ask: How many meters did the propellers work for?
    right: 19
    reply: '7 + 12 = 19: every meter counts.'
    slips:
    - t: 5
      note: That’s the gap between take-off and now. The propellers pay for both legs.
    - t: 12
      note: The first leg costs power as well.
  prompt: A delivery drone hovers at 3 m on a long street. Before that it flew 7 m left, then 12 m right.
  reference_answer: 'Undo the trip: 3 − 12 + 7 = −2 m. The propellers worked for 19 m.'
  difficulty: 2
- key: where-it-took-off-2
  concept: position-and-displacement
  kind: check
  dimension: application
  format: steps
  solved:
  - You know the end. Undo the legs one by one.
  - Undoing a flight to the right goes left.
  - For the propellers, add both legs.
  parts:
  - kind: number
    ask: At which position did it take off, in m?
    right: 5
    reply: −4 − (6 − 15) = 5.
    slips:
    - t: -13
      note: 'That plays the trip once more. Go backward: undo each leg.'
    - t: -9
      note: That’s how far the trip carried it. Take it off where it hovers now.
    - t: -5
      note: Right size. Play the trip from there and see where you end.
  - kind: number
    ask: How many meters did the propellers work for?
    right: 21
    reply: '15 + 6 = 21: every meter counts.'
    slips:
    - t: 9
      note: That’s the gap between take-off and now. The propellers pay for both legs.
    - t: 6
      note: The first leg costs power as well.
  prompt: A delivery drone hovers at −4 m on a long street. Before that it flew 15 m left, then 6 m right.
  reference_answer: 'Undo the trip: −4 − 6 + 15 = 5 m. The propellers worked for 21 m.'
  difficulty: 2
  case_of: where-it-took-off
- key: where-it-took-off-3
  concept: position-and-displacement
  kind: check
  dimension: application
  format: steps
  solved:
  - You know the end. Undo the legs one by one.
  - Undoing a flight to the right goes left.
  - For the propellers, add both legs.
  parts:
  - kind: number
    ask: At which position did it take off, in m?
    right: -5
    reply: 9 − (18 − 4) = −5.
    slips:
    - t: 23
      note: 'That plays the trip once more. Go backward: undo each leg.'
    - t: 14
      note: That’s how far the trip carried it. Take it off where it hovers now.
    - t: 5
      note: Right size. Play the trip from there and see where you end.
  - kind: number
    ask: How many meters did the propellers work for?
    right: 22
    reply: '4 + 18 = 22: every meter counts.'
    slips:
    - t: 14
      note: That’s the gap between take-off and now. The propellers pay for both legs.
    - t: 18
      note: The first leg costs power as well.
  prompt: A delivery drone hovers at 9 m on a long street. Before that it flew 4 m left, then 18 m right.
  reference_answer: 'Undo the trip: 9 − 18 + 4 = −5 m. The propellers worked for 22 m.'
  difficulty: 2
  case_of: where-it-took-off
- key: there-loaded-back-empty
  concept: velocity-and-speed
  kind: check
  dimension: application
  format: steps
  solved:
  - 'Time for a leg: meters divided by m/s.'
  - Add the two times.
  - All the meters, divided by all the seconds.
  parts:
  - kind: number
    ask: How long is it in the air, in s?
    right: 8
    reply: 6 s there, 2 s back.
    slips:
    - t: 6
      note: That’s only the way there.
    - t: 3
      note: Work out each leg on its own, then add the times.
  - kind: number
    ask: What’s its average speed over the round trip, in m/s?
    right: 3
    reply: 24 m ÷ 8 s = 3 m/s.
    slips:
    - t: 4
      note: That’s the middle of the two numbers. But it spends more time at the slow one.
    - t: 0
      note: 'That’s the average velocity: it’s back home. Speed counts all the meters.'
  prompt: Loaded, the drone flies 12 m to a garden at 2 m/s. Empty, it returns the same way at 6 m/s.
  reference_answer: '12 ÷ 2 + 12 ÷ 6 = 8 s for 24 m: 3 m/s. The slow leg takes longer, so it counts for more.'
  difficulty: 2
- key: there-loaded-back-empty-2
  concept: velocity-and-speed
  kind: check
  dimension: application
  format: steps
  solved:
  - 'Time for a leg: meters divided by m/s.'
  - Add the two times.
  - All the meters, divided by all the seconds.
  parts:
  - kind: number
    ask: How long is it in the air, in s?
    right: 15
    reply: 10 s there, 5 s back.
    slips:
    - t: 10
      note: That’s only the way there.
    - t: 6.6667
      note: Work out each leg on its own, then add the times.
  - kind: number
    ask: What’s its average speed over the round trip, in m/s?
    right: 4
    reply: 60 m ÷ 15 s = 4 m/s.
    slips:
    - t: 4.5
      note: That’s the middle of the two numbers. But it spends more time at the slow one.
    - t: 0
      note: 'That’s the average velocity: it’s back home. Speed counts all the meters.'
  prompt: Loaded, the drone flies 30 m to a garden at 3 m/s. Empty, it returns the same way at 6 m/s.
  reference_answer: '30 ÷ 3 + 30 ÷ 6 = 15 s for 60 m: 4 m/s. The slow leg takes longer, so it counts for more.'
  difficulty: 2
  case_of: there-loaded-back-empty
- key: there-loaded-back-empty-3
  concept: velocity-and-speed
  kind: check
  dimension: application
  format: steps
  solved:
  - 'Time for a leg: meters divided by m/s.'
  - Add the two times.
  - All the meters, divided by all the seconds.
  parts:
  - kind: number
    ask: How long is it in the air, in s?
    right: 8
    reply: 6 s there, 2 s back.
    slips:
    - t: 6
      note: That’s only the way there.
    - t: 3
      note: Work out each leg on its own, then add the times.
  - kind: number
    ask: What’s its average speed over the round trip, in m/s?
    right: 6
    reply: 48 m ÷ 8 s = 6 m/s.
    slips:
    - t: 8
      note: That’s the middle of the two numbers. But it spends more time at the slow one.
    - t: 0
      note: 'That’s the average velocity: it’s back home. Speed counts all the meters.'
  prompt: Loaded, the drone flies 24 m to a garden at 4 m/s. Empty, it returns the same way at 12 m/s.
  reference_answer: '24 ÷ 4 + 24 ÷ 12 = 8 s for 48 m: 6 m/s. The slow leg takes longer, so it counts for more.'
  difficulty: 2
  case_of: there-loaded-back-empty
- key: red-and-white
  concept: acceleration
  kind: check
  dimension: application
  format: steps
  solved:
  - The red one gains the same amount each second.
  - Its average up to then is half of its last velocity.
  - Compare the meters, not the velocities.
  parts:
  - kind: number
    ask: After how many seconds are they equally fast?
    right: 3
    reply: 6 ÷ 2 = 3.
    slips:
    - t: 12
      note: 'Divide: how many times does the gain fit into the other one’s velocity?'
    - t: 6
      note: That’s when the red one draws level. Equally fast comes earlier.
  - kind: number
    ask: How far behind is the red one then, in m?
    right: 9
    reply: 18 m against 9 m.
    slips:
    - t: 0
      note: Equally fast isn’t side by side. The white one was faster until now.
    - t: 18
      note: That’s how far the white one got. The red one moved too.
  prompt: A white drone passes at a steady 6 m/s. At that moment a red one starts beside it from rest, with 2 m/s².
  reference_answer: The red one reaches 6 m/s after 3 s. Until then it averaged 3 m/s, so it’s 9 m behind.
  difficulty: 2
- key: red-and-white-2
  concept: acceleration
  kind: check
  dimension: application
  format: steps
  solved:
  - The red one gains the same amount each second.
  - Its average up to then is half of its last velocity.
  - Compare the meters, not the velocities.
  parts:
  - kind: number
    ask: After how many seconds are they equally fast?
    right: 4
    reply: 12 ÷ 3 = 4.
    slips:
    - t: 36
      note: 'Divide: how many times does the gain fit into the other one’s velocity?'
    - t: 8
      note: That’s when the red one draws level. Equally fast comes earlier.
  - kind: number
    ask: How far behind is the red one then, in m?
    right: 24
    reply: 48 m against 24 m.
    slips:
    - t: 0
      note: Equally fast isn’t side by side. The white one was faster until now.
    - t: 48
      note: That’s how far the white one got. The red one moved too.
  prompt: A white drone passes at a steady 12 m/s. At that moment a red one starts beside it from rest, with 3 m/s².
  reference_answer: The red one reaches 12 m/s after 4 s. Until then it averaged 6 m/s, so it’s 24 m behind.
  difficulty: 2
  case_of: red-and-white
- key: red-and-white-3
  concept: acceleration
  kind: check
  dimension: application
  format: steps
  solved:
  - The red one gains the same amount each second.
  - Its average up to then is half of its last velocity.
  - Compare the meters, not the velocities.
  parts:
  - kind: number
    ask: After how many seconds are they equally fast?
    right: 2
    reply: 8 ÷ 4 = 2.
    slips:
    - t: 32
      note: 'Divide: how many times does the gain fit into the other one’s velocity?'
    - t: 4
      note: That’s when the red one draws level. Equally fast comes earlier.
  - kind: number
    ask: How far behind is the red one then, in m?
    right: 8
    reply: 16 m against 8 m.
    slips:
    - t: 0
      note: Equally fast isn’t side by side. The white one was faster until now.
    - t: 16
      note: That’s how far the white one got. The red one moved too.
  prompt: A white drone passes at a steady 8 m/s. At that moment a red one starts beside it from rest, with 4 m/s².
  reference_answer: The red one reaches 8 m/s after 2 s. Until then it averaged 4 m/s, so it’s 8 m behind.
  difficulty: 2
  case_of: red-and-white
- key: the-long-gust
  concept: speeding-up-or-slowing-down
  kind: check
  dimension: application
  format: steps
  solved:
  - Do the two signs agree at the start?
  - Between right and left there’s always a 0.
  - Count the whole change, through zero and beyond.
  parts:
  - kind: order
    ask: What happens, in which order?
    right:
    - It flies right, slower and slower
    - It hangs still for an instant
    - It flies left, faster and faster
    reply: First against the gust, then with it.
    slips:
    - t: It flies left, faster and faster
      before: It hangs still for an instant
      note: To turn around, its velocity has to pass through 0.
    - t: It hangs still for an instant
      before: It flies right, slower and slower
      note: It has speed to lose first.
    - t: It flies left, faster and faster
      before: It flies right, slower and slower
      note: It can’t fly back before it has stopped.
  - kind: number
    ask: After how many seconds does it fly left at 6 m/s?
    right: 6
    reply: The velocity has to change by 12 m/s, 2 each second.
    slips:
    - t: 3
      note: By then it has only stopped. It needs as long again.
  prompt: The drone flies at 6 m/s when a long gust gives it −2 m/s². Plus is right.
  reference_answer: It stops after 3 s, and 3 s later it has −6 m/s.
  difficulty: 2
- key: the-long-gust-2
  concept: speeding-up-or-slowing-down
  kind: check
  dimension: application
  format: steps
  solved:
  - Do the two signs agree at the start?
  - Between right and left there’s always a 0.
  - Count the whole change, through zero and beyond.
  parts:
  - kind: order
    ask: What happens, in which order?
    right:
    - It flies left, slower and slower
    - It hangs still for an instant
    - It flies right, faster and faster
    reply: First against the gust, then with it.
    slips:
    - t: It flies right, faster and faster
      before: It hangs still for an instant
      note: To turn around, its velocity has to pass through 0.
    - t: It hangs still for an instant
      before: It flies left, slower and slower
      note: It has speed to lose first.
    - t: It flies right, faster and faster
      before: It flies left, slower and slower
      note: It can’t fly back before it has stopped.
  - kind: number
    ask: After how many seconds does it fly right at 9 m/s?
    right: 6
    reply: The velocity has to change by 18 m/s, 3 each second.
    slips:
    - t: 3
      note: By then it has only stopped. It needs as long again.
    - t: 9
      note: Look at how much the gust changes each second.
  prompt: The drone flies at −9 m/s when a long gust gives it 3 m/s². Plus is right.
  reference_answer: It stops after 3 s, and 3 s later it has 9 m/s.
  difficulty: 2
  case_of: the-long-gust
- key: the-long-gust-3
  concept: speeding-up-or-slowing-down
  kind: check
  dimension: application
  format: steps
  solved:
  - Do the two signs agree at the start?
  - Between right and left there’s always a 0.
  - Count the whole change, through zero and beyond.
  parts:
  - kind: order
    ask: What happens, in which order?
    right:
    - It flies right, slower and slower
    - It hangs still for an instant
    - It flies left, faster and faster
    reply: First against the gust, then with it.
    slips:
    - t: It flies left, faster and faster
      before: It hangs still for an instant
      note: To turn around, its velocity has to pass through 0.
    - t: It hangs still for an instant
      before: It flies right, slower and slower
      note: It has speed to lose first.
    - t: It flies left, faster and faster
      before: It flies right, slower and slower
      note: It can’t fly back before it has stopped.
  - kind: number
    ask: After how many seconds does it fly left at 10 m/s?
    right: 4
    reply: The velocity has to change by 20 m/s, 5 each second.
    slips:
    - t: 2
      note: By then it has only stopped. It needs as long again.
    - t: 10
      note: Look at how much the gust changes each second.
  prompt: The drone flies at 10 m/s when a long gust gives it −5 m/s². Plus is right.
  reference_answer: It stops after 2 s, and 2 s later it has −10 m/s.
  difficulty: 2
  case_of: the-long-gust
- key: hand-it-over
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
      - 0
      - 6
      at:
      - 2
      - 8
      t: other
    - at:
      - 2
      - 6
      t: drone
  solved:
  - Read how much each line climbs in one second.
  - How big is the gap, and how fast does it shrink?
  - Put the time into the drone’s line.
  parts:
  - kind: number
    ask: When do the two lines meet, in s?
    right: 3
    reply: The gap is 6 m and shrinks by 2 m each second.
    slips:
    - t: 2
      note: That’s where the drawing stops. Make the lines longer.
    - t: 6
      note: That’s the gap in meters.
  - kind: number
    ask: At which position do they meet, in m?
    right: 9
    reply: 3 × 3 = 9.
    slips:
    - t: 6
      note: That’s where the other one started.
    - t: 3
      note: That’s the drone after one second.
  prompt: The drone chases a cyclist to hand over a parcel. The graph of position shows only the first 2 s, and
    both keep their pace.
  reference_answer: 'The drone closes the gap of 6 m by 2 m each second: 3 s, at 9 m.'
  difficulty: 2
- key: hand-it-over-2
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
      - 0
      - 8
      at:
      - 2
      - 8
      t: other
    - at:
      - 2
      - 4
      t: drone
  solved:
  - Read how much each line climbs in one second.
  - How big is the gap, and how fast does it shrink?
  - Put the time into the drone’s line.
  parts:
  - kind: number
    ask: When do the two lines meet, in s?
    right: 4
    reply: The gap is 8 m and shrinks by 2 m each second.
    slips:
    - t: 2
      note: That’s where the drawing stops. Make the lines longer.
    - t: 8
      note: That’s the gap in meters.
  - kind: number
    ask: At which position do they meet, in m?
    right: 8
    reply: 2 × 4 = 8.
    slips:
    - t: 2
      note: That’s the drone after one second.
  prompt: The drone chases a parked van to hand over a parcel. The graph of position shows only the first 2 s, and
    both keep their pace.
  reference_answer: 'The drone closes the gap of 8 m by 2 m each second: 4 s, at 8 m.'
  difficulty: 2
  case_of: hand-it-over
- key: hand-it-over-3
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
      - 0
      - 3
      at:
      - 1
      - 4
      t: other
    - at:
      - 1
      - 2
      t: drone
  solved:
  - Read how much each line climbs in one second.
  - How big is the gap, and how fast does it shrink?
  - Put the time into the drone’s line.
  parts:
  - kind: number
    ask: When do the two lines meet, in s?
    right: 3
    reply: The gap is 3 m and shrinks by 1 m each second.
    slips:
    - t: 1.5
      note: By then the other one has moved on.
    - t: 1
      note: That’s where the drawing stops. Make the lines longer.
  - kind: number
    ask: At which position do they meet, in m?
    right: 6
    reply: 2 × 3 = 6.
    slips:
    - t: 3
      note: That’s where the other one started.
    - t: 2
      note: That’s the drone after one second.
  prompt: The drone chases a jogger to hand over a parcel. The graph of position shows only the first second, and
    both keep their pace.
  reference_answer: 'The drone closes the gap of 3 m by 1 m each second: 3 s, at 6 m.'
  difficulty: 2
  case_of: hand-it-over
- key: up-hold-down
  concept: area-under-velocity
  kind: check
  dimension: application
  format: steps
  solved:
  - 'Sketch the velocity: up, flat, down.'
  - Each slanted piece is half of a rectangle.
  - What’s left of the way belongs to the flat piece.
  parts:
  - kind: number
    ask: How many meters do starting and stopping cover together?
    right: 8
    reply: Two triangles, each 4 × 2 ÷ 2 = 4 m.
    slips:
    - t: 16
      note: That needs 4 m/s from the first moment to the last.
    - t: 4
      note: That’s one of the two. Stopping covers ground as well.
  - kind: number
    ask: How long is the stretch at full speed, in s?
    right: 3
    reply: 12 m ÷ 4 m/s.
    slips:
    - t: 5
      note: Starting and stopping already cover part of the way.
    - t: 12
      note: Those are the meters left. How long do they take?
  prompt: 'A flight of 20 m: evenly up to 4 m/s in 2 s, a stretch at 4 m/s, then evenly back to 0 in 2 s.'
  reference_answer: Starting and stopping cover 8 m. The other 12 m at 4 m/s take 3 s.
  difficulty: 2
- key: up-hold-down-2
  concept: area-under-velocity
  kind: check
  dimension: application
  format: steps
  solved:
  - 'Sketch the velocity: up, flat, down.'
  - Each slanted piece is half of a rectangle.
  - What’s left of the way belongs to the flat piece.
  parts:
  - kind: number
    ask: How many meters do starting and stopping cover together?
    right: 12
    reply: Two triangles, each 6 × 2 ÷ 2 = 6 m.
    slips:
    - t: 24
      note: That needs 6 m/s from the first moment to the last.
    - t: 6
      note: That’s one of the two. Stopping covers ground as well.
  - kind: number
    ask: How long is the stretch at full speed, in s?
    right: 3
    reply: 18 m ÷ 6 m/s.
    slips:
    - t: 5
      note: Starting and stopping already cover part of the way.
    - t: 18
      note: Those are the meters left. How long do they take?
  prompt: 'A flight of 30 m: evenly up to 6 m/s in 2 s, a stretch at 6 m/s, then evenly back to 0 in 2 s.'
  reference_answer: Starting and stopping cover 12 m. The other 18 m at 6 m/s take 3 s.
  difficulty: 2
  case_of: up-hold-down
- key: up-hold-down-3
  concept: area-under-velocity
  kind: check
  dimension: application
  format: steps
  solved:
  - 'Sketch the velocity: up, flat, down.'
  - Each slanted piece is half of a rectangle.
  - What’s left of the way belongs to the flat piece.
  parts:
  - kind: number
    ask: How many meters do starting and stopping cover together?
    right: 6
    reply: Two triangles, each 2 × 3 ÷ 2 = 3 m.
    slips:
    - t: 12
      note: That needs 2 m/s from the first moment to the last.
    - t: 3
      note: That’s one of the two. Stopping covers ground as well.
  - kind: number
    ask: How long is the stretch at full speed, in s?
    right: 5
    reply: 10 m ÷ 2 m/s.
    slips:
    - t: 8
      note: Starting and stopping already cover part of the way.
    - t: 10
      note: Those are the meters left. How long do they take?
  prompt: 'A flight of 16 m: evenly up to 2 m/s in 3 s, a stretch at 2 m/s, then evenly back to 0 in 3 s.'
  reference_answer: Starting and stopping cover 6 m. The other 10 m at 2 m/s take 5 s.
  difficulty: 2
  case_of: up-hold-down
- key: clear-the-roof
  concept: motion-components
  kind: check
  dimension: application
  format: steps
  solved:
  - Which share of the speed lifts the drone?
  - Height divided by that share gives the time.
  - The other share works for just as long.
  parts:
  - kind: number
    ask: How many seconds until it’s as high as the roof?
    right: 5
    reply: 10 × 0.6 = 6 m/s upward, and 30 ÷ 6 = 5.
    slips:
    - t: 3
      note: Only part of its speed lifts it.
    - t: 3.75
      note: That’s the share along the street. Which one lifts?
  - kind: number
    ask: How far before the house must it start to climb, in m?
    right: 40
    reply: 10 × 0.8 = 8 m/s along the street, for 5 s.
    slips:
    - t: 30
      note: That would fit at 45°, where both shares are equal.
    - t: 50
      note: That’s the length of the slanted path.
  prompt: The drone climbs at 10 m/s, 37° above the ground. It has to reach a roof 30 m high. cos ≈ 0.8, sin ≈ 0.6.
  reference_answer: It rises 6 m each second, so it takes 5 s. In that time it gets 40 m along the street.
  difficulty: 2
- key: clear-the-roof-2
  concept: motion-components
  kind: check
  dimension: application
  format: steps
  solved:
  - Which share of the speed lifts the drone?
  - Height divided by that share gives the time.
  - The other share works for just as long.
  parts:
  - kind: number
    ask: How many seconds until it’s as high as the roof?
    right: 4
    reply: 10 × 0.8 = 8 m/s upward, and 32 ÷ 8 = 4.
    slips:
    - t: 3.2
      note: Only part of its speed lifts it.
    - t: 5.3333
      note: That’s the share along the street. Which one lifts?
  - kind: number
    ask: How far before the house must it start to climb, in m?
    right: 24
    reply: 10 × 0.6 = 6 m/s along the street, for 4 s.
    slips:
    - t: 32
      note: That would fit at 45°, where both shares are equal.
    - t: 40
      note: That’s the length of the slanted path.
  prompt: The drone climbs at 10 m/s, 53° above the ground. It has to reach a roof 32 m high. cos ≈ 0.6, sin ≈ 0.8.
  reference_answer: It rises 8 m each second, so it takes 4 s. In that time it gets 24 m along the street.
  difficulty: 2
  case_of: clear-the-roof
- key: clear-the-roof-3
  concept: motion-components
  kind: check
  dimension: application
  format: steps
  solved:
  - Which share of the speed lifts the drone?
  - Height divided by that share gives the time.
  - The other share works for just as long.
  parts:
  - kind: number
    ask: How many seconds until it’s as high as the roof?
    right: 3
    reply: 20 × 0.6 = 12 m/s upward, and 36 ÷ 12 = 3.
    slips:
    - t: 1.8
      note: Only part of its speed lifts it.
    - t: 2.25
      note: That’s the share along the street. Which one lifts?
  - kind: number
    ask: How far before the house must it start to climb, in m?
    right: 48
    reply: 20 × 0.8 = 16 m/s along the street, for 3 s.
    slips:
    - t: 36
      note: That would fit at 45°, where both shares are equal.
    - t: 60
      note: That’s the length of the slanted path.
  prompt: The drone climbs at 20 m/s, 37° above the ground. It has to reach a roof 36 m high. cos ≈ 0.8, sin ≈ 0.6.
  reference_answer: It rises 12 m each second, so it takes 3 s. In that time it gets 48 m along the street.
  difficulty: 2
  case_of: clear-the-roof
- key: lean-into-the-wind
  concept: rebuilding-a-move
  kind: check
  dimension: application
  format: steps
  solved:
  - 'Draw it: its own speed is the slanted side.'
  - One short side cancels the wind.
  - Square, subtract, take the root.
  parts:
  - kind: number
    ask: How many m/s are left along the street?
    right: 4
    reply: The root of 5² − 3² is 4.
    slips:
    - t: 2
      note: The two stand at a right angle, so they can’t simply be subtracted.
    - t: 5.83
      note: That makes it faster than its own propellers. Here the longest side is known.
  - kind: number
    ask: How long does the street take, in s?
    right: 15
    reply: 60 ÷ 4 = 15.
    slips:
    - t: 12
      note: Part of its effort goes against the wind.
    - t: 240
      note: Divide the meters by the m/s.
  prompt: The drone makes 5 m/s through the air. Wind blows from the side at 3 m/s, so it has to lean into it to
    fly straight along a street of 60 m.
  reference_answer: 5² − 3² = 16, so 4 m/s are left along the street. 60 m take 15 s.
  difficulty: 2
- key: lean-into-the-wind-2
  concept: rebuilding-a-move
  kind: check
  dimension: application
  format: steps
  solved:
  - 'Draw it: its own speed is the slanted side.'
  - One short side cancels the wind.
  - Square, subtract, take the root.
  parts:
  - kind: number
    ask: How many m/s are left along the street?
    right: 8
    reply: The root of 10² − 6² is 8.
    slips:
    - t: 4
      note: The two stand at a right angle, so they can’t simply be subtracted.
    - t: 11.66
      note: That makes it faster than its own propellers. Here the longest side is known.
  - kind: number
    ask: How long does the street take, in s?
    right: 5
    reply: 40 ÷ 8 = 5.
    slips:
    - t: 4
      note: Part of its effort goes against the wind.
    - t: 320
      note: Divide the meters by the m/s.
  prompt: The drone makes 10 m/s through the air. Wind blows from the side at 6 m/s, so it has to lean into it to
    fly straight along a street of 40 m.
  reference_answer: 10² − 6² = 64, so 8 m/s are left along the street. 40 m take 5 s.
  difficulty: 2
  case_of: lean-into-the-wind
- key: lean-into-the-wind-3
  concept: rebuilding-a-move
  kind: check
  dimension: application
  format: steps
  solved:
  - 'Draw it: its own speed is the slanted side.'
  - One short side cancels the wind.
  - Square, subtract, take the root.
  parts:
  - kind: number
    ask: How many m/s are left along the street?
    right: 12
    reply: The root of 13² − 5² is 12.
    slips:
    - t: 8
      note: The two stand at a right angle, so they can’t simply be subtracted.
    - t: 13.93
      note: That makes it faster than its own propellers. Here the longest side is known.
  - kind: number
    ask: How long does the street take, in s?
    right: 5
    reply: 60 ÷ 12 = 5.
    slips:
    - t: 4.6154
      note: Part of its effort goes against the wind.
    - t: 720
      note: Divide the meters by the m/s.
  prompt: The drone makes 13 m/s through the air. Wind blows from the side at 5 m/s, so it has to lean into it to
    fly straight along a street of 60 m.
  reference_answer: 13² − 5² = 144, so 12 m/s are left along the street. 60 m take 5 s.
  difficulty: 2
  case_of: lean-into-the-wind
- key: percent-to-meters
  concept: unit-checking
  kind: check
  dimension: application
  format: steps
  solved:
  - Which way around do the percent cancel?
  - The speed wants seconds.
  - Seconds times m/s leaves meters.
  parts:
  - kind: number
    ask: How many minutes can it still fly?
    right: 15
    reply: The percent cancel, and minutes remain.
    slips:
    - t: 135
      note: Percent times percent per minute doesn’t leave minutes.
    - t: 45
      note: That’s the charge, not the time.
  - kind: number
    ask: How many meters is that?
    right: 3600
    reply: 15 × 60 = 900 s, times 4 m/s.
    slips:
    - t: 60
      note: m/s times minutes isn’t meters. Get seconds first.
    - t: 900
      note: Those are the seconds. Now use the speed.
  prompt: The battery shows 45%. Flying costs 3% per minute, and the drone makes 4 m/s.
  reference_answer: 45% ÷ 3% per minute = 15 minutes, which is 900 s. At 4 m/s that’s 3600 m.
  difficulty: 2
- key: percent-to-meters-2
  concept: unit-checking
  kind: check
  dimension: application
  format: steps
  solved:
  - Which way around do the percent cancel?
  - The speed wants seconds.
  - Seconds times m/s leaves meters.
  parts:
  - kind: number
    ask: How many minutes can it still fly?
    right: 10
    reply: The percent cancel, and minutes remain.
    slips:
    - t: 40
      note: Percent times percent per minute doesn’t leave minutes.
    - t: 20
      note: That’s the charge, not the time.
  - kind: number
    ask: How many meters is that?
    right: 3000
    reply: 10 × 60 = 600 s, times 5 m/s.
    slips:
    - t: 50
      note: m/s times minutes isn’t meters. Get seconds first.
    - t: 600
      note: Those are the seconds. Now use the speed.
  prompt: The battery shows 20%. Flying costs 2% per minute, and the drone makes 5 m/s.
  reference_answer: 20% ÷ 2% per minute = 10 minutes, which is 600 s. At 5 m/s that’s 3000 m.
  difficulty: 2
  case_of: percent-to-meters
- key: percent-to-meters-3
  concept: unit-checking
  kind: check
  dimension: application
  format: steps
  solved:
  - Which way around do the percent cancel?
  - The speed wants seconds.
  - Seconds times m/s leaves meters.
  parts:
  - kind: number
    ask: How many minutes can it still fly?
    right: 6
    reply: The percent cancel, and minutes remain.
    slips:
    - t: 96
      note: Percent times percent per minute doesn’t leave minutes.
    - t: 24
      note: That’s the charge, not the time.
  - kind: number
    ask: How many meters is that?
    right: 3600
    reply: 6 × 60 = 360 s, times 10 m/s.
    slips:
    - t: 60
      note: m/s times minutes isn’t meters. Get seconds first.
    - t: 360
      note: Those are the seconds. Now use the speed.
  prompt: The battery shows 24%. Flying costs 4% per minute, and the drone makes 10 m/s.
  reference_answer: 24% ÷ 4% per minute = 6 minutes, which is 360 s. At 10 m/s that’s 3600 m.
  difficulty: 2
  case_of: percent-to-meters
- key: three-on-the-whiteboard
  concept: what-units-miss
  kind: check
  dimension: application
  format: steps
  solved:
  - First velocity, last velocity, middle.
  - One formula fails by its units.
  - Put the numbers into the other two.
  parts:
  - kind: number
    ask: 'Work it out without them: how many meters does it gain?'
    right: 15
    reply: On average 5 m/s, for 3 s.
    slips:
    - t: 24
      note: It has its last velocity only at the end.
    - t: 6
      note: It gets faster on the way.
    - t: 8
      note: That’s its last velocity.
  - kind: choice
    ask: Which formula gives that?
    right:
    - v × t + a × t × t ÷ 2
    wrong:
    - t: v × t + a × t × t
      note: That gives 24. It’s in meters, and still too much.
    - t: v × t + a × t
      note: 'Meters plus m/s: you can cross that one out without numbers.'
    reply: 6 + 9 = 15.
  prompt: The drone climbs at 2 m/s and gains 2 m/s every second, for 3 s. Three formulas for the height it gains
    are on the whiteboard.
  reference_answer: From 2 to 8 m/s the average is 5 m/s, so it gains 15 m. Only the formula with the half gives
    that.
  difficulty: 2
- key: three-on-the-whiteboard-2
  concept: what-units-miss
  kind: check
  dimension: application
  format: steps
  solved:
  - First velocity, last velocity, middle.
  - One formula fails by its units.
  - Put the numbers into the other two.
  parts:
  - kind: number
    ask: 'Work it out without them: how many meters does it gain?'
    right: 10
    reply: On average 5 m/s, for 2 s.
    slips:
    - t: 18
      note: It has its last velocity only at the end.
    - t: 2
      note: It gets faster on the way.
    - t: 9
      note: That’s its last velocity.
  - kind: choice
    ask: Which formula gives that?
    right:
    - v × t + a × t × t ÷ 2
    wrong:
    - t: v × t + a × t × t
      note: That gives 18. It’s in meters, and still too much.
    - t: v × t + a × t
      note: 'Meters plus m/s: you can cross that one out without numbers.'
    reply: 2 + 8 = 10.
  prompt: The drone climbs at 1 m/s and gains 4 m/s every second, for 2 s. Three formulas for the height it gains
    are on the whiteboard.
  reference_answer: From 1 to 9 m/s the average is 5 m/s, so it gains 10 m. Only the formula with the half gives
    that.
  difficulty: 2
  case_of: three-on-the-whiteboard
- key: three-on-the-whiteboard-3
  concept: what-units-miss
  kind: check
  dimension: application
  format: steps
  solved:
  - First velocity, last velocity, middle.
  - One formula fails by its units.
  - Put the numbers into the other two.
  parts:
  - kind: number
    ask: 'Work it out without them: how many meters does it gain?'
    right: 28
    reply: On average 7 m/s, for 4 s.
    slips:
    - t: 44
      note: It has its last velocity only at the end.
    - t: 12
      note: It gets faster on the way.
    - t: 11
      note: That’s its last velocity.
  - kind: choice
    ask: Which formula gives that?
    right:
    - v × t + a × t × t ÷ 2
    wrong:
    - t: v × t + a × t × t
      note: That gives 44. It’s in meters, and still too much.
    - t: v × t + a × t
      note: 'Meters plus m/s: you can cross that one out without numbers.'
    reply: 12 + 16 = 28.
  prompt: The drone climbs at 3 m/s and gains 2 m/s every second, for 4 s. Three formulas for the height it gains
    are on the whiteboard.
  reference_answer: From 3 to 11 m/s the average is 7 m/s, so it gains 28 m. Only the formula with the half gives
    that.
  difficulty: 2
  case_of: three-on-the-whiteboard
- key: the-odd-delivery
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  code:
  - order   garden 120 m from the shop
  - flight  dropped 120 m from the depot
  - map     shop 20 m past the depot
  - battery 80% left
  solved:
  - Say it in one sentence.
  - Skip the lines that only repeat the trouble.
  - Put numbers on your claim. Do they fit?
  parts:
  - kind: choice
    ask: What’s your claim?
    right:
    - Order and flight count from different zeros
    wrong:
    - t: The battery is too weak
      note: It had 80% left when it let go.
    - t: The drone measures distances wrongly
      note: It flew exactly the 120 m it was told.
    reply: One starts at the shop, the other at the depot.
  - kind: line
    ask: Which line gives it away?
    right: 2
    miss: Line 1 is the order, and line 3 is a fact that holds on good days too. Line 4 has nothing to do with the
      place.
    reply: 120 m again, but from somewhere else.
    isLog: true
  - kind: number
    ask: How many meters short does it land?
    right: 20
    reply: The garden is 120 + 20 = 140 m from the depot.
    slips:
    - t: 140
      note: That’s where the garden is, seen from the depot.
    - t: 0
      note: It lands short. By the distance between the two zeros.
  prompt: 'Customers on Hill Street write: “The parcel always lands short of our garden.”'
  reference_answer: 'From the depot, the garden is at 140 m. The drone stopped at 120 m: 20 m short.'
  difficulty: 4
- key: the-odd-delivery-2
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  code:
  - out     v = 5 m/s, 60 m, 12 s left
  - home    v = -5 m/s, 60 m, -12 s left
  - rule    to_go = way / v
  - clock   set this morning
  solved:
  - Say it in one sentence.
  - Skip the lines that only repeat the trouble.
  - Put numbers on your claim. Do they fit?
  parts:
  - kind: choice
    ask: What’s your claim?
    right:
    - The rule needs the speed, and uses the velocity
    wrong:
    - t: The clock runs backward
      note: Then the way out would be wrong as well.
    - t: The way home is shorter
      note: Both lines say 60 m.
    reply: A direction sneaks into something that has none.
  - kind: line
    ask: Which line gives it away?
    right: 3
    miss: Lines 1 and 2 show when it happens. The clock in line 4 is fine on the way out.
    reply: v is −5 on the way home, so the sign ends up in the time.
    isLog: true
  - kind: number
    ask: What should the screen say for 90 m on the way home, in s?
    right: 18
    reply: 90 ÷ 5 = 18.
    slips:
    - t: -18
      note: A time to go is never below zero.
    - t: 450
      note: Divide the meters by the speed.
  prompt: The screen in the control room shows “−12 s to go” whenever a drone is on its way home.
  reference_answer: Going home makes v negative, and dividing by it makes the time negative. Use the size of v.
  difficulty: 4
  case_of: the-odd-delivery
- key: the-odd-delivery-3
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  code:
  - new     20 steps a second, flew 60 m
  - old     10 steps a second, flew 30 m
  - both    told to fly for 10 s
  - step    place = place + 0.3
  solved:
  - Say it in one sentence.
  - Skip the lines that only repeat the trouble.
  - Put numbers on your claim. Do they fit?
  parts:
  - kind: choice
    ask: What’s your claim?
    right:
    - It flies a fixed distance in each step
    wrong:
    - t: The old controller is told to stop early
      note: Both were told to fly for 10 s.
    - t: The step length is used twice
      note: Then the old one would get further, not less far.
    reply: Half the steps, half the way.
  - kind: line
    ask: Which line gives it away?
    right: 4
    miss: Lines 1 and 2 show what happens. Line 3 is the same for both.
    reply: 0.3 m each time, however long a step takes.
    isLog: true
  - kind: number
    ask: How far would a controller with 5 steps a second fly in 10 s, in m?
    right: 15
    reply: 50 steps of 0.3 m.
    slips:
    - t: 120
      note: Fewer steps mean fewer meters here.
    - t: 30
      note: That’s for 10 steps a second.
  prompt: After a repair, drones with the old controller deliver only to houses nearby. They stop halfway.
  reference_answer: The way depends on the number of steps. It should add velocity × length of the step instead.
  difficulty: 4
  case_of: the-odd-delivery
- key: parcel-past-zero
  concept: position-and-displacement
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 11
  tolerance: 0
  unit: m
  prompt: A parcel belt runs past a scanner, which is zero. A box goes from −6 m to 5 m. What is its displacement,
    in m?
  reference_answer: 5 − (−6) = 11 m.
  difficulty: 3
- key: three-stops
  concept: position-and-displacement
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 16
  tolerance: 0
  unit: m
  prompt: From its base, the drone visits houses at 4 m, −3 m and 2 m, one after the other. How many meters does
    it fly until the last one?
  reference_answer: '4, then 7, then 5: 16 m. It ends only 2 m from the base.'
  difficulty: 3
- key: late-start
  concept: velocity-and-speed
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 6
  tolerance: 0
  unit: m/s
  prompt: A 90 m delivery has to arrive in 20 s, but the drone starts 5 s late. What average speed does it need,
    in m/s?
  reference_answer: 'Only 15 s are left: 90 ÷ 15 = 6 m/s.'
  difficulty: 3
- key: waiting-at-the-door
  concept: velocity-and-speed
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 4
  tolerance: 0
  unit: m/s
  prompt: The drone flies 40 m in 8 s, waits 7 s at the door, and flies home in 5 s. What is its average speed for
    the whole outing, in m/s?
  reference_answer: '80 m in 20 s, waiting included: 4 m/s.'
  difficulty: 3
- key: soft-landing
  concept: acceleration
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 1.5
  tolerance: 0
  unit: m/s²
  prompt: A drone sinks at 6 m/s and has to touch down at 0 m/s, 4 s later. Up is plus. Which acceleration does
    that take, in m/s²?
  reference_answer: (0 − (−6)) ÷ 4 = 1.5 m/s², upward.
  difficulty: 3
- key: heavy-parcel
  concept: acceleration
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 2
  tolerance: 0
  unit: s
  prompt: Empty, a drone gains 3 m/s each second. With a parcel it gains 2. How many seconds longer does it need
    to reach 12 m/s with the parcel?
  reference_answer: '6 s against 4 s: 2 s longer.'
  difficulty: 3
- key: three-gauges
  concept: speeding-up-or-slowing-down
  kind: end_check
  stage: apply
  dimension: analysis
  format: choice
  options:
  - text: −7 m/s and 1 m/s²
    correct: true
  - text: −7 m/s and −1 m/s²
    note: Both point left, so it’s getting faster.
  - text: 7 m/s and 1 m/s²
    note: Both point right, so it’s getting faster.
  prompt: Three drones report velocity and acceleration. Which one is losing speed?
  reference_answer: Only there do the signs differ.
  difficulty: 3
- key: same-speed-again
  concept: speeding-up-or-slowing-down
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 6
  tolerance: 0
  unit: m/s
  prompt: A drone heads left at 4 m/s. A push to the right changes its velocity by 2 m/s each second. What is its
    velocity after 5 s, in m/s? Right is plus.
  reference_answer: −4 + 10 = 6 m/s. It turned around after 2 s.
  difficulty: 3
- key: gap-on-the-graph
  concept: motion-graphs
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 18
  tolerance: 0
  unit: m
  prompt: On a graph of position, drone A’s line climbs 5 m each second and drone B’s 2 m. They start together.
    How far apart are the lines after 6 s, in m?
  reference_answer: 'The gap grows by 3 m each second: 18 m.'
  difficulty: 3
- key: same-picture
  concept: motion-graphs
  kind: end_check
  stage: apply
  dimension: analysis
  format: sort
  groups:
    On a graph of position:
    - It hovers 4 m from the base
    - Its velocity is 0
    On a graph of velocity:
    - It covers 4 m each second
    - Its acceleration is 0, but it moves
  prompt: A flat line at height 4. Sort what it says.
  reference_answer: On a graph of position, a place. On a graph of velocity, a steady 4 m/s.
  difficulty: 3
- key: out-and-drift
  concept: area-under-velocity
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 14
  tolerance: 0
  unit: m
  prompt: The drone has 5 m/s for 4 s, then the wind pushes it back at 2 m/s for 3 s. How far from its start is
    it, in m?
  reference_answer: '20 m out, 6 m back: 14 m.'
  difficulty: 3
- key: top-speed-needed
  concept: area-under-velocity
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 8
  tolerance: 0
  unit: m/s
  prompt: A lift drone goes evenly from 0 to its top velocity in 6 s, and covers 24 m. What is its top velocity,
    in m/s?
  reference_answer: On average 24 ÷ 6 = 4 m/s, so 8 at the end.
  difficulty: 3
- key: steep-climb
  concept: motion-components
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 0.6
  tolerance: 0
  unit: ''
  prompt: A drone rises 9 m/s while flying 15 m/s along its slanted path. What is the sine of its climbing angle?
  reference_answer: 'Sine is the up share of the whole: 9 ÷ 15 = 0.6.'
  difficulty: 3
- key: flat-descent
  concept: motion-components
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 5
  tolerance: 0
  unit: s
  prompt: A drone glides down at 20 m/s, 30° below level flight. sin 30° = 0.5. It starts 50 m up. After how many
    seconds does it reach the ground?
  reference_answer: 'It sinks 10 m each second: 5 s.'
  difficulty: 3
- key: parcel-from-above
  concept: rebuilding-a-move
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 25
  tolerance: 0
  unit: m/s
  prompt: A parcel moves 7 m/s sideways and 24 m/s down when it hits a net. How fast is it along its path, in m/s?
  reference_answer: 49 + 576 = 625, and the root of 625 is 25.
  difficulty: 3
- key: string-to-the-drone
  concept: rebuilding-a-move
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 20
  tolerance: 0
  unit: m
  prompt: A safety line runs straight from you to a drone that is 12 m high and 16 m away along the ground. How
    long is the line, in m?
  reference_answer: 144 + 256 = 400, and the root of 400 is 20.
  difficulty: 3
- key: parcels-per-hour
  concept: unit-checking
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 30
  tolerance: 0
  unit: deliveries
  prompt: A drone needs 240 s for one delivery. How many deliveries can it make in 2 hours?
  reference_answer: 7200 s ÷ 240 s = 30.
  difficulty: 3
- key: whats-the-unit
  concept: unit-checking
  kind: end_check
  stage: apply
  dimension: analysis
  format: choice
  options:
  - text: A distance
    correct: true
  - text: A time
    note: Seconds cancel completely here.
  - text: A velocity
    note: 'Two m on top, one below: one m is left, and no s.'
  prompt: 'A manual says: reserve = speed × speed ÷ (2 × acceleration). What kind of thing is the reserve?'
  reference_answer: m²/s² ÷ (m/s²) leaves meters.
  difficulty: 3
- key: twice-the-gain
  concept: what-units-miss
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 24
  tolerance: 0
  unit: m
  prompt: A drone speeds up from rest, always with the same acceleration. In 2 s it gets 6 m far. How far is it
    after 4 s, in m?
  reference_answer: 'Twice the time, squared: 4 times as far, 24 m. Units alone would never tell you.'
  difficulty: 3
- key: passes-and-fails
  concept: what-units-miss
  kind: end_check
  stage: apply
  dimension: analysis
  format: choice
  options:
  - text: speed ÷ distance
    correct: true
  - text: distance ÷ speed
    note: m ÷ (m/s) = s. It passes, and it’s right.
  - text: 3 × distance ÷ speed
    note: It passes, although it’s three times too long.
  prompt: Three formulas for a flight time. Two pass the unit check. Which one fails?
  reference_answer: m/s ÷ m leaves 1/s, which isn’t a time.
  difficulty: 3
- key: frames-in-the-air
  concept: claim-and-evidence
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 0.2
  tolerance: 0
  unit: m
  prompt: A flight program moves the drone by v × dt once per frame. v is 8 m/s and it draws 40 frames a second.
    How many meters is one frame?
  reference_answer: 'dt is 1/40 s: 8 ÷ 40 = 0.2 m.'
  difficulty: 3
- key: fair-test
  concept: claim-and-evidence
  kind: end_check
  stage: apply
  dimension: synthesis
  format: choice
  options:
  - text: Parcels are just as late on calm days
    correct: true
  - text: Parcels are late on windy days
    note: That’s what you’d expect if you’re right.
  - text: The drones were washed last week
    note: That has nothing to do with the wind.
  prompt: You claim that parcels are late because of headwind. Which result speaks against you?
  reference_answer: If days without wind are just as late, the wind isn’t the cause.
  difficulty: 3
---

## Parcels by air {#drone}
<!-- locator: Idea 1 -->
<!-- concept: position-and-displacement -->
<!-- short -->

Your physics engine has a new job: it flies a delivery drone.

Eleven new problems, and nobody tells you which idea fits. Take some paper, work it out, then enter your answer. Miss one, and it comes back with a new trip.

<!-- task: where-it-took-off -->

<!-- task: there-loaded-back-empty -->

<!-- task: red-and-white -->

<!-- task: the-long-gust -->

<!-- task: hand-it-over -->

<!-- task: up-hold-down -->

<!-- task: clear-the-roof -->

<!-- task: lean-into-the-wind -->

<!-- task: percent-to-meters -->

<!-- task: three-on-the-whiteboard -->

<!-- task: the-odd-delivery -->

### Unit done
You undid a flight, timed a handover, leaned into the wind and read a log.

Next puzzle: so far you only said **how** things move. What makes them start, stop or turn?

## The unit on one page {#full-unit}
<!-- locator: Full text -->

- **Position** counts from a zero you choose. **Displacement** is new minus old. **Distance** counts every meter.
- **Average velocity** is displacement divided by time, and its sign says which way. **Average speed** is distance divided by time.
- **Acceleration** is the change in velocity divided by time. The same sign as the velocity means speeding up, a different one means slowing down.
- **Graphs.** Read the name of the axis first. Steepness is how fast the thing on the axis changes. The area under a velocity line is the displacement.
- **Slanted moves** split into a sideways part (cosine) and an up part (sine), if the angle is measured from the ground. Square, add and take the root to go back.
- **Units** can prove a formula wrong, never right. A missing 1/2 or a lost sign only shows with an easy case.
- **Games** move things frame by frame: add velocity × length of the frame, once.
- **Claim, evidence, fix, test.** Point to the line that would be there only if you’re right.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Kinematics](https://openstax.org/books/college-physics-2e/pages/2-introduction-to-one-dimensional-kinematics) in College Physics 2e by OpenStax, a free textbook with many more problems.
