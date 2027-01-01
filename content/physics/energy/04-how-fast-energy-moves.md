---
slug: how-fast-energy-moves
title: 'Power: how fast energy moves'
objectives:
- Work out power from energy and time
- Tell power from energy, and kW from kWh
- Say why more power does not mean more energy
concepts:
- power
exercises:
- key: up-the-stairs
  concept: power
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - 'Energy first: mass × 10 × height.'
  - Divide by the seconds.
  - Half the time, twice the watts.
  parts:
  - kind: number
    ask: How much potential energy is that, in J?
    right: 3000
    reply: 50 × 10 × 6 = 3000.
    slips:
    - t: 300
      note: Don’t forget g, the 10.
    - t: 150
      note: 'That’s the energy for each second. First: how much in all?'
  - kind: number
    ask: What’s the power, in W?
    right: 150
    reply: 3000 J ÷ 20 s = 150.
    slips:
    - t: 60000
      note: Power is energy for each second, so divide.
    - t: 3000
      note: That’s the energy in all.
  - kind: number
    ask: And if the same climb takes half the time, in W?
    right: 300
    reply: '3000 J in 10 s: 300.'
    slips:
    - t: 75
      note: Faster means more joules in each second, not fewer.
    - t: 150
      note: The energy stays the same, but the time doesn’t.
  prompt: A skater (50 kg) climbs 6 m of stairs in 20 s. Take g = 10 m/s².
  reference_answer: '50 × 10 × 6 = 3000 J, in 20 s: 150 W. In half the time it’s the same energy at twice the power:
    300 W.'
  difficulty: 2
- key: up-the-stairs-2
  concept: power
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - 'Energy first: mass × 10 × height.'
  - Divide by the seconds.
  - Half the time, twice the watts.
  parts:
  - kind: number
    ask: How much potential energy is that, in J?
    right: 2100
    reply: 70 × 10 × 3 = 2100.
    slips:
    - t: 210
      note: Don’t forget g, the 10.
    - t: 350
      note: 'That’s the energy for each second. First: how much in all?'
  - kind: number
    ask: What’s the power, in W?
    right: 350
    reply: 2100 J ÷ 6 s = 350.
    slips:
    - t: 12600
      note: Power is energy for each second, so divide.
    - t: 2100
      note: That’s the energy in all.
  - kind: number
    ask: And if the same climb takes half the time, in W?
    right: 700
    reply: '2100 J in 3 s: 700.'
    slips:
    - t: 175
      note: Faster means more joules in each second, not fewer.
    - t: 350
      note: The energy stays the same, but the time doesn’t.
  prompt: A runner (70 kg) climbs 3 m of stairs in 6 s. Take g = 10 m/s².
  reference_answer: '70 × 10 × 3 = 2100 J, in 6 s: 350 W. In half the time it’s the same energy at twice the power:
    700 W.'
  difficulty: 2
  case_of: up-the-stairs
- key: up-the-stairs-3
  concept: power
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - 'Energy first: mass × 10 × height.'
  - Divide by the seconds.
  - Half the time, twice the watts.
  parts:
  - kind: number
    ask: How much potential energy is that, in J?
    right: 7200
    reply: 60 × 10 × 12 = 7200.
    slips:
    - t: 720
      note: Don’t forget g, the 10.
    - t: 180
      note: 'That’s the energy for each second. First: how much in all?'
  - kind: number
    ask: What’s the power, in W?
    right: 180
    reply: 7200 J ÷ 40 s = 180.
    slips:
    - t: 288000
      note: Power is energy for each second, so divide.
    - t: 7200
      note: That’s the energy in all.
  - kind: number
    ask: And if the same climb takes half the time, in W?
    right: 360
    reply: '7200 J in 20 s: 360.'
    slips:
    - t: 90
      note: Faster means more joules in each second, not fewer.
    - t: 180
      note: The energy stays the same, but the time doesn’t.
  prompt: A hiker (60 kg) climbs 12 m of stairs in 40 s. Take g = 10 m/s².
  reference_answer: '60 × 10 × 12 = 7200 J, in 40 s: 180 W. In half the time it’s the same energy at twice the power:
    360 W.'
  difficulty: 2
  case_of: up-the-stairs
