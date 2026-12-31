---
slug: checkpoint-a-juice-factory
title: 'Checkpoint: a juice factory'
objectives:
- Solve new problems with every idea of the unit
- Pick the right idea when nobody tells you which one it is
- Work the answer out by hand and check it
concepts:
- eigenvectors-and-eigenvalues
- finding-eigenvalues
- repeated-matrix-steps
- steady-state
- strongest-direction
exercises:
- key: the-taste-that-stays
  concept: eigenvectors-and-eigenvalues
  kind: check
  dimension: application
  solved:
  - 'Same taste means: apple and berry grow by the same factor.'
  - Try it on the apple line. What does that say about berry?
  parts:
  - kind: number
    ask: You put in 1 liter of apple. How much berry keeps the taste the same?
    right: 1
    reply: Out come 3 + 1 = 4 apple and 2 + 2 = 4 berry. Still as much berry as apple.
    slips:
    - t: 2
      note: Out come 5 apple and 6 berry. That’s another taste.
  - kind: number
    ask: How many times as much juice comes out?
    right: 4
    reply: 4 liters of apple from 1, and 4 of berry from 1.
    slips:
    - t: 8
      note: That’s how many liters come out of 2.
  - kind: number
    ask: You run the juice through 3 times. How many liters of **apple** come out, from 1 apple and that much berry?
    right: 64
    reply: 4 × 4 × 4 = 64.
    slips:
    - t: 12
      note: Each run multiplies by 4. Don’t add.
  format: steps
  prompt: 'A machine makes a new mix from the old one. New apple is 3 × apple + berry. New berry is 2 × apple +
    2 × berry. You want a mix that keeps its taste: its share of apple is the same before and after.'
  reference_answer: 1 apple and 1 berry turn into 4 and 4. The taste stays, and there’s 4 times as much of it.
  difficulty: 4
- key: the-taste-that-stays-2
  concept: eigenvectors-and-eigenvalues
  kind: check
  dimension: application
  solved:
  - 'Same taste means: apple and berry grow by the same factor.'
  - Try it on the apple line. What does that say about berry?
  parts:
  - kind: number
    ask: You put in 2 liters of apple. How much berry keeps the taste the same?
    right: 3
    reply: Out come 2 + 6 = 8 apple and 6 + 6 = 12 berry. Still 2 to 3.
    slips:
    - t: 2
      note: Out come 6 apple and 10 berry. That’s another taste.
  - kind: number
    ask: How many times as much juice comes out?
    right: 4
    reply: 8 apple from 2, and 12 berry from 3.
    slips:
    - t: 20
      note: That’s how many liters come out of 5.
  - kind: number
    ask: 20 liters came out in the same taste as they went in. How many went in?
    right: 5
    reply: 'A quarter of it: 2 apple and 3 berry.'
    slips:
    - t: 80
      note: That’s what comes out of 20.
  format: steps
  prompt: 'A machine makes a new mix from the old one. New apple is apple + 2 × berry. New berry is 3 × apple +
    2 × berry. You want a mix that keeps its taste: its share of apple is the same before and after.'
  reference_answer: 2 apple and 3 berry turn into 8 and 12. The taste stays, and there’s 4 times as much of it.
  difficulty: 4
  case_of: the-taste-that-stays
- key: the-taste-that-stays-3
  concept: eigenvectors-and-eigenvalues
  kind: check
  dimension: application
  solved:
  - 'Same taste means: apple and berry grow by the same factor.'
  - Try it on the apple line. What does that say about berry?
  parts:
  - kind: number
    ask: Pure apple also keeps its taste here. How many times as much comes out?
    right: 2
    reply: Without berry, new apple is 2 × apple, and new berry is 0.
    slips:
    - t: 5
      note: That’s for berry. Pure apple has none.
  - kind: number
    ask: 'Now a mix: you put in 1 liter of apple. How much berry keeps the taste the same?'
    right: 1
    reply: Out come 2 + 3 = 5 apple and 5 berry. Still as much berry as apple.
    slips:
    - t: 2
      note: Out come 8 apple and 10 berry. That’s another taste.
  - kind: choice
    ask: What about a mix with 1 apple and 2 berry?
    right:
    - It changes its taste
    wrong:
    - t: It keeps its taste
      note: 'Work it out: 2 + 6 apple and 10 berry.'
    - t: It comes out pure apple
      note: There are 10 liters of berry in it.
    reply: Out come 8 apple and 10 berry. That isn’t 1 to 2 any more.
  format: steps
  prompt: 'A machine makes a new mix from the old one. New apple is 2 × apple + 3 × berry. New berry is 0 × apple
    + 5 × berry. Some mixes keep their taste: their share of apple is the same before and after.'
  reference_answer: Pure apple comes out twice as much, and equal parts come out 5 times as much. Every other mix
    changes its taste.
  difficulty: 4
  case_of: the-taste-that-stays
- key: the-smudged-label
  concept: finding-eigenvalues
  kind: check
  dimension: application
  code:
  - 2  4
  - '?  4'
  solved:
  - Take the eigenvalue off the diagonal. What’s left has to be flat.
  - So top left × bottom right has to equal the other two, multiplied.
  - The two eigenvalues add up to the diagonal.
  parts:
  - kind: number
    ask: What’s the smudged number?
    right: 2
    reply: 6 off the diagonal leaves −4 and −2. (−4) × (−2) = 8 = 4 × 2.
    slips:
    - t: 8
      note: That’s the product you need. One of the two factors is 4.
  - kind: number
    ask: What’s the machine’s other eigenvalue?
    right: 0
    reply: The diagonal adds up to 6, and 6 − 6 = 0.
    slips:
    - t: 6
      note: That’s what the two add up to.
  - kind: choice
    ask: What does the machine do to the arrow with the other eigenvalue?
    right:
    - It sends it to [0, 0]
    wrong:
    - t: It doubles it
      note: That needs the eigenvalue 2.
    - t: It leaves it as it is
      note: That needs the eigenvalue 1.
    reply: The eigenvalue 0 means that this arrow lands on [0, 0]. The machine is flat.
  format: steps
  prompt: 'One number on a machine’s label is smudged. The mechanic remembers one of its eigenvalues: 6.'
  reference_answer: The smudged number is 2, and the eigenvalues are 6 and 0.
  difficulty: 4
