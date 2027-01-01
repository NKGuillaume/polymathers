---
slug: on-the-trampoline
title: 'Checkpoint: a trampoline'
objectives:
- Solve new problems with every idea of the unit
- Pick the right idea when nobody tells you which one it is
- Work the answer out by hand and check it
concepts:
- spring-force
- oscillation
- euler-method
- time-step
- spring-energy
- speed-before-position
- sensitive-dependence
- claim-and-evidence
exercises:
- key: at-the-deepest-point
  concept: spring-force
  kind: check
  dimension: application
  format: steps
  solved:
  - Two forces act on her.
  - Centimeters into meters.
  - What is left over, divided by the mass.
  parts:
  - kind: number
    ask: How hard does the mat push her up, in N?
    right: 1500
    reply: 5000 × 0.3 = 1500.
    slips:
    - t: 150000
      note: The stiffness is for each meter.
    - t: 300
      note: That’s enough to stand still on it. But here the mat is much lower.
  - kind: number
    ask: How big is her acceleration upward at that moment, in m/s²?
    right: 40
    reply: (1500 − 300) ÷ 30 = 40.
    slips:
    - t: 50
      note: The Earth still pulls her down. Take that off first.
    - t: 0
      note: She stands still for an instant, but her velocity is changing.
    - t: 60
      note: The two forces point in opposite directions.
  prompt: Mia (30 kg) lands on the trampoline. At the deepest point, the mat is 30 cm lower than when it’s empty.
    It acts like a spring of 5000 N/m. Take g = 10 m/s².
  reference_answer: 5000 × 0.3 = 1500 N up. The Earth pulls with 300 N. 1500 − 300 = 1200 N, and 1200 ÷ 30 = 40
    m/s² upward.
  difficulty: 2
- key: at-the-deepest-point-2
  concept: spring-force
  kind: check
  dimension: application
  format: steps
  solved:
  - Two forces act on her.
  - Centimeters into meters.
  - What is left over, divided by the mass.
  parts:
  - kind: number
    ask: How hard does the mat push her up, in N?
    right: 1200
    reply: 4000 × 0.3 = 1200.
    slips:
    - t: 120000
      note: The stiffness is for each meter.
    - t: 400
      note: That’s enough to stand still on it. But here the mat is much lower.
  - kind: number
    ask: How big is her acceleration upward at that moment, in m/s²?
    right: 20
    reply: (1200 − 400) ÷ 40 = 20.
    slips:
    - t: 30
      note: The Earth still pulls her down. Take that off first.
    - t: 0
      note: She stands still for an instant, but her velocity is changing.
    - t: 40
      note: The two forces point in opposite directions.
  prompt: Mia (40 kg) lands on the trampoline. At the deepest point, the mat is 30 cm lower than when it’s empty.
    It acts like a spring of 4000 N/m. Take g = 10 m/s².
  reference_answer: 4000 × 0.3 = 1200 N up. The Earth pulls with 400 N. 1200 − 400 = 800 N, and 800 ÷ 40 = 20 m/s²
    upward.
  difficulty: 2
  case_of: at-the-deepest-point
- key: at-the-deepest-point-3
  concept: spring-force
  kind: check
  dimension: application
  format: steps
  solved:
  - Two forces act on her.
  - Centimeters into meters.
  - What is left over, divided by the mass.
  parts:
  - kind: number
    ask: How hard does the mat push her up, in N?
    right: 1200
    reply: 6000 × 0.2 = 1200.
    slips:
    - t: 120000
      note: The stiffness is for each meter.
    - t: 500
      note: That’s enough to stand still on it. But here the mat is much lower.
  - kind: number
    ask: How big is her acceleration upward at that moment, in m/s²?
    right: 14
    reply: (1200 − 500) ÷ 50 = 14.
    slips:
    - t: 24
      note: The Earth still pulls her down. Take that off first.
    - t: 0
      note: She stands still for an instant, but her velocity is changing.
    - t: 34
      note: The two forces point in opposite directions.
  prompt: Mia (50 kg) lands on the trampoline. At the deepest point, the mat is 20 cm lower than when it’s empty.
    It acts like a spring of 6000 N/m. Take g = 10 m/s².
  reference_answer: 6000 × 0.2 = 1200 N up. The Earth pulls with 500 N. 1200 − 500 = 700 N, and 700 ÷ 50 = 14 m/s²
    upward.
  difficulty: 2
  case_of: at-the-deepest-point
- key: trainer-steps-on
  concept: spring-force
  kind: check
  dimension: application
  format: steps
  solved:
  - How many newtons for each centimeter?
  - 'Standing still: the mat carries the whole weight.'
  - The child is still on it.
  parts:
  - kind: number
    ask: How hard does the mat push up on both together, in N?
    right: 1000
    reply: 300 N gave 6 cm. So 20 cm take 1000 N.
    slips:
    - t: 300
      note: That was for the child alone.
    - t: 100
      note: That’s in kilograms. Each one weighs 10 N.
  - kind: number
    ask: What is the mass of the trainer, in kg?
    right: 70
    reply: 100 − 30 = 70.
    slips:
    - t: 100
      note: That’s both of them together.
    - t: 700
      note: That’s the trainer’s weight, in newtons.
  prompt: A child of 30 kg stands still in the middle, and the mat sinks 6 cm. Then the trainer steps on next to
    the child. Now both stand still, and it’s 20 cm in all. Take g = 10 m/s².
  reference_answer: 300 ÷ 6 = 50 N for each centimeter, and 20 × 50 = 1000 N. That’s 100 kg for both, and 70 kg
    for the trainer.
  difficulty: 2