- key: power-or-energy
  concept: power
  kind: check
  dimension: application
  format: sort
  groups:
    Power:
    - The 10 W on a lamp
    - How fast a charger fills a battery
    Energy:
    - What a bar of chocolate gives you
    - The kWh on an electricity bill
  replies:
  - piece: How fast a charger fills a battery
    note: '“How fast” is the sign: energy for each second.'
  - piece: The kWh on an electricity bill
    note: 'kW times hours: how much in all.'
  prompt: Is it about power or about energy?
  reference_answer: Power says how fast. Energy says how much in all.
  difficulty: 2
- key: power-or-energy-2
  concept: power
  kind: check
  dimension: application
  format: sort
  groups:
    Power:
    - W
    - kW
    - J/s
    Energy:
    - J
    - kWh
  replies:
  - piece: kWh
    note: A power times a time. That gives energy.
  - piece: J/s
    note: 'Joules for each second: that’s a watt.'
  prompt: Which units belong to power, and which to energy?
  reference_answer: A watt is a joule in each second. A kilowatt hour is 1000 W for an hour.
  difficulty: 2
  case_of: power-or-energy
- key: power-or-energy-3
  concept: power
  kind: check
  dimension: application
  format: sort
  groups:
    It doubles:
    - Your power
    - The joules in each second
    It halves:
    - The time
    It stays:
    - The height
    - The energy stored at the top
  replies:
  - piece: The energy stored at the top
    note: Same mass, same height, same energy.
  prompt: You do the same climb again, twice as fast. What happens?
  reference_answer: The same energy in half the time is twice the power.
  difficulty: 2
  case_of: power-or-energy
- key: how-long-does-it-take
  concept: power
  kind: check
  dimension: application
  format: steps
  solved:
  - How many joules in all?
  - The watts say how many joules come in each second.
  - Time = energy ÷ power.
  parts:
  - kind: number
    ask: How much energy does the lift take, in J?
    right: 20000
    reply: 2000 N × 10 m = 20000.
    slips:
    - t: 2000
      note: Don’t forget g, the 10.
    - t: 5000
      note: The motor’s power isn’t a force. What does the load weigh?
  - kind: number
    ask: How many seconds does it take?
    right: 40
    reply: 20000 J ÷ 500 J in each second = 40.
    slips:
    - t: 10000000
      note: Each second gives some of the joules. How many seconds fill it up?
    - t: 0.025
      note: 'Turn it around: energy ÷ power.'
  prompt: A crane gives 500 W. It lifts a beam of 200 kg by 10 m, at a steady speed. Take g = 10 m/s², no losses.
  reference_answer: 200 × 10 × 10 = 20000 J. With 500 J in each second, that takes 40 s.
  difficulty: 2
- key: how-long-does-it-take-2
  concept: power
  kind: check
  dimension: application
  format: steps
  solved:
  - How many joules in all?
  - The watts say how many joules come in each second.
  - Time = energy ÷ power.
  parts:
  - kind: number
    ask: How much energy does the lift take, in J?
    right: 2000
    reply: 250 N × 8 m = 2000.
    slips:
    - t: 200
      note: Don’t forget g, the 10.
    - t: 800
      note: The motor’s power isn’t a force. What does the load weigh?
  - kind: number
    ask: How many seconds does it take?
    right: 20
    reply: 2000 J ÷ 100 J in each second = 20.
    slips:
    - t: 200000
      note: Each second gives some of the joules. How many seconds fill it up?
    - t: 0.05
      note: 'Turn it around: energy ÷ power.'
  prompt: A small winch gives 100 W. It lifts a bag of 25 kg by 8 m, at a steady speed. Take g = 10 m/s², no losses.
  reference_answer: 25 × 10 × 8 = 2000 J. With 100 J in each second, that takes 20 s.
  difficulty: 2
  case_of: how-long-does-it-take
- key: how-long-does-it-take-3
  concept: power
  kind: check
  dimension: application
  format: steps
  solved:
  - How many joules in all?
  - The watts say how many joules come in each second.
  - Time = energy ÷ power.
  parts:
  - kind: number
    ask: How much energy does the lift take, in J?
    right: 90000
    reply: 6000 N × 15 m = 90000.
    slips:
    - t: 9000
      note: Don’t forget g, the 10.
    - t: 30000
      note: The motor’s power isn’t a force. What does the load weigh?
  - kind: number
    ask: How many seconds does it take?
    right: 45
    reply: 90000 J ÷ 2000 J in each second = 45.
    slips:
    - t: 180000000
      note: Each second gives some of the joules. How many seconds fill it up?
    - t: 0.0222
      note: 'Turn it around: energy ÷ power.'
  prompt: A lift motor gives 2000 W. It lifts a cabin of 600 kg by 15 m, at a steady speed. Take g = 10 m/s², no
    losses.
  reference_answer: 600 × 10 × 15 = 90000 J. With 2000 J in each second, that takes 45 s.
  difficulty: 2
  case_of: how-long-does-it-take