- key: the-smudged-label-2
  concept: finding-eigenvalues
  kind: check
  dimension: application
  code:
  - '?  2'
  - 1  4
  solved:
  - Take the eigenvalue off the diagonal. What’s left has to be flat.
  - So top left × bottom right has to equal the other two, multiplied.
  - The two eigenvalues add up to the diagonal.
  parts:
  - kind: number
    ask: What’s the smudged number?
    right: 3
    reply: 5 off the diagonal leaves ? − 5 and −1. Their product has to be 2 × 1, so ? − 5 is −2.
    slips:
    - t: 7
      note: '? − 5 has to be −2, not 2: it gets multiplied by −1.'
    - t: 1
      note: The diagonal alone doesn’t have to add up to 5.
  - kind: number
    ask: What’s the machine’s other eigenvalue?
    right: 2
    reply: The diagonal adds up to 7, and 7 − 5 = 2.
    slips:
    - t: 7
      note: That’s what the two add up to.
  - kind: choice
    ask: A mix has a part along each eigenvector. After many runs, which part leads?
    right:
    - The one with 5
    wrong:
    - t: The one with 2
      note: Both grow. Which one grows faster?
    - t: Neither
      note: They grow at different rates.
    reply: It grows five times with each run, and the other one only twice.
  format: steps
  prompt: 'One number on a machine’s label is smudged. The mechanic remembers one of its eigenvalues: 5.'
  reference_answer: The smudged number is 3, and the eigenvalues are 5 and 2.
  difficulty: 4
  case_of: the-smudged-label
- key: the-smudged-label-3
  concept: finding-eigenvalues
  kind: check
  dimension: application
  code:
  - 4  5
  - '?  0'
  solved:
  - Take the eigenvalue off the diagonal. What’s left has to be flat.
  - So top left × bottom right has to equal the other two, multiplied.
  - The two eigenvalues add up to the diagonal.
  parts:
  - kind: number
    ask: What’s the smudged number?
    right: 1
    reply: 5 off the diagonal leaves −1 and −5. (−1) × (−5) = 5 = 5 × 1.
    slips:
    - t: 5
      note: That’s the product you need. One of the two factors is 5 already.
  - kind: number
    ask: What’s the machine’s other eigenvalue?
    right: -1
    reply: The diagonal adds up to 4, and 4 − 5 = −1.
    slips:
    - t: 4
      note: That’s what the two add up to.
  - kind: choice
    ask: What does the machine do to the arrow with the other eigenvalue?
    right:
    - It turns it right around
    wrong:
    - t: It leaves it alone
      note: That would be 1. Mind the sign.
    - t: It makes it vanish
      note: That would be 0.
    reply: −1 keeps the length and flips the direction.
  format: steps
  prompt: 'One number on a machine’s label is smudged. The mechanic remembers one of its eigenvalues: 5.'
  reference_answer: The smudged number is 1, and the eigenvalues are 5 and −1.
  difficulty: 4
  case_of: the-smudged-label
- key: two-tanks-and-a-pipe
  concept: repeated-matrix-steps
  kind: check
  dimension: application
  solved:
  - What happens to the total each minute? And to the difference?
  - Run each of the two on its own.
  - Half the total, plus or minus half the difference, gives the tanks back.
  parts:
  - kind: choice
    ask: Which two numbers make this easy to follow?
    right:
    - The total and the difference
    wrong:
    - t: The left tank and the right tank
      note: Each of them depends on the other, minute after minute.
    - t: The two parts that flow out
      note: How large a part flows never changes. It doesn’t say what’s in the tanks.
    reply: The total stays, and the difference shrinks by the same factor every minute.
  - kind: number
    ask: After 1 minute, how many liters more does the left tank have?
    right: 8.0
    reply: 'A quarter of 24 leaves and a quarter of 8 comes: 20 and 12.'
    slips:
    - t: 16
      note: That’s the start. Move the juice once.
  - kind: number
    ask: How many liters are in the **left** tank after 3 minutes?
    right: 17
    reply: The difference is 2 by then. Half of 32 is 16, plus half the difference.
    tolerance: 0.001
    slips:
    - t: 16
      note: That’s where it ends up. It isn’t there yet.
    - t: 18
      note: Add only half the difference. The other tank has the other half.
  format: steps
  prompt: Two juice tanks are joined by pipes. Every minute, a quarter of each tank flows into the other one. The
    left tank starts with 24 liters, the right one with 8.
  reference_answer: The total stays at 32. The difference goes from 16 to 2. So the left tank has 17 liters.
  difficulty: 4
- key: two-tanks-and-a-pipe-2
  concept: repeated-matrix-steps
  kind: check
  dimension: application
  solved:
  - What happens to the total each minute? And to the difference?
  - Run each of the two on its own.
  - Half the total, plus or minus half the difference, gives the tanks back.
  parts:
  - kind: choice
    ask: Which two numbers make this easy to follow?
    right:
    - The total and the difference
    wrong:
    - t: The left tank and the right tank
      note: Each of them depends on the other, minute after minute.
    - t: The two parts that flow out
      note: How large a part flows never changes. It doesn’t say what’s in the tanks.
    reply: The total stays, and the difference shrinks by the same factor every minute.
  - kind: number
    ask: After 1 minute, how many liters more does the left tank have?
    right: 4.0
    reply: '12 leave and 4 come: 22 and 18.'
    slips:
    - t: 20
      note: That’s the start. Move the juice once.
  - kind: number
    ask: How many liters are in the **left** tank after 2 minutes?
    right: 20.4
    reply: The difference is 0.8 by then. Half of 40 is 20, plus half the difference.
    tolerance: 0.001
    slips:
    - t: 20
      note: That’s where it ends up. It isn’t there yet.
    - t: 20.8
      note: Add only half the difference. The other tank has the other half.
  format: steps
  prompt: Two juice tanks are joined by pipes. Every minute, 40% of each tank flows into the other one. The left
    tank starts with 30 liters, the right one with 10.
  reference_answer: The total stays at 40. The difference goes from 20 to 0.8. So the left tank has 20.4 liters.
  difficulty: 4
  case_of: two-tanks-and-a-pipe