- key: trainer-steps-on-2
  concept: spring-force
  kind: check
  dimension: application
  format: steps
  solved:
  - How many newtons for each centimeter?
  - 'Standing still: the mat carries the whole weight.'
  - The child is still on it.
  parts:
  - kind: number
    ask: How hard does the mat push up on both together, in N?
    right: 800
    reply: 200 N gave 5 cm. So 20 cm take 800 N.
    slips:
    - t: 200
      note: That was for the child alone.
    - t: 80
      note: That’s in kilograms. Each one weighs 10 N.
  - kind: number
    ask: What is the mass of the trainer, in kg?
    right: 60
    reply: 80 − 20 = 60.
    slips:
    - t: 80
      note: That’s both of them together.
    - t: 600
      note: That’s the trainer’s weight, in newtons.
  prompt: A child of 20 kg stands still in the middle, and the mat sinks 5 cm. Then the trainer steps on next to
    the child. Now both stand still, and it’s 20 cm in all. Take g = 10 m/s².
  reference_answer: 200 ÷ 5 = 40 N for each centimeter, and 20 × 40 = 800 N. That’s 80 kg for both, and 60 kg for
    the trainer.
  difficulty: 2
  case_of: trainer-steps-on
- key: trainer-steps-on-3
  concept: spring-force
  kind: check
  dimension: application
  format: steps
  solved:
  - How many newtons for each centimeter?
  - 'Standing still: the mat carries the whole weight.'
  - The child is still on it.
  parts:
  - kind: number
    ask: How hard does the mat push up on both together, in N?
    right: 840
    reply: 240 N gave 4 cm. So 14 cm take 840 N.
    slips:
    - t: 240
      note: That was for the child alone.
    - t: 84
      note: That’s in kilograms. Each one weighs 10 N.
  - kind: number
    ask: What is the mass of the trainer, in kg?
    right: 60
    reply: 84 − 24 = 60.
    slips:
    - t: 84
      note: That’s both of them together.
    - t: 600
      note: That’s the trainer’s weight, in newtons.
  prompt: A child of 24 kg stands still in the middle, and the mat sinks 4 cm. Then the trainer steps on next to
    the child. Now both stand still, and it’s 14 cm in all. Take g = 10 m/s².
  reference_answer: 240 ÷ 4 = 60 N for each centimeter, and 14 × 60 = 840 N. That’s 84 kg for both, and 60 kg for
    the trainer.
  difficulty: 2
  case_of: trainer-steps-on
- key: father-and-son
  concept: oscillation
  kind: check
  dimension: application
  format: steps
  solved:
  - What belongs to a full round?
  - His father has 4 times the mass, on the same mat.
  - 4 times the mass, twice the time.
  parts:
  - kind: number
    ask: How long does Leo need for one full round, in s?
    right: 0.4
    reply: 'Up and down again: 2 × 0.2 = 0.4.'
    slips:
    - t: 0.2
      note: That’s only the way up. A round brings him back to the lowest point.
    - t: 0.8
      note: From the lowest to the highest point is half a round already.
  - kind: number
    ask: And how long does a round take his father, in s?
    right: 0.8
    reply: The time goes with the root of the mass. The root of 4 is 2, so 0.8 s.
    slips:
    - t: 0.4
      note: How far you go doesn’t change the time. But the mass does.
    - t: 1.6
      note: 4 times the mass doesn’t take 4 times as long. Think of the square root.
    - t: 0.2
      note: A heavier body is slower to turn around.
  prompt: Leo (20 kg) bobs up and down without ever leaving the mat. From his lowest to his highest point it takes
    0.2 s. Then his father (80 kg) does the same. Nothing rubs.
  reference_answer: 'Down again takes as long as up: 0.2 × 2 = 0.4 s. 4 times the mass takes twice as long: 0.8
    s.'
  difficulty: 2
- key: father-and-son-2
  concept: oscillation
  kind: check
  dimension: application
  format: steps
  solved:
  - What belongs to a full round?
  - His father has 4 times the mass, on the same mat.
  - 4 times the mass, twice the time.
  parts:
  - kind: number
    ask: How long does Leo need for one full round, in s?
    right: 0.6
    reply: 'Up and down again: 2 × 0.3 = 0.6.'
    slips:
    - t: 0.3
      note: That’s only the way up. A round brings him back to the lowest point.
    - t: 1.2
      note: From the lowest to the highest point is half a round already.
  - kind: number
    ask: And how long does a round take his father, in s?
    right: 1.2
    reply: The time goes with the root of the mass. The root of 4 is 2, so 1.2 s.
    slips:
    - t: 0.6
      note: How far you go doesn’t change the time. But the mass does.
    - t: 2.4
      note: 4 times the mass doesn’t take 4 times as long. Think of the square root.
    - t: 0.3
      note: A heavier body is slower to turn around.
  prompt: Leo (25 kg) bobs up and down without ever leaving the mat. From his lowest to his highest point it takes
    0.3 s. Then his father (100 kg) does the same. Nothing rubs.
  reference_answer: 'Down again takes as long as up: 0.3 × 2 = 0.6 s. 4 times the mass takes twice as long: 1.2
    s.'
  difficulty: 2
  case_of: father-and-son
- key: father-and-son-3
  concept: oscillation
  kind: check
  dimension: application
  format: steps
  solved:
  - What belongs to a full round?
  - His father has 4 times the mass, on the same mat.
  - 4 times the mass, twice the time.
  parts:
  - kind: number
    ask: How long does Leo need for one full round, in s?
    right: 0.5
    reply: 'Up and down again: 2 × 0.25 = 0.5.'
    slips:
    - t: 0.25
      note: That’s only the way up. A round brings him back to the lowest point.
    - t: 1
      note: From the lowest to the highest point is half a round already.
  - kind: number
    ask: And how long does a round take his father, in s?
    right: 1
    reply: The time goes with the root of the mass. The root of 4 is 2, so 1 s.
    slips:
    - t: 0.5
      note: How far you go doesn’t change the time. But the mass does.
    - t: 2
      note: 4 times the mass doesn’t take 4 times as long. Think of the square root.
    - t: 0.25
      note: A heavier body is slower to turn around.
  prompt: Leo (22 kg) bobs up and down without ever leaving the mat. From his lowest to his highest point it takes
    0.25 s. Then his father (88 kg) does the same. Nothing rubs.
  reference_answer: 'Down again takes as long as up: 0.25 × 2 = 0.5 s. 4 times the mass takes twice as long: 1 s.'
  difficulty: 2
  case_of: father-and-son