- key: against-the-drag
  concept: power
  kind: check
  dimension: application
  format: steps
  solved:
  - How many meters does it go in one second?
  - Force × those meters gives the joules in each second.
  - For the second one, take the new drag and the new speed.
  parts:
  - kind: number
    ask: How much work does the drive do in each second, in J?
    right: 8000
    reply: 400 N × 20 m = 8000. So the power is 8000 W.
    slips:
    - t: 20
      note: Work is force × distance. How many meters is it in one second?
    - t: 400
      note: That’s the force. It acts along some meters in each second.
  - kind: number
    ask: At 40 m/s the drag is 4 times as big. What’s the power now, in W?
    right: 64000
    reply: 1600 N × 40 m in each second = 64000. That’s 8 times as much.
    slips:
    - t: 32000
      note: That’s the bigger drag. It also goes more meters in each second.
    - t: 16000
      note: That’s the faster way. The drag is bigger, too.
  prompt: A car moves at a steady 20 m/s. The air holds back with 400 N, and the drive pushes just as hard.
  reference_answer: 'In each second it goes 20 m against 400 N: 8000 J, so 8000 W. At 40 m/s there’s 4 times the
    drag and twice the way in each second: 64000 W.'
  difficulty: 2
- key: against-the-drag-2
  concept: power
  kind: check
  dimension: application
  format: steps
  solved:
  - How many meters does it go in one second?
  - Force × those meters gives the joules in each second.
  - For the second one, take the new drag and the new speed.
  parts:
  - kind: number
    ask: How much work does the drive do in each second, in J?
    right: 120
    reply: 20 N × 6 m = 120. So the power is 120 W.
    slips:
    - t: 3.3333
      note: Work is force × distance. How many meters is it in one second?
    - t: 20
      note: That’s the force. It acts along some meters in each second.
  - kind: number
    ask: At 12 m/s the drag is 4 times as big. What’s the power now, in W?
    right: 960
    reply: 80 N × 12 m in each second = 960. That’s 8 times as much.
    slips:
    - t: 480
      note: That’s the bigger drag. It also goes more meters in each second.
    - t: 240
      note: That’s the faster way. The drag is bigger, too.
  prompt: A cyclist moves at a steady 6 m/s. The air holds back with 20 N, and the drive pushes just as hard.
  reference_answer: 'In each second it goes 6 m against 20 N: 120 J, so 120 W. At 12 m/s there’s 4 times the drag
    and twice the way in each second: 960 W.'
  difficulty: 2
  case_of: against-the-drag
- key: against-the-drag-3
  concept: power
  kind: check
  dimension: application
  format: steps
  solved:
  - How many meters does it go in one second?
  - Force × those meters gives the joules in each second.
  - For the second one, take the new drag and the new speed.
  parts:
  - kind: number
    ask: How much work does the drive do in each second, in J?
    right: 600
    reply: 150 N × 4 m = 600. So the power is 600 W.
    slips:
    - t: 37.5
      note: Work is force × distance. How many meters is it in one second?
    - t: 150
      note: That’s the force. It acts along some meters in each second.
  - kind: number
    ask: At 8 m/s the drag is 4 times as big. What’s the power now, in W?
    right: 4800
    reply: 600 N × 8 m in each second = 4800. That’s 8 times as much.
    slips:
    - t: 2400
      note: That’s the bigger drag. It also goes more meters in each second.
    - t: 1200
      note: That’s the faster way. The drag is bigger, too.
  prompt: A motorboat moves at a steady 4 m/s. The water holds back with 150 N, and the drive pushes just as hard.
  reference_answer: 'In each second it goes 4 m against 150 N: 600 J, so 600 W. At 8 m/s there’s 4 times the drag
    and twice the way in each second: 4800 W.'
  difficulty: 2
  case_of: against-the-drag