- key: two-tanks-and-a-pipe-3
  concept: repeated-matrix-steps
  kind: check
  dimension: application
  solved:
  - What happens to the total each minute? And to the difference?
  - Run each of the two on its own.
  - Half the total, plus or minus half the difference, gives the tanks back.
  parts:
  - kind: choice
    ask: Which two numbers make this easy to follow?
    right:
    - The total and the difference
    wrong:
    - t: The left tank and the right tank
      note: Each of them depends on the other, minute after minute.
    - t: The two parts that flow out
      note: How large a part flows never changes. It doesn’t say what’s in the tanks.
    reply: The total stays, and the difference shrinks by the same factor every minute.
  - kind: number
    ask: After 1 minute, how many liters more does the left tank have?
    right: 40.0
    reply: '5 leave and nothing comes: 45 and 5.'
    slips:
    - t: 50
      note: That’s the start. Move the juice once.
  - kind: number
    ask: How many liters are in the **left** tank after 2 minutes?
    right: 41
    reply: The difference is 32 by then. Half of 50 is 25, plus half the difference.
    tolerance: 0.001
    slips:
    - t: 25
      note: That’s where it ends up. It isn’t there yet.
    - t: 57
      note: Add only half the difference. The other tank has the other half.
  format: steps
  prompt: Two juice tanks are joined by pipes. Every minute, 10% of each tank flows into the other one. The left
    tank starts with 50 liters, the right one with 0.
  reference_answer: The total stays at 50. The difference goes from 50 to 32. So the left tank has 41 liters.
  difficulty: 4
  case_of: two-tanks-and-a-pipe
- key: when-does-it-spill
  concept: repeated-matrix-steps
  kind: check
  dimension: application
  solved:
  - Split the start into the two parts.
  - Multiply each part again and again.
  - Watch the first number.
  parts:
  - kind: number
    ask: How many of [1, 1] are in the start?
    right: 5
    reply: '[7, 3] is 5 × [1, 1] + 2 × [1, −1].'
    slips:
    - t: 7
      note: That’s the apple juice. Split it into the two arrows.
    - t: 2
      note: That’s how many [1, −1] there are.
  - kind: number
    ask: How much apple juice is there after 2 hours?
    right: 22
    reply: 20 + 2 = 22.
    slips:
    - t: 12
      note: That’s after one hour.
    - t: 20
      note: Add the part along [1, −1] as well.
  - kind: number
    ask: After how many hours is there **more than 100** for the first time?
    right: 5
    reply: Apple goes 12, 22, 42, 82, 162.
    slips:
    - t: 4
      note: 5 × 16 + 2 is 82. Not yet.
  format: steps
  prompt: A tank overflows above 100 liters of apple juice. Every hour, the step stretches [1, 1] by 2 and [1, −1]
    by 1. The first number is apple, the second is berry. The start is [7, 3].
  reference_answer: 'Apple is 5 × 2ⁿ + 2 × 1ⁿ: 12, 22, 42, 82, 162. That’s 5 hours.'
  difficulty: 4
- key: when-does-it-spill-2
  concept: repeated-matrix-steps
  kind: check
  dimension: application
  solved:
  - Split the start into the two parts.
  - Multiply each part again and again.
  - Watch the first number.
  parts:
  - kind: number
    ask: How many of [1, 1] are in the start?
    right: 3
    reply: '[5, 1] is 3 × [1, 1] + 2 × [1, −1].'
    slips:
    - t: 5
      note: That’s the apple juice. Split it into the two arrows.
    - t: 2
      note: That’s how many [1, −1] there are.
  - kind: number
    ask: How much apple juice is there after 2 days?
    right: 29
    reply: 27 + 2 = 29.
    slips:
    - t: 11
      note: That’s after one day.
    - t: 27
      note: Add the part along [1, −1] as well.
  - kind: number
    ask: After how many days is there **more than 200** for the first time?
    right: 4
    reply: Apple goes 11, 29, 83, 245.
    slips:
    - t: 3
      note: 3 × 27 + 2 is 83. Not yet.
  format: steps
  prompt: A tank overflows above 200 liters of apple juice. Every day, the step stretches [1, 1] by 3 and [1, −1]
    by 1. The first number is apple, the second is berry. The start is [5, 1].
  reference_answer: 'Apple is 3 × 3ⁿ + 2 × 1ⁿ: 11, 29, 83, 245. That’s 4 days.'
  difficulty: 4
  case_of: when-does-it-spill
- key: when-does-it-spill-3
  concept: repeated-matrix-steps
  kind: check
  dimension: application
  solved:
  - Split the start into the two parts.
  - Multiply each part again and again.
  - Watch the first number.
  parts:
  - kind: number
    ask: How many of [1, 1] are in the start?
    right: 32
    reply: '[48, 16] is 32 × [1, 1] + 16 × [1, −1].'
    slips:
    - t: 48
      note: That’s the apple juice. Split it into the two arrows.
    - t: 16
      note: That’s how many [1, −1] there are.
  - kind: number
    ask: How much apple juice is there after 2 hours?
    right: 8
    reply: 8 + 0 = 8.
    slips:
    - t: 16
      note: That’s after one hour.
  - kind: number
    ask: After how many hours is there **5 liters of apple or less** for the first time?
    right: 3
    reply: Apple goes 16, 8, 4.
    slips:
    - t: 2
      note: A quarter of 32 is 8. Not yet.
  format: steps
  prompt: Two tanks run dry. Every hour, the step stretches [1, 1] by 0.5 and [1, −1] by 0. The first number is
    apple, the second is berry. The start is [48, 16].
  reference_answer: 'Apple is 32 × 0.5ⁿ + 16 × 0ⁿ: 16, 8, 4. That’s 3 hours.'
  difficulty: 4
  case_of: when-does-it-spill
- key: half-a-machine
  concept: diagonalization
  kind: check
  dimension: application
  solved:
  - Split the mix into the two parts that the machine only stretches.
  - Work out what happens to each part.
  - Put the parts back together.
  parts:
  - kind: number
    ask: By how much does one small machine stretch [1, 1]?
    right: 3
    reply: 3 × 3 = 9.
    slips:
    - t: 4.5
      note: The two run one after the other, so they multiply. 4.5 × 4.5 is about 20.
    - t: 81
      note: That’s the big machine twice.
  - kind: number
    ask: And [1, −1]?
    right: 2
    reply: 2 × 2 = 4.
    slips:
    - t: 1
      note: 1 × 1 is 1. You need 4.
  - kind: number
    ask: '[4, 2] goes through one small machine. How much **apple** comes out?'
    right: 11
    reply: '[4, 2] is 3 × [1, 1] + 1 × [1, −1]. That turns into [9, 9] + [2, −2].'
    slips:
    - t: 31
      note: 'That’s the big machine: 27 + 4.'
    - t: 7
      note: That’s the berry.
  format: steps
  prompt: One big machine stretches [1, 1] by 9 and [1, −1] by 4. You want to swap it for **two small ones, both
    the same**, that do its job one after the other. The first number is apple, the second is berry. Neither small
    one flips anything.
  reference_answer: The small one stretches by 3 and by 2. [4, 2] turns into [9, 9] + [2, −2] = [11, 7].
  difficulty: 5