- key: carried-up
  concept: spring-energy
  kind: check
  dimension: application
  format: steps
  solved:
  - What does a spring hold?
  - At the top, all of it is height.
  - Count the height from the deepest point first.
  parts:
  - kind: number
    ask: How much energy does the mat hold, in J?
    right: 400
    reply: ½ × 5000 × 0.4 × 0.4 = 400.
    slips:
    - t: 800
      note: The push starts at 0 and grows. On average, it’s half.
    - t: 2000
      note: That’s the push at the deepest point, in newtons.
  - kind: number
    ask: How high does he get above the level of the empty mat, in m?
    right: 0.6
    reply: 400 J lift 400 N by 1 m. 0.4 m of that are only the way up to the mat.
    slips:
    - t: 1
      note: That’s from the deepest point. Where is the empty mat?
    - t: 1.4
      note: The deepest point is below the mat, so take it off.
  prompt: At the deepest point, Ben (40 kg) has pushed the mat down by 40 cm. It acts like a spring of 5000 N/m,
    and he only lets it carry him up. Take g = 10 m/s², and leave out the air.
  reference_answer: ½ × 5000 × 0.4 × 0.4 = 400 J. 400 ÷ 400 = 1 m above the deepest point, and 1 − 0.4 = 0.6 m above
    the empty mat.
  difficulty: 2
- key: carried-up-2
  concept: spring-energy
  kind: check
  dimension: application
  format: steps
  solved:
  - What does a spring hold?
  - At the top, all of it is height.
  - Count the height from the deepest point first.
  parts:
  - kind: number
    ask: How much energy does the mat hold, in J?
    right: 500
    reply: ½ × 4000 × 0.5 × 0.5 = 500.
    slips:
    - t: 1000
      note: The push starts at 0 and grows. On average, it’s half.
    - t: 2000
      note: That’s the push at the deepest point, in newtons.
  - kind: number
    ask: How high does he get above the level of the empty mat, in m?
    right: 1.5
    reply: 500 J lift 250 N by 2 m. 0.5 m of that are only the way up to the mat.
    slips:
    - t: 2
      note: That’s from the deepest point. Where is the empty mat?
    - t: 2.5
      note: The deepest point is below the mat, so take it off.
  prompt: At the deepest point, Ben (25 kg) has pushed the mat down by 50 cm. It acts like a spring of 4000 N/m,
    and he only lets it carry him up. Take g = 10 m/s², and leave out the air.
  reference_answer: ½ × 4000 × 0.5 × 0.5 = 500 J. 500 ÷ 250 = 2 m above the deepest point, and 2 − 0.5 = 1.5 m above
    the empty mat.
  difficulty: 2
  case_of: carried-up
- key: carried-up-3
  concept: spring-energy
  kind: check
  dimension: application
  format: steps
  solved:
  - What does a spring hold?
  - At the top, all of it is height.
  - Count the height from the deepest point first.
  parts:
  - kind: number
    ask: How much energy does the mat hold, in J?
    right: 270
    reply: ½ × 6000 × 0.3 × 0.3 = 270.
    slips:
    - t: 540
      note: The push starts at 0 and grows. On average, it’s half.
    - t: 1800
      note: That’s the push at the deepest point, in newtons.
  - kind: number
    ask: How high does he get above the level of the empty mat, in m?
    right: 0.6
    reply: 270 J lift 300 N by 0.9 m. 0.3 m of that are only the way up to the mat.
    slips:
    - t: 0.9
      note: That’s from the deepest point. Where is the empty mat?
    - t: 1.2
      note: The deepest point is below the mat, so take it off.
  prompt: At the deepest point, Ben (30 kg) has pushed the mat down by 30 cm. It acts like a spring of 6000 N/m,
    and he only lets it carry him up. Take g = 10 m/s², and leave out the air.
  reference_answer: ½ × 6000 × 0.3 × 0.3 = 270 J. 270 ÷ 300 = 0.9 m above the deepest point, and 0.9 − 0.3 = 0.6
    m above the empty mat.
  difficulty: 2
  case_of: carried-up
- key: hole-in-the-cushion
  concept: euler-method
  kind: check
  dimension: application
  format: steps
  solved:
  - What gets out depends on what’s in there now.
  - Work out the change anew in each step.
  - Half of it is 500 liters.
  parts:
  - kind: number
    ask: How many liters are left after 2 steps?
    right: 640
    reply: 1000, then 800, then 640.
    slips:
    - t: 600
      note: In the second minute there’s less air in it, so less gets out.
    - t: 800
      note: That’s after one step.
  - kind: number
    ask: After how many steps is less than half of it left?
    right: 4
    reply: 1000, 800, 640, 512, 409.6.
    slips:
    - t: 3
      note: 'Look again: that’s still a little more than half.'
    - t: 2.5
      note: That would be so if the same amount got out each minute.
  prompt: The jump cushion next to the trampoline has a hole. It holds 1000 liters of air, and each minute a fifth
    of what’s left gets out. Follow it in steps of 1 minute.
  reference_answer: 1000, 800, 640, 512, 409.6. So 640 liters after 2 minutes, and less than half after 4.
  difficulty: 2