- key: true-for-power
  concept: power
  kind: check
  dimension: application
  format: steps
  solved: &id001
  - Say in your own words what is claimed.
  - Look for a case where it goes wrong.
  - One such case is enough for “not always”.
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Not always
    wrong:
    - t: Yes, always
      note: Look for one case that breaks it.
    reply: It depends on the time, too.
    inOrder: &id002
    - Yes, always
    - Not always
  - kind: choice
    ask: Which pair breaks it?
    right:
    - 2000 W for 1 minute, 10 W for 10 hours
    wrong:
    - t: 2000 W for 1 hour, 10 W for 1 hour
      note: Equal times. Here the claim fits.
    - t: 2000 W for 10 hours, 10 W for 1 minute
      note: More power, and for longer. The claim fits even better.
    reply: '120,000 J against 360,000 J: the weak one uses more.'
  prompt: '**Claim:** a machine with more power uses more energy.'
  reference_answer: Energy = power × time. A strong machine that runs for a short time can use less.
  difficulty: 2
- key: true-for-power-2
  concept: power
  kind: check
  dimension: application
  format: steps
  solved: *id001
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Yes, always
    wrong:
    - t: Not always
      note: Try to break it. You can’t.
    reply: As long as nothing gets lost.
    inOrder: *id002
  - kind: choice
    ask: What makes it true?
    right:
    - The job needs the same energy
    wrong:
    - t: A strong motor makes the load lighter
      note: The load weighs the same.
    - t: A strong motor needs only half of the energy
      note: The job costs the same joules, whoever does it.
    reply: The same joules, twice as many in each second.
  prompt: '**Claim:** with twice the power, the same job takes half the time.'
  reference_answer: Time = energy ÷ power. Twice the power, half the time.
  difficulty: 2
  case_of: true-for-power
- key: true-for-power-3
  concept: power
  kind: check
  dimension: application
  format: steps
  solved: *id001
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Not always
    wrong:
    - t: Yes, always
      note: Look for one case that breaks it.
    reply: Time isn’t in mass × g × height.
    inOrder: *id002
  - kind: choice
    ask: Which pair breaks it?
    right:
    - 60 kg, 5 m up, in 5 s and in 50 s
    wrong:
    - t: 60 kg goes 5 m up, and 90 kg goes 5 m up
      note: That’s another mass. The claim is about being faster.
    - t: 60 kg goes 5 m up, and 60 kg goes 9 m up
      note: That’s another height. The claim is about being faster.
    reply: 3000 J both times.
  prompt: '**Claim:** if you climb the stairs faster, you store more energy at the top.'
  reference_answer: Faster means more power. The energy at the top stays the same.
  difficulty: 2
  case_of: true-for-power
- key: power-code
  concept: power
  kind: check
  dimension: application
  format: steps
  code:
  - 'energy = 600   # J'
  - seconds = 20
  - power = energy * seconds
  - 'print(power)   # 12000'
  solved: &id003
  - Work the right answer out by hand first.
  - Say what each name holds, and in which unit.
  - Follow the numbers line by line until they part.
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 3
    miss: A watt is a joule in each second. Which line doesn’t fit that?
    reply: Line 3 multiplies, so a slow winch would look strong.
  - kind: fix
    ask: Fix it.
    text: power = energy {{/}} seconds
    tiles:
    - t: '-'
      note: 'Joules minus seconds makes no sense: 580.'
    - t: +
      note: 'Joules plus seconds makes no sense: 620.'
    reply: 600 ÷ 20 = 30 W.
    typed:
    - power = 600 / 20
    slips: []
  - kind: choice
    ask: How can you catch this without a unit check?
    right:
    - Twice the time has to give half the power
    wrong:
    - t: Twice the time has to give twice the power
      note: That’s just what the broken line does.
    - t: The power must never be above 1000 W
      note: Many machines have more.
    reply: Try another number and ask if the answer moves the right way.
  prompt: A winch gives a load 600 J in 20 s. That should be 30 W.
  reference_answer: Power = energy ÷ time. The slower one has less power.
  difficulty: 2