- key: half-a-machine-2
  concept: diagonalization
  kind: check
  dimension: application
  solved:
  - Split the mix into the two parts that the machine only stretches.
  - Work out what happens to each part.
  - Put the parts back together.
  parts:
  - kind: number
    ask: '[14, 10] is how many of [1, 1], plus 2 of [1, −1]?'
    right: 12
    reply: 12 + 2 = 14 and 12 − 2 = 10.
    slips:
    - t: 14
      note: Take the 2 away first.
  - kind: number
    ask: How many of [1, 1] were there before the two runs?
    right: 3
    reply: 'Each run doubled them: 12, 6, 3.'
    slips:
    - t: 6
      note: That’s one run back.
    - t: 48
      note: That’s two more runs. Go back.
  - kind: number
    ask: So how much **apple** was in the juice at the start?
    right: 5
    reply: '3 of [1, 1] and 2 of [1, −1]: [5, 1].'
    slips:
    - t: 3
      note: The 2 of [1, −1] have apple in them too.
    - t: 3.5
      note: That takes a quarter of everything. Only the [1, 1] part shrinks.
  format: steps
  prompt: A machine stretches [1, 1] by 2 and leaves [1, −1] as it is. After **two** runs, the juice is [14, 10].
    The first number is apple, the second is berry.
  reference_answer: '[14, 10] is 12 × [1, 1] + 2 × [1, −1]. Two runs back it’s 3 and 2, so [5, 1].'
  difficulty: 5
  case_of: half-a-machine
- key: half-a-machine-3
  concept: diagonalization
  kind: check
  dimension: application
  solved:
  - Split the mix into the two parts that the machine only stretches.
  - Work out what happens to each part.
  - Put the parts back together.
  parts:
  - kind: number
    ask: By how much does the second one stretch [1, 1]?
    right: 3
    reply: 2 × 3 = 6.
    slips:
    - t: 4
      note: They run one after the other, so they multiply.
  - kind: number
    ask: And [1, −1]?
    right: 1
    reply: It’s stretched by 6 already.
    slips:
    - t: 0
      note: 0 would throw that part away.
  - kind: number
    ask: '[5, 1] goes through the second machine alone. How much **apple** comes out?'
    right: 11
    reply: '[5, 1] is 3 × [1, 1] + 2 × [1, −1]. That turns into [9, 9] + [2, −2].'
    slips:
    - t: 15
      note: Only the [1, 1] part is stretched by 3.
    - t: 7
      note: That’s the berry.
  format: steps
  prompt: Two different machines both stretch along [1, 1] and [1, −1]. The first does it by 2 and 6. You want a
    second one, so that **both together** stretch everything by 6. The first number is apple, the second is berry.
  reference_answer: The second one stretches by 3 and by 1. [5, 1] turns into [9, 9] + [2, −2] = [11, 7].
  difficulty: 5
  case_of: half-a-machine
- key: juice-in-a-circle
  concept: steady-state
  kind: check
  dimension: application
  solved:
  - When nothing changes any more, the same amount flows through every pipe.
  - Say that this flow is 1. How full does each tank have to be?
  - Then scale it up to the real total.
  parts:
  - kind: number
    ask: Tank C holds how many times as much as tank A, then?
    right: 2
    reply: 'The same flow leaves both: half of A equals a quarter of C.'
    slips:
    - t: 0.5
      note: 'Turn it around: C drains more slowly, so it has to be fuller.'
  - kind: number
    ask: How many liters are in A?
    right: 20
    reply: The tanks are 2 to 3 to 4. 90 ÷ 9 is 10, times 2.
    slips:
    - t: 30
      note: That’s three equal tanks. Then the flows would differ.
  - kind: number
    ask: How many liters flow out of B each hour?
    right: 10
    reply: A third of 30. Just as much flows in.
    slips:
    - t: 30
      note: That’s how much is in B.
  format: steps
  prompt: Juice runs in a circle. Every hour, half of A flows into B, a third of B flows into C, and a quarter of
    C flows back into A. There are 90 liters in all. After a long time, the levels stand still.
  reference_answer: A, B and C hold 20, 30 and 40 liters. 10 liters flow through every pipe each hour.
  difficulty: 4
- key: juice-in-a-circle-2
  concept: steady-state
  kind: check
  dimension: application
  solved:
  - When nothing changes any more, the same amount flows through every pipe.
  - Say that this flow is 1. How full does each tank have to be?
  - Then scale it up to the real total.
  parts:
  - kind: number
    ask: Tank C holds how many times as much as tank A, then?
    right: 4
    reply: 'The same flow leaves both: half of A equals an eighth of C.'
    slips:
    - t: 0.25
      note: 'Turn it around: C drains more slowly, so it has to be fuller.'
  - kind: number
    ask: How many liters are in A?
    right: 20
    reply: The tanks are 2 to 5 to 8. 150 ÷ 15 is 10, times 2.
    slips:
    - t: 50
      note: That’s three equal tanks. Then the flows would differ.
  - kind: number
    ask: How many liters flow out of B each hour?
    right: 10
    reply: A fifth of 50. Just as much flows in.
    slips:
    - t: 50
      note: That’s how much is in B.
  format: steps
  prompt: Juice runs in a circle. Every hour, half of A flows into B, a fifth of B flows into C, and an eighth of
    C flows back into A. There are 150 liters in all. After a long time, the levels stand still.
  reference_answer: A, B and C hold 20, 50 and 80 liters. 10 liters flow through every pipe each hour.
  difficulty: 4
  case_of: juice-in-a-circle