- key: hole-in-the-cushion-2
  concept: euler-method
  kind: check
  dimension: application
  format: steps
  solved:
  - What gets out depends on what’s in there now.
  - Work out the change anew in each step.
  - Half of it is 300 liters.
  parts:
  - kind: number
    ask: How many liters are left after 2 steps?
    right: 486
    reply: 600, then 540, then 486.
    slips:
    - t: 480
      note: In the second minute there’s less air in it, so less gets out.
    - t: 540
      note: That’s after one step.
  - kind: number
    ask: After how many steps is less than half of it left?
    right: 7
    reply: 600, 540, 486, 437.4, 393.7, 354.3, 318.9, 287.
    slips:
    - t: 6
      note: 'Look again: that’s still a little more than half.'
    - t: 5
      note: That would be so if the same amount got out each minute.
  prompt: The jump cushion next to the trampoline has a hole. It holds 600 liters of air, and each minute a tenth
    of what’s left gets out. Follow it in steps of 1 minute.
  reference_answer: 600, 540, 486, 437.4, 393.7, 354.3, 318.9, 287. So 486 liters after 2 minutes, and less than
    half after 7.
  difficulty: 2
  case_of: hole-in-the-cushion
- key: hole-in-the-cushion-3
  concept: euler-method
  kind: check
  dimension: application
  format: steps
  solved:
  - What gets out depends on what’s in there now.
  - Work out the change anew in each step.
  - Half of it is 400 liters.
  parts:
  - kind: number
    ask: How many liters are left after 2 steps?
    right: 450
    reply: 800, then 600, then 450.
    slips:
    - t: 400
      note: In the second minute there’s less air in it, so less gets out.
    - t: 600
      note: That’s after one step.
  - kind: number
    ask: After how many steps is less than half of it left?
    right: 3
    reply: 800, 600, 450, 337.5.
    slips:
    - t: 2
      note: That would be so if the same amount got out each minute.
  prompt: The jump cushion next to the trampoline has a hole. It holds 800 liters of air, and each minute a quarter
    of what’s left gets out. Follow it in steps of 1 minute.
  reference_answer: 800, 600, 450, 337.5. So 450 liters after 2 minutes, and less than half after 3.
  difficulty: 2
  case_of: hole-in-the-cushion
- key: where-it-heads
  concept: time-step
  kind: check
  dimension: application
  format: steps
  solved:
  - How much did the first cut change?
  - The next cut changes half as much.
  - Each time, as much is left as was just taken off.
  parts:
  - kind: number
    ask: Cut in half, the step also halves the miss. About what does the program say with 0.01 s, in m?
    right: 1.52
    reply: It went down by 0.04 m. The next cut takes off half as much, 0.02 m.
    slips:
    - t: 1.5
      note: It doesn’t get all the way there in one cut.
    - t: 1.54
      note: With a shorter step the number still moves a little.
  - kind: number
    ask: Which height do these numbers head for, in m?
    right: 1.5
    reply: '1.58, 1.54, 1.52: still 0.04 m too much at 0.02 s, so 1.5.'
    slips:
    - t: 1.52
      note: That’s with 0.01 s. There’s still a small miss.
    - t: 0
      note: The cuts get smaller and smaller. Where do they end?
  prompt: How high does a jump go? With steps of 0.04 s, the program says 1.58 m. With 0.02 s, it says 1.54 m.
  reference_answer: 'The step was halved, so the miss was halved. It went down by 0.04 m, so 0.04 m are still missing:
    the truth is about 1.5 m. With 0.01 s, half of that is gone: 1.52 m.'
  difficulty: 2
- key: where-it-heads-2
  concept: time-step
  kind: check
  dimension: application
  format: steps
  solved:
  - How much did the first cut change?
  - The next cut changes half as much.
  - Each time, as much is left as was just taken off.
  parts:
  - kind: number
    ask: Cut in half, the step also halves the miss. About what does the program say with 0.01 s, in m?
    right: 2.06
    reply: It went down by 0.12 m. The next cut takes off half as much, 0.06 m.
    slips:
    - t: 2
      note: It doesn’t get all the way there in one cut.
    - t: 2.12
      note: With a shorter step the number still moves a little.
  - kind: number
    ask: Which height do these numbers head for, in m?
    right: 2
    reply: '2.24, 2.12, 2.06: still 0.12 m too much at 0.02 s, so 2.'
    slips:
    - t: 2.06
      note: That’s with 0.01 s. There’s still a small miss.
    - t: 0
      note: The cuts get smaller and smaller. Where do they end?
  prompt: How high does a jump go? With steps of 0.04 s, the program says 2.24 m. With 0.02 s, it says 2.12 m.
  reference_answer: 'The step was halved, so the miss was halved. It went down by 0.12 m, so 0.12 m are still missing:
    the truth is about 2 m. With 0.01 s, half of that is gone: 2.06 m.'
  difficulty: 2
  case_of: where-it-heads
- key: where-it-heads-3
  concept: time-step
  kind: check
  dimension: application
  format: steps
  solved:
  - How much did the first cut change?
  - The next cut changes half as much.
  - Each time, as much is left as was just taken off.
  parts:
  - kind: number
    ask: Cut in half, the step also halves the miss. About what does the program say with 0.01 s, in m?
    right: 1.82
    reply: It went down by 0.04 m. The next cut takes off half as much, 0.02 m.
    slips:
    - t: 1.8
      note: It doesn’t get all the way there in one cut.
    - t: 1.84
      note: With a shorter step the number still moves a little.
  - kind: number
    ask: Which height do these numbers head for, in m?
    right: 1.8
    reply: '1.88, 1.84, 1.82: still 0.04 m too much at 0.02 s, so 1.8.'
    slips:
    - t: 1.82
      note: That’s with 0.01 s. There’s still a small miss.
    - t: 0
      note: The cuts get smaller and smaller. Where do they end?
  prompt: How high does a jump go? With steps of 0.04 s, the program says 1.88 m. With 0.02 s, it says 1.84 m.
  reference_answer: 'The step was halved, so the miss was halved. It went down by 0.04 m, so 0.04 m are still missing:
    the truth is about 1.8 m. With 0.01 s, half of that is gone: 1.82 m.'
  difficulty: 2
  case_of: where-it-heads