- key: power-code-2
  concept: power
  kind: check
  dimension: application
  format: steps
  code:
  - 'power = 2000   # W'
  - hours = 0.5
  - 'energy = power * hours   # J'
  - 'print(energy)   # 1000.0'
  solved: *id003
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 3
    miss: A watt is a joule in each what? Which line uses another time?
    reply: Line 3 gives watt hours and calls them joules.
  - kind: fix
    ask: Fix it.
    text: 'energy = power * {{(hours * 3600)}}   # J'
    tiles:
    - t: (hours * 60)
      note: That’s in minutes. A watt is a joule in each second.
    - t: (hours / 3600)
      note: An hour has many seconds, so multiply.
    reply: '2000 J in each of 1800 seconds: 3,600,000 J.'
    typed:
    - energy = power * 3600 * hours
    - energy = 2000 * 0.5 * 3600
    slips: []
  - kind: choice
    ask: What was the 1000 in the first version?
    right:
    - 1000 watt hours, so 1 kWh
    wrong:
    - t: 1000 W, the average power
      note: The power is 2000 W all the time.
    - t: 1000 J, the heat that got lost
      note: Nothing gets lost here. All of it is heat.
    reply: Right number, other unit. 1 kWh is 3,600,000 J.
  prompt: A heater of 2000 W runs for half an hour. The game should show 3,600,000 J.
  reference_answer: 'Joules need seconds: 2000 × 1800 = 3,600,000.'
  difficulty: 2
  case_of: power-code
- key: power-code-3
  concept: power
  kind: check
  dimension: application
  format: steps
  code:
  - 'energy = 400 * 10 * 1   # J'
  - 'power = 20              # W'
  - seconds = energy / power
  - 'print(seconds)   # 200.0'
  solved: *id003
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 0
    miss: Work it out by hand and compare. Sometimes the code is right.
    reply: Nothing’s wrong here.
  - kind: choice
    ask: How do you know it’s fine?
    right:
    - A weak motor only needs more time
    wrong:
    - t: The code ran without an error
      note: Broken code often runs without one too.
    - t: 400 kg are light enough for any motor
      note: The weight is 4000 N. With the right gears, 20 W can do it slowly.
    reply: 4000 J at 20 J in each second.
  prompt: 'A tiny motor of 20 W lifts a stone of 400 kg by 1 m. A tester says: “20 W is far too weak for that!”'
  reference_answer: Little power doesn’t mean too little energy. It takes 200 s, a bit more than 3 minutes.
  difficulty: 2
  case_of: power-code
- key: rate-recall-1
  concept: power
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  text: Power is {{energy}} divided by {{time}}. One watt is one {{joule}} in each second.
  decoys:
  - force
  - distance
  - newton
  prompt: What is power?
  reference_answer: Power = energy ÷ time. 1 W = 1 J in each second.
  difficulty: 1
- key: rate-recall-2
  concept: power
  kind: end_check
  stage: recall
  dimension: recall
  format: numeric
  answer: 300
  tolerance: 0
  unit: W
  prompt: A machine does 900 J of work in 3 s. What is its power, in W?
  reference_answer: 900 ÷ 3 = 300 W.
  difficulty: 1
- key: rate-recall-3
  concept: power
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  text: A kW counts {{power}}, so how fast it goes. A kWh counts {{energy}}, so how much in all.
  decoys:
  - force
  - time
  prompt: kW and kWh look alike. What do they count?
  reference_answer: kW is power. kWh is power times time, so energy.
  difficulty: 1
- key: rate-apply-1
  concept: power
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 180
  tolerance: 0
  unit: kJ
  prompt: A 1500 W kettle runs for 2 minutes. How much energy does it take, in kJ?
  reference_answer: '1500 J in each of 120 seconds: 180,000 J, and that’s 180 kJ.'
  difficulty: 2
- key: rate-apply-2
  concept: power
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 1.5
  tolerance: 0
  unit: m
  prompt: A lift motor gives a cabin of 400 kg a power of 6000 W. How many meters does the cabin rise in each second,
    at a steady speed? Take g = 10 m/s², no losses.
  reference_answer: It weighs 4000 N. 6000 J in each second ÷ 4000 N = 1.5 m in each second.
  difficulty: 3
- key: rate-distinguish-1
  concept: power
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  groups:
    Machine A:
    - It gives more energy in all
    - It could lift a box higher
    Machine B:
    - It has more power
    - It gives more joules in each second
  replies:
  - piece: It could lift a box higher
    note: A gives 6000 J in all, B only 3000 J.
  prompt: Machine A gives 100 W for 60 s. Machine B gives 600 W for 5 s. Which one is it?
  reference_answer: 'A: 100 × 60 = 6000 J. B: 600 × 5 = 3000 J, but faster.'
  difficulty: 3