- key: juice-in-a-circle-3
  concept: steady-state
  kind: check
  dimension: application
  solved:
  - When nothing changes any more, the same amount flows through every pipe.
  - Say that this flow is 1. How full does each tank have to be?
  - Then scale it up to the real total.
  parts:
  - kind: number
    ask: Tank C holds how many times as much as tank A, then?
    right: 2
    reply: 'The same flow leaves both: a third of A equals a sixth of C.'
    slips:
    - t: 0.5
      note: 'Turn it around: C drains more slowly, so it has to be fuller.'
  - kind: number
    ask: How many liters are in A?
    right: 30
    reply: The tanks are 3 to 2 to 6. 110 ÷ 11 is 10, times 3.
    slips:
    - t: 36.67
      note: That’s three equal tanks. Then the flows would differ.
  - kind: number
    ask: How many liters flow out of B each hour?
    right: 10
    reply: Half of 20. Just as much flows in.
    slips:
    - t: 20
      note: That’s how much is in B.
  format: steps
  prompt: Juice runs in a circle. Every hour, a third of A flows into B, half of B flows into C, and a sixth of
    C flows back into A. There are 110 liters in all. After a long time, the levels stand still.
  reference_answer: A, B and C hold 30, 20 and 60 liters. 10 liters flow through every pipe each hour.
  difficulty: 4
  case_of: juice-in-a-circle
- key: three-readings
  concept: strongest-direction
  kind: check
  dimension: application
  solved:
  - How much does it change from one reading to the next?
  - By what factor does that change shrink?
  - Add up what’s still to come, or find the level that the gap closes toward.
  parts:
  - kind: number
    ask: By which factor does the gap shrink?
    right: 0.5
    reply: It falls by 40, then by 20. That’s the factor 0.5.
    tolerance: 0.001
    slips:
    - t: 2
      note: It gets smaller, so the factor is below 1.
    - t: 0.78
      note: That compares the levels. Compare the changes.
    - t: 0.86
      note: That compares the levels. Compare the changes.
  - kind: number
    ask: What will you read next?
    right: 110
    reply: The next change is 10.
    slips:
    - t: 100
      note: That takes the same step again. The steps shrink.
  - kind: number
    ask: At which level does it stand still in the end?
    right: 100
    reply: From there, the three gaps are 80, 40 and 20.
    slips:
    - t: 110
      note: That’s only the next reading.
  format: steps
  prompt: A tank’s level settles over time. You check it once every hour. You read 180, then 140, then 120. The
    gap to the final level shrinks by the same factor each time.
  reference_answer: The gaps to 100 are 80, 40 and 20, each 0.5 times the one before.
  difficulty: 4
- key: three-readings-2
  concept: strongest-direction
  kind: check
  dimension: application
  solved:
  - How much does it change from one reading to the next?
  - By what factor does that change shrink?
  - Add up what’s still to come, or find the level that the gap closes toward.
  parts:
  - kind: number
    ask: By which factor does the gap shrink?
    right: 0.1
    reply: It falls by 90, then by 9. That’s the factor 0.1.
    tolerance: 0.001
    slips:
    - t: 10
      note: It gets smaller, so the factor is below 1.
  - kind: number
    ask: What will you read next?
    right: 40.1
    reply: The next change is 0.9.
    slips:
    - t: 32
      note: That takes the same step again. The steps shrink.
  - kind: number
    ask: At which level does it stand still in the end?
    right: 40
    reply: From there, the three gaps are 100, 10 and 1.
    slips:
    - t: 40.1
      note: That’s only the next reading.
  format: steps
  prompt: The strength of a flavor settles, day by day. You read 140, then 50, then 41. The gap to the final level
    shrinks by the same factor each time.
  reference_answer: The gaps to 40 are 100, 10 and 1, each 0.1 times the one before.
  difficulty: 4
  case_of: three-readings
- key: three-readings-3
  concept: strongest-direction
  kind: check
  dimension: application
  solved:
  - How much does it change from one reading to the next?
  - By what factor does that change shrink?
  - Add up what’s still to come, or find the level that the gap closes toward.
  parts:
  - kind: number
    ask: By which factor does the gap shrink?
    right: 0.25
    reply: It rises by 48, then by 12. That’s the factor 0.25.
    tolerance: 0.001
    slips:
    - t: 4
      note: It gets smaller, so the factor is below 1.
  - kind: number
    ask: What will you read next?
    right: 89
    reply: The next change is 3.
    slips:
    - t: 98
      note: That takes the same step again. The steps shrink.
  - kind: number
    ask: At which level does it stand still in the end?
    right: 90
    reply: From there, the three gaps are 64, 16 and 4.
    slips:
    - t: 89
      note: That’s only the next reading.
  format: steps
  prompt: A tank fills up and settles, hour by hour. You read 26, then 74, then 86. The gap to the final level shrinks
    by the same factor each time.
  reference_answer: The gaps to 90 are 64, 16 and 4, each 0.25 times the one before.
  difficulty: 4
  case_of: three-readings
- key: the-factorys-program
  concept: steady-state
  kind: check
  dimension: application
  code:
  - M = np.array([[0.9, 0.2], [0.1, 0.8]])
  - vals, vecs = np.linalg.eig(M)
  - kept = vecs[:, np.argmax(vals)]
  - mix = 60 * kept / kept.sum()
  solved:
  - Which column belongs to the eigenvalue 1?
  - What does the last line do to an arrow like [−0.4, −0.9]?
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 0
    miss: It’s all in order this time. Check each line against the goal.
    reply: Nothing’s wrong here.
  - kind: choice
    ask: NumPy hands back both numbers with a minus. What happens to `mix`?
    right:
    - It’s right anyway
    wrong:
    - t: Both amounts come out below 0
      note: Divide −0.4 by a sum of −1.3. What’s the sign?
    - t: It’s 0 liters in both tanks
      note: Dividing by the sum gives shares that add up to 1.
    reply: Their sum has a minus as well, so the two cancel out.
  - kind: number
    ask: 'The balance: a tenth of the left tank flows right each hour, and a fifth of the right one flows left.
      What’s the **left** number of `mix`?'
    right: 40
    reply: A tenth of 40 is 4, and a fifth of 20 is 4.
    slips:
    - t: 20
      note: That’s the right tank. It drains faster, so it holds less.
    - t: 30
      note: Then 3 would leave and 6 would come.
  format: steps
  prompt: '`mix` should be the split of 60 liters that stays the same every hour. NumPy may hand back an eigenvector
    with a minus on both numbers.'
  reference_answer: Nothing’s wrong. `argmax` finds the eigenvalue 1, `[:, …]` takes its column, and dividing by
    the sum removes the sign and the size.
  difficulty: 4