- key: sink-into-the-mat
  concept: speed-before-position
  kind: check
  dimension: application
  format: steps
  solved:
  - First the net force, then the acceleration.
  - Which of the two do you update first?
  - The place gets the velocity that you’ve just worked out.
  parts:
  - kind: number
    ask: The new velocity, in m/s?
    right: -2
    reply: Net force 500 N, so 10 m/s². −3 + 10 × 0.1 = −2.
    slips:
    - t: -1
      note: The Earth pulls as well. Take the net force.
    - t: -4
      note: The net force points up, and up is plus.
    - t: 7
      note: That’s for a whole second. The step is 0.1 s.
  - kind: number
    ask: The new place, in m?
    right: -0.4
    reply: −0.2 + (−2) × 0.1 = −0.4.
    slips:
    - t: -0.5
      note: That’s with the old velocity. It would add energy from nothing.
    - t: -2.2
      note: Multiply the velocity by the step.
  prompt: Your program lets Zoe (50 kg) sink into the mat. Up is plus. She’s at −0.2 m with a velocity of −3 m/s.
    The mat pushes her up with 1000 N, and the Earth pulls with 500 N. Do one step of 0.1 s so that no energy comes
    from nothing.
  reference_answer: '(1000 − 500) ÷ 50 = 10 m/s². Velocity first: −3 + 10 × 0.1 = −2 m/s. Then the place with the
    new one: −0.4 m.'
  difficulty: 2
- key: sink-into-the-mat-2
  concept: speed-before-position
  kind: check
  dimension: application
  format: steps
  solved:
  - First the net force, then the acceleration.
  - Which of the two do you update first?
  - The place gets the velocity that you’ve just worked out.
  parts:
  - kind: number
    ask: The new velocity, in m/s?
    right: -1.5
    reply: Net force 200 N, so 5 m/s². −2 + 5 × 0.1 = −1.5.
    slips:
    - t: -0.5
      note: The Earth pulls as well. Take the net force.
    - t: -2.5
      note: The net force points up, and up is plus.
    - t: 3
      note: That’s for a whole second. The step is 0.1 s.
  - kind: number
    ask: The new place, in m?
    right: -0.35
    reply: −0.2 + (−1.5) × 0.1 = −0.35.
    slips:
    - t: -0.4
      note: That’s with the old velocity. It would add energy from nothing.
    - t: -1.7
      note: Multiply the velocity by the step.
  prompt: Your program lets Zoe (40 kg) sink into the mat. Up is plus. She’s at −0.2 m with a velocity of −2 m/s.
    The mat pushes her up with 600 N, and the Earth pulls with 400 N. Do one step of 0.1 s so that no energy comes
    from nothing.
  reference_answer: '(600 − 400) ÷ 40 = 5 m/s². Velocity first: −2 + 5 × 0.1 = −1.5 m/s. Then the place with the
    new one: −0.35 m.'
  difficulty: 2
  case_of: sink-into-the-mat
- key: sink-into-the-mat-3
  concept: speed-before-position
  kind: check
  dimension: application
  format: steps
  solved:
  - First the net force, then the acceleration.
  - Which of the two do you update first?
  - The place gets the velocity that you’ve just worked out.
  parts:
  - kind: number
    ask: The new velocity, in m/s?
    right: -1
    reply: Net force 250 N, so 10 m/s². −2 + 10 × 0.1 = −1.
    slips:
    - t: 0
      note: The Earth pulls as well. Take the net force.
    - t: -3
      note: The net force points up, and up is plus.
    - t: 8
      note: That’s for a whole second. The step is 0.1 s.
  - kind: number
    ask: The new place, in m?
    right: -0.2
    reply: −0.1 + (−1) × 0.1 = −0.2.
    slips:
    - t: -0.3
      note: That’s with the old velocity. It would add energy from nothing.
    - t: -1.1
      note: Multiply the velocity by the step.
  prompt: Your program lets Zoe (25 kg) sink into the mat. Up is plus. She’s at −0.1 m with a velocity of −2 m/s.
    The mat pushes her up with 500 N, and the Earth pulls with 250 N. Do one step of 0.1 s so that no energy comes
    from nothing.
  reference_answer: '(500 − 250) ÷ 25 = 10 m/s². Velocity first: −2 + 10 × 0.1 = −1 m/s. Then the place with the
    new one: −0.2 m.'
  difficulty: 2
  case_of: sink-into-the-mat
- key: bumpy-mat
  concept: sensitive-dependence
  kind: check
  dimension: application
  format: steps
  solved:
  - Double it, bounce by bounce.
  - Count the bounces, not the numbers.
  - How many doublings make up for an eighth?
  parts:
  - kind: number
    ask: After how many bounces are they more than 100 mm apart for the first time?
    right: 7
    reply: 1, 2, 4, 8, 16, 32, 64, 128.
    slips:
    - t: 6
      note: Then it’s 64 mm. Not quite.
    - t: 50
      note: The gap doesn’t grow by the same amount each time. It doubles.
  - kind: number
    ask: You try again with only an eighth of that gap at the start. After how many bounces now?
    right: 10
    reply: It takes 3 more doublings to make up for that.
    slips:
    - t: 56
      note: The gap doubles. So a smaller start buys only a few bounces.
    - t: 7
      note: It starts smaller, so it has to double more often.
  prompt: Two balls bounce on a mat full of bumps. One is dropped 1 mm beside the other. With each bounce, the gap
    between them doubles.
  reference_answer: '1, 2, 4, 8, 16, 32, 64, 128 mm: more than 100 mm after 7 bounces. With an eighth of the gap
    it takes 3 more, so 10.'
  difficulty: 2