- key: rate-transfer-1
  concept: power
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  options:
  - text: The 20 MB in each second
    correct: true
  - text: The 4000 MB of the whole film
    note: That’s the amount in all. It plays the part of the energy.
  - text: The 200 seconds that it takes
    note: 'That’s the time: 4000 ÷ 20.'
  prompt: You download a film. Its size is 4000 MB, and your line gives 20 MB in each second. What plays the part
    of power here?
  reference_answer: Power is how much comes in each second. That’s the speed of the line.
  difficulty: 3
- key: rate-connect-1
  concept: power
  kind: end_check
  stage: connect
  dimension: synthesis
  format: fix
  code: true
  lines:
  - energy, minutes = 36000, 5
  - power = energy / minutes
  - print(power)
  wrong: 1
  fix: power = energy / (minutes * 60)
  decoys:
  - power = energy * minutes
  - power = energy / minutes * 60
  replies:
  - piece: power = energy / minutes * 60
    note: That divides by 5 and then multiplies by 60. The 60 belongs in the brackets.
  prompt: A pump does 36,000 J of work in 5 minutes. The game should show 120 W. Fix the wrong line.
  reference_answer: '5 minutes are 300 s: 36,000 ÷ 300 = 120 W.'
  difficulty: 3
---

## The same work, sooner {#rate}
<!-- locator: Idea 1 -->
<!-- concept: power -->
<!-- short -->

One skater runs up the steps, another one strolls. What does the runner have more of? Two crates will tell.

<!-- figure: 1 -->

### Hurry up
How much energy comes in each second?

<!-- figure: 2 -->

### Ada and Bo
Back to the two crates on the stairs.

<!-- figure: 3 -->

<!-- task: up-the-stairs -->

<!-- task: power-or-energy -->

<!-- task: how-long-does-it-take -->

## How fast, or how much? {#fast}
<!-- locator: Idea 2 -->
<!-- concept: power -->
<!-- short -->

### The heater’s bill
1 kW is 1000 W.

<!-- figure: 4 -->

<!-- task: against-the-drag -->

<!-- task: true-for-power -->

### A runner’s first steps

<!-- figure: 5 -->

## Find it, fix it, say why {#together}
<!-- locator: Idea 3 -->
<!-- concept: power -->
<!-- short -->

<!-- task: power-code -->

### Tell a friend
Power says how fast energy moves: joules in each second, called watts. More power does the same job sooner. It doesn’t mean more energy.

Next puzzle: you have height, motion and work now. Can you tell how fast a skater is at the bottom of a hill, without knowing the shape of the hill?

## How fast energy moves {#full-rate}
<!-- locator: Full text -->

Carry a 20 kg crate up 6 m of stairs, and it gains 1200 J. It gains them whether you run or stroll. What changes is how fast the energy flows. That’s **power**:

**power = energy ÷ time**

One joule in each second is one **watt**, W for short. 1200 J in 10 s are 120 W. In 30 s they’re 40 W.

Turn the rule around as you need it: energy = power × time, and time = energy ÷ power. A weak motor can lift a heavy stone. With the right gears it only takes longer.

## Kilowatts and kilowatt hours {#full-hours}
<!-- locator: Full text -->

A kilowatt (kW) is 1000 W. A kilowatt **hour** (kWh) is what 1000 W give in one hour: 1000 × 3600 = 3,600,000 J. So kW is a power, and kWh is an energy.

That’s why more power doesn’t have to mean more energy. A kettle of 2000 W that runs for 1 minute takes 120,000 J. A lamp of 10 W that burns for 10 hours takes 360,000 J.

## Power on the road {#full-road}
<!-- locator: Full text -->

At a steady speed, a motor works against drag. In each second it does force × the meters of that second, so **power = force × speed**. A car at 20 m/s against 400 N of drag needs 8000 W.

At twice the speed, drag is 4 times as big, and the car goes twice as far in each second. So it takes 8 times the power. That’s why very fast cars need such big engines.

## Where it stops working {#full-limits}
<!-- locator: Full text -->

Energy ÷ time gives the average power. It can hide a lot: a runner gives little in the first second and much more in the next. For the power at one moment, look at a very short time.

Real machines also lose a part as heat. A motor that takes 500 W from the wall lifts with less than 500 W.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Power](https://openstax.org/books/college-physics-2e/pages/7-7-power) in College Physics 2e by OpenStax, a free textbook.