- key: the-factorys-program-2
  concept: steady-state
  kind: check
  dimension: application
  code:
  - M = np.array([[0.8, 0.1], [0.2, 0.9]])
  - day = np.linalg.matrix_power(M, 24)
  - later = np.array([30, 0]) @ day
  solved:
  - How many liters are there in all? How many does the program end up with?
  - On which side of a table does the list go that it works on?
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 3
    miss: 'The table is fine: each column adds up to 1. And line 2 runs it 24 times.'
    reply: With the list on the left, each **column** of `day` gets multiplied, and those aren’t the flows into
      one tank.
  - kind: fix
    ask: Fix it.
    text: later = {{day @ np.array([30, 0])}}
    tiles:
    - t: np.array([30, 0]) * day
      note: That multiplies number by number and gives a table.
    - t: day + np.array([30, 0])
      note: That adds 30 to a column of shares.
    reply: Now the start goes through all 24 steps, and all 30 liters are still there.
    typed:
    - later = np.dot(day, np.array([30, 0]))
    - later = day.dot(np.array([30, 0]))
    - later = 30 * day[:, 0]
    - later = np.array([30, 0]) @ day.T
    slips:
    - t: later = np.array([0, 30]) @ day
      note: Another start, and the list is still on the left.
    - t: later = np.array([30, 0]) @ M
      note: That’s one step only, and the list is still on the left.
  - kind: number
    ask: With the fix, the levels have practically settled. How many liters are in the **second** tank?
    right: 20
    reply: '0.2 of the first has to equal 0.1 of the second: 10 and 20.'
    slips:
    - t: 10
      note: That’s the first tank. It drains faster, so it holds less.
    - t: 15
      note: Then 3 would flow one way and 1.5 the other.
  format: steps
  prompt: '`later` should be the levels after 24 hours. The program says about 10 and 10, and no tank leaks.'
  reference_answer: A list goes on the right of the matrix that works on it. Then the 30 liters settle at 10 and
    20.
  difficulty: 4
  case_of: the-factorys-program
- key: the-factorys-program-3
  concept: steady-state
  kind: check
  dimension: application
  code:
  - M = np.array([[0.8, 0.1], [0.2, 0.9]])
  - vals = np.linalg.eig(M)[0]
  - speed = max(abs(vals))
  solved:
  - Which eigenvalue belongs to the levels that stay?
  - Which one belongs to the gap?
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 3
    miss: 'The table is fine, and so are its eigenvalues: 1 and 0.7. Which one does the program use?'
    reply: The largest one is always 1. The gap goes with the other one.
  - kind: fix
    ask: Fix it.
    text: speed = {{min(abs(vals))}}
    tiles:
    - t: sum(vals)
      note: That’s 1.7, the sum of the diagonal.
    - t: vals[0]
      note: NumPy promises no order. This may be either one.
    reply: 'That’s 0.7: after an hour, 70% of the gap is still open.'
    typed:
    - speed = np.min(np.abs(vals))
    - speed = np.abs(vals).min()
    - speed = abs(vals).min()
    slips:
    - t: speed = min(abs(vals)) / 2
      note: Nothing in this system halves it.
  - kind: number
    ask: The gap is 100 liters now. How large is it after **2** hours?
    right: 49
    reply: 0.7 × 0.7 × 100.
    slips:
    - t: 70
      note: That’s after one hour.
    - t: 40
      note: It loses 30% of what’s left each time, not 30 liters.
  format: steps
  prompt: '`speed` should say how much of the gap is still open after one hour. It says 1, as if nothing ever settled.'
  reference_answer: The eigenvalue 1 belongs to the levels that stay. The other one, 0.7, says how fast the gap
    closes.
  difficulty: 4
  case_of: the-factorys-program
- key: the-engineers-promise
  concept: claim-and-evidence
  kind: check
  dimension: application
  solved:
  - Work out a few hours by hand.
  - Try the most extreme start you can think of.
  - Then judge the sentence.
  parts:
  - kind: number
    ask: How much is in the left tank after 1 hour?
    right: 10
    reply: It got everything from the right one.
    slips:
    - t: 20
      note: Everything goes over, not half of the difference.
  - kind: number
    ask: And after 7 hours?
    right: 10
    reply: Odd hours 10, even hours 30.
    slips:
    - t: 30
      note: That’s for even hours.
  - kind: choice
    ask: Is the engineer right?
    right:
    - No, it swings forever
    wrong:
    - t: Yes, everything settles in the end
      note: Only parts with a factor below 1 fade.
    - t: Yes, at 20 and 20
      note: 20 and 20 would stay put. This start never gets there.
    reply: One eigenvalue is −1. That part flips every hour and never shrinks.
  format: steps
  prompt: 'Two tanks swap **all** their juice every hour. The left one starts with 30 liters, the right one with
    10. The engineer says: “Give it a day or two, and the levels settle.”'
  reference_answer: The levels go 30, 10, 30, 10. The eigenvalue −1 never fades, so the promise is false.
  difficulty: 4
- key: the-engineers-promise-2
  concept: claim-and-evidence
  kind: check
  dimension: application
  solved:
  - Work out a few hours by hand.
  - Try the most extreme start you can think of.
  - Then judge the sentence.
  parts:
  - kind: number
    ask: All 40 start on the left. How much is on the left after 1 hour?
    right: 20
    reply: Half of 40 stays, and nothing comes over.
    slips:
    - t: 40
      note: Half of it flows over.
  - kind: number
    ask: All 40 start on the **right**. How much is on the left after 1 hour?
    right: 20
    reply: Half of 40 comes over.
    slips:
    - t: 0
      note: Half of the right tank flows left.
  - kind: choice
    ask: Is the engineer right?
    right:
    - Yes, every start ends at 20 and 20
    wrong:
    - t: No, the first start is ahead
      note: After an hour, both look the same.
    - t: Only for these two starts
      note: Every start is a mix of these two.
    reply: Whatever the start, half of all the juice ends up on the left. The other eigenvalue is 0.
  format: steps
  prompt: 'Every hour, half of the left tank flows right, and half of the right one flows left. There are 40 liters
    in all. The engineer says: “It doesn’t matter where the juice starts.”'
  reference_answer: Both extreme starts give 20 and 20 after one hour, and every other start is a mix of them.
  difficulty: 4
  case_of: the-engineers-promise