- key: bumpy-mat-2
  concept: sensitive-dependence
  kind: check
  dimension: application
  format: steps
  solved:
  - Double it, bounce by bounce.
  - Count the bounces, not the numbers.
  - How many doublings make up for a quarter?
  parts:
  - kind: number
    ask: After how many bounces are they more than 100 mm apart for the first time?
    right: 6
    reply: 2, 4, 8, 16, 32, 64, 128.
    slips:
    - t: 5
      note: Then it’s 64 mm. Not quite.
    - t: 25
      note: The gap doesn’t grow by the same amount each time. It doubles.
  - kind: number
    ask: You try again with only a quarter of that gap at the start. After how many bounces now?
    right: 8
    reply: It takes 2 more doublings to make up for that.
    slips:
    - t: 24
      note: The gap doubles. So a smaller start buys only a few bounces.
    - t: 6
      note: It starts smaller, so it has to double more often.
  prompt: Two balls bounce on a mat full of bumps. One is dropped 2 mm beside the other. With each bounce, the gap
    between them doubles.
  reference_answer: '2, 4, 8, 16, 32, 64, 128 mm: more than 100 mm after 6 bounces. With a quarter of the gap it
    takes 2 more, so 8.'
  difficulty: 2
  case_of: bumpy-mat
- key: bumpy-mat-3
  concept: sensitive-dependence
  kind: check
  dimension: application
  format: steps
  solved:
  - Double it, bounce by bounce.
  - Count the bounces, not the numbers.
  - How many doublings make up for half?
  parts:
  - kind: number
    ask: After how many bounces are they more than 100 mm apart for the first time?
    right: 6
    reply: 3, 6, 12, 24, 48, 96, 192.
    slips:
    - t: 5
      note: Then it’s 96 mm. Not quite.
    - t: 16.6667
      note: The gap doesn’t grow by the same amount each time. It doubles.
  - kind: number
    ask: You try again with only half of that gap at the start. After how many bounces now?
    right: 7
    reply: It takes 1 more doubling to make up for that.
    slips:
    - t: 12
      note: The gap doubles. So a smaller start buys only a few bounces.
    - t: 6
      note: It starts smaller, so it has to double more often.
  prompt: Two balls bounce on a mat full of bumps. One is dropped 3 mm beside the other. With each bounce, the gap
    between them doubles.
  reference_answer: '3, 6, 12, 24, 48, 96, 192 mm: more than 100 mm after 6 bounces. With half of the gap it takes
    1 more, so 7.'
  difficulty: 2
  case_of: bumpy-mat
- key: trouble-at-the-gym
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  code:
  - round 1   energy 1000 J
  - round 2   energy 1100 J
  - push      -5000 * place
  - place     uses v from last step
  - v         uses push / mass
  solved:
  - Say it in one sentence.
  - Skip the lines that only repeat the trouble.
  - Put numbers on your claim. Do they fit?
  parts:
  - kind: choice
    ask: What’s your claim?
    right:
    - The doll moves with the old velocity
    wrong:
    - t: The mat pushes away from rest
      note: Line 3 has its minus. The doll does come back in each round.
    - t: The doll is pulled out too far at the start
      note: That sets the first number. It doesn’t make it grow.
    reply: So each round adds energy, though nobody pushes.
  - kind: line
    ask: Which line gives it away?
    right: 4
    miss: Lines 1 and 2 show the trouble, not where it comes from. Lines 3 and 5 are right.
    reply: “From last step” is the old one.
    isLog: true
  - kind: number
    ask: It grows by the same factor in each round. What will round 4 show, in J?
    right: 1331
    reply: 1100 × 1.1 × 1.1 = 1331.
    slips:
    - t: 1300
      note: It doesn’t add 100 each time. It multiplies by 1.1.
    - t: 1210
      note: That’s round 3.
  prompt: 'The gym’s app shows a doll that bobs on a mat, with no air and no rubbing. The trainer writes: “It flies
    through the roof after a minute!”'
  reference_answer: 1000, 1100, 1210, 1331. Update the velocity first and move with the new one, and it stays near
    1000 J.
  difficulty: 4
- key: trouble-at-the-gym-2
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  code:
  - child    25 kg, stands still
  - sinks    5
  - stiff    5000 N per meter
  - push     stiff * sinks
  solved:
  - Say it in one sentence.
  - Skip the lines that only repeat the trouble.
  - Put numbers on your claim. Do they fit?
  parts:
  - kind: choice
    ask: What’s your claim?
    right:
    - The app takes centimeters for meters
    wrong:
    - t: The child is much heavier than the app thinks
      note: 25 kg weigh 250 N. Nothing else on this mat comes near 25,000.
    - t: The rule for the push is wrong
      note: Stiffness × stretch is right. Look at the units.
    reply: A mat doesn’t sink by 5 m under a child.
  - kind: line
    ask: Which line gives it away?
    right: 2
    miss: Lines 1 and 3 are right, and so is the rule in line 4. But a number goes into it.
    reply: 5 what? With meters it should say 0.05.
    isLog: true
  - kind: number
    ask: With the fix, what does the app show when the mat sinks 8 cm, in N?
    right: 400
    reply: 5000 × 0.08 = 400.
    slips:
    - t: 40000
      note: That still counts the centimeters as meters.
    - t: 250
      note: That’s for 5 cm.
  prompt: 'The app shows how hard the mat pushes. The trainer writes: “A child stands on it, and it says 25,000
    N. That’s a truck!”'
  reference_answer: '5 cm are 0.05 m: 5000 × 0.05 = 250 N, just what 25 kg weigh.'
  difficulty: 4
  case_of: trouble-at-the-gym