- key: the-engineers-promise-3
  concept: claim-and-evidence
  kind: check
  dimension: application
  solved:
  - Work out a few hours by hand.
  - Try the most extreme start you can think of.
  - Then judge the sentence.
  parts:
  - kind: number
    ask: How many liters are left after 1 hour?
    right: 900
    reply: A tenth of 1,000 is gone.
    slips:
    - t: 990
      note: 10% of 1,000 is 100.
  - kind: number
    ask: And after 3 hours?
    right: 729
    reply: 900, 810, 729. Each hour loses a tenth of what’s left.
    slips:
    - t: 700
      note: The leak takes a tenth of what’s left, not of the start.
    - t: 810
      note: That’s after 2 hours.
  - kind: choice
    ask: Is the engineer right?
    right:
    - No, it all drains away
    wrong:
    - t: Yes, the leak gets smaller and smaller
      note: It does, and so does the juice. Nothing stops it.
    - t: Yes, at half and half
      note: The split may settle. The amount never does.
    reply: The largest eigenvalue is 0.9, below 1. So everything fades.
  format: steps
  prompt: 'Two tanks swap some juice every hour, and a small leak loses 10% of all of it. There are 1,000 liters.
    The engineer says: “The levels will settle somewhere above zero.”'
  reference_answer: The columns add up to 0.9, so the total shrinks by a tenth each hour, and nothing is left in
    the end.
  difficulty: 4
  case_of: the-engineers-promise
- key: what-would-you-work-out
  concept: strongest-direction
  kind: check
  dimension: application
  groups:
    The eigenvector for 1:
    - How full are the tanks once they stand still?
    The second eigenvalue:
    - How long until they stand still?
    - Two designs settle at the same levels. Which one does it sooner?
    The largest eigenvalue:
    - Will the total grow, shrink or stay?
    - Could this loop ever overflow by itself?
  replies:
  - piece: How long until they stand still?
    note: The slowest part that fades decides how long it takes.
  - piece: Could this loop ever overflow by itself?
    note: Above 1, the total grows without end.
  format: sort
  prompt: Five questions from the factory floor. What would you work out for each?
  reference_answer: Where it settles, how fast, and whether it settles at all.
  difficulty: 3
- key: what-would-you-work-out-2
  concept: strongest-direction
  kind: check
  dimension: application
  groups:
    The eigenvector for 1:
    - Which split of the juice does one more hour leave alone?
    - Which tank ends up the fullest?
    The second eigenvalue:
    - Is an hour of waiting enough, or do we need a day?
    The largest eigenvalue:
    - Is there a leak somewhere, or does all the juice stay?
    - Do we end up with more juice every hour, or with less?
  replies:
  - piece: Is there a leak somewhere, or does all the juice stay?
    note: A leak pushes it below 1.
  - piece: Is an hour of waiting enough, or do we need a day?
    note: The slowest part that fades decides how long it takes.
  format: sort
  prompt: The night shift left five questions. What would you work out for each?
  reference_answer: Where it settles, how fast, and whether it settles at all.
  difficulty: 3
  case_of: what-would-you-work-out
- key: what-would-you-work-out-3
  concept: strongest-direction
  kind: check
  dimension: application
  groups:
    The eigenvector for 1:
    - Which tank should we build the largest?
    The second eigenvalue:
    - After a spill, how soon are we back to normal?
    - Is there still a trace of yesterday’s mistake in the levels?
    The largest eigenvalue:
    - If nobody touches anything for a year, is there any juice left?
  replies:
  - piece: Is there still a trace of yesterday’s mistake in the levels?
    note: A mistake is a part that fades. How much is left depends on its factor.
  format: sort
  prompt: The new plant asks for advice. What would you work out for each question?
  reference_answer: Where it settles, how fast, and whether it settles at all.
  difficulty: 3
  case_of: what-would-you-work-out
- key: steps-to-get-big
  concept: eigenvectors-and-eigenvalues
  kind: end_check
  stage: apply
  dimension: application
  answer: 5
  tolerance: 0
  format: numeric
  prompt: An arrow [1, 0] is tripled with every run. After how many runs is it longer than 200?
  reference_answer: 3, 9, 27, 81, 243.
  difficulty: 2
- key: mirror-line
  concept: eigenvectors-and-eigenvalues
  kind: end_check
  stage: apply
  dimension: application
  answer: -1
  tolerance: 0
  format: numeric
  prompt: A mirror lies along a line. Arrows on the line stay as they are. What’s the eigenvalue of an arrow that
    points straight at the mirror?
  reference_answer: It comes back turned around and just as long.
  difficulty: 2
- key: one-more-stretch
  concept: eigenvectors-and-eigenvalues
  kind: end_check
  stage: apply
  dimension: application
  answer: 20
  tolerance: 0
  format: numeric
  prompt: A stretches v by 4. What does A @ A + A stretch v by?
  reference_answer: 16 from two runs and 4 from one.
  difficulty: 2
- key: half-turn
  concept: eigenvectors-and-eigenvalues
  kind: end_check
  stage: apply
  dimension: application
  answer: -1
  tolerance: 0
  format: numeric
  prompt: A half turn sends every arrow to the opposite side. So every arrow is an eigenvector. What’s the eigenvalue?
  reference_answer: Same line, same length, other way.
  difficulty: 2
- key: gym-members
  concept: steady-state
  kind: end_check
  stage: apply
  dimension: application
  answer: 400
  tolerance: 0
  format: numeric
  prompt: A gym loses 5% of its members every month and signs up 20 new ones. At how many members does it stand
    still?
  reference_answer: 5% of 400 is 20.
  difficulty: 2
- key: lights-on
  concept: steady-state
  kind: end_check
  stage: apply
  dimension: application
  answer: 20
  tolerance: 0
  format: numeric
  prompt: Each hour, 1 of 2 lit windows goes dark, and 1 of 6 dark ones lights up. The house has 80 windows. How
    many are **lit** in the long run?
  reference_answer: Half of 20 is 10, and a sixth of 60 is 10.
  difficulty: 2
- key: medicine-level
  concept: steady-state
  kind: end_check
  stage: apply
  dimension: application
  answer: 80
  tolerance: 0
  format: numeric
  prompt: Overnight your body clears half of what’s in it. Each morning you drink 40 milligrams of caffeine. How
    much is in you right **after** the morning cup, in the long run?
  reference_answer: Half of 80 is 40, and the cup brings it back to 80.
  difficulty: 2
- key: two-parks
  concept: steady-state
  kind: end_check
  stage: apply
  dimension: application
  answer: 20
  tolerance: 0
  format: numeric
  prompt: Every day, half of the ducks at the lake fly to the river, and all the ducks at the river fly to the lake.
    There are 30. How many are at the **lake** when it settles?
  reference_answer: 10 leave the lake and 10 come.
  difficulty: 2