- key: trouble-at-the-gym-3
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  code:
  - start    0.5372 m
  - rules    same in both runs
  - saved    0.537 m
  - chance   none, no dice
  solved:
  - Say it in one sentence.
  - Skip the lines that only repeat the trouble.
  - Put numbers on your claim. Do they fit?
  parts:
  - kind: choice
    ask: What’s your claim?
    right:
    - The saved start isn’t quite the real one
    wrong:
    - t: The ball moves by chance
      note: Line 4 says no. And then it wouldn’t be right at first.
    - t: The replay uses other rules
      note: Line 2 says that they’re the same.
    reply: On a bumpy mat, a tiny gap is enough.
  - kind: line
    ask: Which line gives it away?
    right: 3
    miss: Line 1 is the true start. Lines 2 and 4 say what it isn’t. Where did something get lost?
    reply: 'One digit is missing: 0.2 mm.'
    isLog: true
  - kind: number
    ask: The gap gets 10 times as big with each bounce. How big is it after 3 bounces, in mm?
    right: 200
    reply: 0.2, 2, 20, 200.
    slips:
    - t: 6
      note: It doesn’t add. It multiplies by 10 each time.
    - t: 20
      note: That’s after 2 bounces.
  prompt: 'The app can replay a ball on the bumpy mat. The trainer writes: “The replay is right at first. Then the
    ball goes somewhere else!”'
  reference_answer: 0.5372 − 0.537 = 0.0002 m, which is 0.2 mm. Save all digits, and the replay is the same.
  difficulty: 4
  case_of: trouble-at-the-gym
- key: one-of-the-springs
  concept: spring-force
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 5
  tolerance: 0
  unit: cm
  prompt: Around the mat there are 50 equal springs, and together they pull with 3000 N. Each one has 1200 N/m,
    and all are stretched equally. By how many cm is each one stretched?
  reference_answer: 3000 ÷ 50 = 60 N for each spring. 60 ÷ 1200 = 0.05 m, which is 5 cm.
  difficulty: 3
- key: which-mat-sinks
  concept: spring-force
  kind: end_check
  stage: apply
  dimension: analysis
  format: choice
  options:
  - text: 600 N on a mat of 4000 N/m
    correct: true
  - text: 800 N on a mat of 8000 N/m
    note: 800 ÷ 8000 = 0.1 m. More weight, but a much stiffer mat.
  - text: 400 N on a mat of 5000 N/m
    note: 400 ÷ 5000 = 0.08 m. The lightest jumper, and a fairly stiff mat.
  prompt: On which mat does the jumper sink deepest when standing still?
  reference_answer: 'Weight ÷ stiffness: 0.15 m, 0.1 m and 0.08 m.'
  difficulty: 3
- key: bobs-in-a-video
  concept: oscillation
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 0.6
  tolerance: 0
  unit: s
  prompt: In a video of 6 s, a doll bobs up and down on the mat and passes the middle 20 times. It started at the
    lowest point and ends there. How long is one round, in s?
  reference_answer: It passes the middle twice in each round, so that’s 10 rounds. 6 ÷ 10 = 0.6 s.
  difficulty: 3
- key: where-is-she-fastest
  concept: oscillation
  kind: end_check
  stage: apply
  dimension: analysis
  format: choice
  options:
  - text: When she’s at her fastest
    correct: true
  - text: At the lowest point, for an instant
    note: Her velocity is 0 there. But the mat pushes hardest.
  - text: At the highest point, for an instant
    note: There the mat pushes too little to carry her, so the Earth wins.
  prompt: Ava bobs on the mat and never leaves it. At which moment is the net force on her 0?
  reference_answer: Above and below it, something is left over that pulls her back there.
  difficulty: 3
- key: slide-on-the-floor
  concept: euler-method
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 4
  tolerance: 0
  unit: m/s
  prompt: 'A jumper’s speed falls off while sliding over the soft floor: each second by a third of what it is. Now
    it’s 9 m/s. What do two steps of 1 s give, in m/s?'
  reference_answer: 9 − 3 = 6, then 6 − 2 = 4 m/s.
  difficulty: 3
- key: what-goes-in
  concept: euler-method
  kind: end_check
  stage: apply
  dimension: analysis
  format: choice
  options:
  - text: The drag of the air
    correct: true
  - text: The mass of the jumper
    note: It stays the same for the whole jump.
  - text: The strength of gravity
    note: Near the ground it’s always the same.
  prompt: You want to simulate a jump with air, step by step. What must the program work out again in each step?
  reference_answer: The drag depends on the speed, and the speed changes all the time.
  difficulty: 3
- key: smaller-miss
  concept: time-step
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 200
  tolerance: 0
  unit: steps
  prompt: With 50 steps, your program misses the top of a jump by 12 cm. About how many steps does it take to get
    the miss down to 3 cm?
  reference_answer: '12 to 6 to 3: two cuts. Each one doubles the steps: 100, then 200.'
  difficulty: 3
- key: jumpy-doll
  concept: time-step
  kind: end_check
  stage: apply
  dimension: analysis
  format: choice
  options:
  - text: Shorter steps, several in each frame
    correct: true
  - text: A lighter doll on the same mat
    note: A lighter doll swings even faster. That makes it worse.
  - text: An even stiffer mat for the doll
    note: Stiffer means faster swings, so the step is too long by even more.
  prompt: A doll on a very stiff mat jumps from one side to the other in each frame, higher each time. The velocity
    is already updated first. What do you try?
  reference_answer: A stiff spring swings fast, so it needs short steps.
  difficulty: 3
- key: half-as-deep
  concept: spring-energy
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 120
  tolerance: 0
  unit: J
  prompt: Pushed down by 40 cm, a mat holds 480 J. How many joules does it hold at 20 cm?
  reference_answer: 'Half the stretch is half of half the energy: 480 ÷ 4 = 120 J.'
  difficulty: 3
- key: double-the-press
  concept: spring-energy
  kind: end_check
  stage: apply
  dimension: analysis
  format: choice
  options:
  - text: It flies up about 4 m
    correct: true
  - text: It flies up about 2 m
    note: Twice the force, but also over twice the way.
  - text: It flies up 1 m again
    note: More energy has to end up somewhere. Here it becomes height.
  prompt: A ball is pressed into a springy pad and let go. Pressed 5 cm deep, it flies up 1 m. What happens if you
    press it 10 cm deep?
  reference_answer: Twice the press, 4 times the energy, 4 times the height.
  difficulty: 3
- key: one-safe-step
  concept: speed-before-position
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 0.3
  tolerance: 0
  unit: m
  prompt: A doll hangs 0.5 m above its place of rest, not moving, with an acceleration of −20 m/s². Velocity first,
    then place, with a step of 0.1 s. Where is it after one step, in m above rest?
  reference_answer: 'Velocity: −20 × 0.1 = −2 m/s. Place: 0.5 − 2 × 0.1 = 0.3 m.'
  difficulty: 3
- key: which-log-is-good
  concept: speed-before-position
  kind: end_check
  stage: apply
  dimension: analysis
  format: choice
  options:
  - text: 500, 503, 498, 501 J
    correct: true
  - text: 500, 530, 562, 596 J
    note: It grows each time. That’s the loop with the old velocity.
  - text: 500, 400, 320, 256 J
    note: Something rubs here, and nothing should.
  prompt: Three loops simulate the same bobbing doll, without rubbing. They print the energy after each 100 rounds.
    Which one updates the velocity first?
  reference_answer: It wobbles a little, but it doesn’t run away.
  difficulty: 3
- key: leaf-on-the-mat
  concept: sensitive-dependence
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 40.5
  tolerance: 0
  unit: mm
  prompt: Two balls start 0.5 mm apart on a bumpy mat. After each bounce, the gap is 3 times as big. How big is
    it after 4 bounces, in mm?
  reference_answer: 0.5, 1.5, 4.5, 13.5, 40.5 mm.
  difficulty: 3
- key: same-crash-again
  concept: sensitive-dependence
  kind: end_check
  stage: apply
  dimension: analysis
  format: choice
  options:
  - text: The exact start, with every digit
    correct: true
  - text: The start, rounded to millimeters
    note: On a bumpy mat, the small rest grows from bounce to bounce.
  - text: Nothing helps, chaos can’t be repeated
    note: The same start gives the same path, in chaos as well.
  prompt: You want to show the same wild bounce twice in your game. What do you have to save?
  reference_answer: No chance in the rules, so the exact start is enough.
  difficulty: 3
- key: predict-the-sag
  concept: claim-and-evidence
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 3.75
  tolerance: 0
  unit: cm
  prompt: 'You claim: “The app forgets the weight of the mat’s frame.” The child has 30 kg, the frame has 10 kg,
    and the springs have 8000 N/m in all. If you’re right, by how many cm does the app let them sink? Take g = 10
    m/s².'
  reference_answer: 'Only the child: 300 ÷ 8000 = 0.0375 m, which is 3.75 cm. With the frame it’s 5 cm.'
  difficulty: 3
- key: squeaky-mat
  concept: claim-and-evidence
  kind: end_check
  stage: apply
  dimension: synthesis
  format: choice
  options:
  - text: With a new spring, it still squeaks
    correct: true
  - text: With a new spring, it’s quiet
    note: That’s what you’d expect if you’re right.
  - text: The other springs are shiny
    note: That fits your claim as well. It doesn’t test it.
  prompt: 'You claim: “The trampoline squeaks because one spring is rusty.” Which result speaks against you?'
  reference_answer: If it still squeaks with a new spring, something else makes the noise.
  difficulty: 3
---

## A day at the trampoline hall {#trampoline}
<!-- locator: Idea 1 -->
<!-- concept: spring-force -->
<!-- short -->

The mat of a trampoline is a big spring. Your engine has to get it right: the people who jump on it, and the app that shows what they do.

Nine new problems, and nobody tells you which idea fits. Take some paper, work it out, then enter your answer. Miss one, and it comes back with new numbers.

<!-- task: at-the-deepest-point -->

<!-- task: carried-up -->

<!-- task: father-and-son -->

<!-- task: trainer-steps-on -->

<!-- task: sink-into-the-mat -->

<!-- task: hole-in-the-cushion -->

<!-- task: where-it-heads -->

<!-- task: bumpy-mat -->

<!-- task: trouble-at-the-gym -->

### Unit done
You weighed a trainer with a mat, sent a jumper up and kept a doll from flying through the roof.

One thing is left: a small 2D game in which three things break. Nobody tells you which idea helps. You have all of them now.

## The unit on one page {#full-unit}
<!-- locator: Full text -->

- **Force of a spring** = −stiffness × stretch. It always points back toward rest, until the spring is pulled too far.
- **Back and forth.** Fastest in the middle, greatest force at the ends. A wider swing takes the same time, 4 times the mass takes twice as long.
- **Euler’s method.** Work out the change from the numbers now, multiply it by the step, add it, repeat.
- **The step.** Half the step, half the miss, twice the work. Too long a step can explode.
- **Energy in a spring** = ½ × stiffness × stretch × stretch.
- **Speed before position.** Moving with the old velocity adds energy in every step. Update the velocity first, and the energy only wobbles.
- **Chaos.** Tiny gaps at the start grow by factors. It isn’t chance: the same start gives the same path.
- **Claim, evidence, fix, test.** Take one thing out, and see if the trouble goes with it.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Oscillatory Motion and Waves](https://openstax.org/books/college-physics-2e/pages/16-introduction-to-oscillatory-motion-and-waves) in College Physics 2e by OpenStax, a free textbook with many more problems.
- [Hooke’s Law](https://phet.colorado.edu/en/simulations/hookes-law) by PhET, where you pull springs and read off force and energy.