- key: from-both-to-area
  concept: finding-eigenvalues
  kind: end_check
  stage: apply
  dimension: application
  answer: 14
  tolerance: 0
  format: numeric
  prompt: A machine has the eigenvalues 2 and 7. By how much does it multiply every area?
  reference_answer: The two multiply to the determinant.
  difficulty: 2
- key: equal-on-the-diagonal
  concept: finding-eigenvalues
  kind: end_check
  stage: apply
  dimension: application
  answer: 1
  tolerance: 0
  format: numeric
  prompt: A machine has the eigenvalues 5 and −3, and the two numbers on its diagonal are equal. What are they?
  reference_answer: They add up to 5 − 3 = 2.
  difficulty: 2
- key: one-value-given
  concept: finding-eigenvalues
  kind: end_check
  stage: apply
  dimension: application
  answer: 28
  tolerance: 0
  format: numeric
  prompt: A sends [1, 0] to [4, 0] and [1, 1] to [7, 7]. What’s its determinant?
  reference_answer: The eigenvalues are 4 and 7.
  difficulty: 2
- key: how-much-to-take-off
  concept: finding-eigenvalues
  kind: end_check
  stage: apply
  dimension: application
  answer: 4
  tolerance: 0
  format: numeric
  prompt: '[[9, 0], [0, 4]] should become flat. You take the same number off both diagonal numbers. What’s the **smallest**
    one that works?'
  reference_answer: 4 or 9 makes a 0 on the diagonal.
  difficulty: 2
- key: areas-three-times-over
  concept: repeated-matrix-steps
  kind: end_check
  stage: apply
  dimension: application
  answer: 1000
  tolerance: 0
  format: numeric
  prompt: A stretches one direction by 2 and another by 5. By how much does it multiply areas after 3 runs?
  reference_answer: 10 times with each run.
  difficulty: 2
- key: back-in-time
  concept: repeated-matrix-steps
  kind: end_check
  stage: apply
  dimension: application
  answer: 27
  tolerance: 0
  format: numeric
  prompt: A rumor triples every day. On day 6, 729 people know it. How many knew it on day **3**?
  reference_answer: Three days back means dividing by 3 three times.
  difficulty: 2
- key: one-part-vanishes
  concept: repeated-matrix-steps
  kind: end_check
  stage: apply
  dimension: application
  answer: 18
  tolerance: 0
  format: numeric
  prompt: A mix is 5 u and 2 w. Each run multiplies u by 0 and w by 3. How many **w** are there after 2 runs?
  reference_answer: 2 × 3 × 3. The other part is gone after the first run.
  difficulty: 2
- key: find-the-step
  concept: repeated-matrix-steps
  kind: end_check
  stage: apply
  dimension: application
  answer: 2
  tolerance: 0
  format: numeric
  prompt: After 4 equal steps, a part is 16 times as long as before, and it never flipped. By how much does one
    step stretch it?
  reference_answer: 2 × 2 × 2 × 2 = 16.
  difficulty: 2
- key: race-to-thirty-two
  concept: strongest-direction
  kind: end_check
  stage: apply
  dimension: application
  answer: 5
  tolerance: 0
  format: numeric
  prompt: Two parts start out equal. One has the eigenvalue 4, the other has 2. After how many steps is the first
    32 times as large?
  reference_answer: The gap doubles with each step.
  difficulty: 2
- key: ignore-the-sign
  concept: strongest-direction
  kind: end_check
  stage: apply
  dimension: application
  answer: 400
  tolerance: 0
  format: numeric
  prompt: A machine has the eigenvalues 10, −20 and 3. How many times as long does the winning part get with **two**
    runs?
  reference_answer: −20 is the largest in size, and −20 × −20 = 400.
  difficulty: 2
- key: closing-the-gap
  concept: strongest-direction
  kind: end_check
  stage: apply
  dimension: application
  answer: 3
  tolerance: 0
  format: numeric
  prompt: Each step leaves a tenth of the gap. It’s 5,000 now. After how many steps is it 5?
  reference_answer: 500, 50, 5.
  difficulty: 2
- key: small-town-big-town
  concept: strongest-direction
  kind: end_check
  stage: apply
  dimension: application
  answer: 3
  tolerance: 0
  format: numeric
  prompt: One town has 3 shops and doubles them every year. Another has 1 and triples them. After how many years
    does the second have more for the first time?
  reference_answer: 6 and 3, 12 and 9, 24 and 27.
  difficulty: 2
---
## New problems, no labels {#checkpoint}
<!-- locator: Idea 1 -->
<!-- concept: eigenvectors-and-eigenvalues -->
<!-- short -->

You run a juice factory now. Mixes are lists of liters, and every machine, pipe and pump is a matrix.

Ten new problems, and nobody tells you which idea to use. Grab some paper, work it out and enter the answer. Miss one and it comes back with new numbers.

<!-- task: the-taste-that-stays -->

<!-- task: two-tanks-and-a-pipe -->

<!-- task: the-smudged-label -->

<!-- task: juice-in-a-circle -->

<!-- task: when-does-it-spill -->

<!-- task: what-would-you-work-out -->

<!-- task: the-factorys-program -->

<!-- task: three-readings -->

<!-- task: half-a-machine -->

<!-- task: the-engineers-promise -->

### Unit done
You found the mix that keeps its taste, built half a machine, and saw where the juice settles and how soon.

Next unit: a hundred ratings, two numbers for a taste, and **no taste fits them all**. Which one is closest?

## The unit on one page {#full-checkpoint}
<!-- locator: Full text -->

- **An eigenvector keeps its direction.** Its eigenvalue says how much it’s stretched. A minus points it back along the same line.
- **To find them,** take k off the diagonal. If what’s left is flat, k is an eigenvalue. For a 2 by 2 matrix, the two add up to the diagonal and multiply to the determinant.
- **Many steps at once:** split the start into eigenvector parts, multiply each part by its eigenvalue once for every step, add them up.
- **A = P D P⁻¹:** onto the eigenvector axes, stretch, and back. It needs enough eigenvector directions.
- **A steady state** is the eigenvector for 1: as much comes as goes. Shares in a column add up to 1.
- **The largest eigenvalue wins,** minus signs ignored. The next largest says how fast. At −1, a part swings forever.
- **In NumPy,** eigenvectors are columns, they come in no special order, and `**` isn’t a matrix step.
- **Good evidence** would look different if you were wrong. For a forecast, check the total, one step by hand, and whether the other part is really gone.
