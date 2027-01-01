---
slug: checkpoint-mixing-paint
title: 'Checkpoint: mixing paint'
objectives:
- Solve new problems with every idea of the unit
- Pick the right idea when nobody tells you which one it is
- Work the answer out by hand and check it
concepts:
- solution-sets
- row-reduction
- matrix-rank
- unseen-change
- change-of-basis
exercises:
- key: the-price-of-a-jar
  concept: row-reduction
  kind: check
  dimension: application
  solved:
  - Write one line for each sentence.
  - What happens when you add lines up, or take one from another?
  parts:
  - kind: number
    ask: 'First: what do one Plum and one Moss cost together?'
    right: 5
    reply: 'Add the two bills: three of each cost 15.'
    slips:
    - t: 15
      note: That’s three of each.
    - t: 7
      note: That bill has a second Plum in it.
  - kind: number
    ask: So what does a Plum jar cost?
    right: 2
    reply: 'The first bill is one more Plum than that: 7 − 5 = 2.'
    slips:
    - t: 3
      note: 'That’s Moss: 8 − 5.'
  - kind: number
    ask: And a Moss jar?
    right: 3
    reply: '5 − 2 = 3. Check: 2 × 2 + 3 = 7.'
    slips:
    - t: 2
      note: That’s Plum.
  format: steps
  prompt: Two Plum jars and one Moss jar cost 7 dollars. One Plum jar and two Moss jars cost 8. All Plum jars cost
    the same, and so do all Moss jars.
  reference_answer: Three of each cost 15, so one of each costs 5. Plum is 7 − 5 = 2, and Moss is 8 − 5 = 3.
  difficulty: 3
- key: the-price-of-a-jar-2
  concept: row-reduction
  kind: check
  dimension: application
  solved:
  - Write one line for each sentence.
  - What happens when you add lines up, or take one from another?
  parts:
  - kind: number
    ask: How much is in the can in all?
    right: 9
    reply: 'Add all three lines: every color is in there twice, so 18 is double.'
    slips:
    - t: 18
      note: Every color is counted twice in there.
    - t: 6
      note: Three different pairs don’t average out to the whole.
  - kind: number
    ask: How much white is that?
    right: 4
    reply: 9 in all, and red and blue are 5 of it.
    slips:
    - t: 2
      note: 'That’s red: 9 − 7.'
    - t: 3
      note: 'That’s blue: 9 − 6.'
  - kind: number
    ask: And how much red?
    right: 2
    reply: '9 − 7 = 2. Check: 2 + 4 = 6.'
    slips:
    - t: 3
      note: 'That’s blue: 9 − 6.'
  format: steps
  prompt: A can holds red, blue and white. Red and blue make 5 liters, blue and white make 7, red and white make
    6.
  reference_answer: All three together are 18 ÷ 2 = 9 liters. White is 9 − 5 = 4, red is 9 − 7 = 2 and blue is 9
    − 6 = 3.
  difficulty: 3
  case_of: the-price-of-a-jar
- key: the-price-of-a-jar-3
  concept: row-reduction
  kind: check
  dimension: application
  solved:
  - Call red x. What are blue and white, then?
  - All three add up to 18.
  parts:
  - kind: number
    ask: How many kilos of red?
    right: 3
    reply: x + 2x + 2x + 3 = 18, so 5x = 15.
    slips:
    - t: 6
      note: That’s blue.
    - t: 3.6
      note: Take the extra 3 kilos away before you divide by 5.
  - kind: number
    ask: And white?
    right: 9
    reply: Blue is 6, and white is 3 more.
    slips:
    - t: 6
      note: That’s blue.
  - kind: choice
    ask: Suppose the note about the weight gets lost. How many mixes fit then?
    right:
    - Endlessly many
    wrong:
    - t: Still just one
      note: 'Try red 1: blue 2, white 5. Try red 2: blue 4, white 7.'
    - t: None
      note: The mix you found still fits.
    reply: 'Three unknowns and two facts: any amount of red works.'
  format: steps
  prompt: A mix weighs 18 kilos. It has twice as much blue as red, and 3 kilos more white than blue. There’s nothing
    else in it.
  reference_answer: Red is 3, blue is 6 and white is 9. Without the weight, two facts are left for three unknowns.
  difficulty: 3
  case_of: the-price-of-a-jar
- key: the-third-order
  concept: last-row-says
  kind: check
  dimension: application
  solved:
  - Can you build the third line from the first two?
  - If so, its result has to be built the same way.
  parts:
  - kind: number
    ask: What does the third order have to cost, going by the first two?
    right: 35
    reply: 'It’s the first order twice and the second once: 22 + 13 = 35.'
    slips:
    - t: 37
      note: That’s what the bill says. What should it say?
    - t: 24
      note: That’s each order once. The third has 5 Sky in it.
  - kind: choice
    ask: It says 37. How many pairs of prices fit all three orders?
    right:
    - None
    wrong:
    - t: One
      note: One pair fits the first two, and it gives 35.
    - t: Endlessly many
      note: The first two orders already pin down both prices.
    reply: The first two say 35. 35 and 37 can’t both be true.
  format: steps
  prompt: Three orders of paint. 1 Rose and 2 Sky cost 11 dollars. 2 Rose and 1 Sky cost 13. 4 Rose and 5 Sky cost
    37.
  reference_answer: The third order has to cost 35. The first two say 35. 35 and 37 can’t both be true.
  difficulty: 3
- key: the-third-order-2
  concept: last-row-says
  kind: check
  dimension: application
  solved:
  - Can you build the third line from the first two?
  - If so, its result has to be built the same way.
  parts:
  - kind: number
    ask: What does the third order have to cost, going by the first two?
    right: 33
    reply: 'It’s the first order twice and the second once: 26 + 7 = 33.'
    slips:
    - t: 20
      note: That’s each order once. The third has 7 Sky in it.
  - kind: choice
    ask: It says 33. How many pairs of prices fit all three orders?
    right:
    - One
    wrong:
    - t: None
      note: 'Nothing clashes here: 33 is just what the first two say.'
    - t: Endlessly many
      note: The third order adds nothing, but the first two are enough.
    reply: The third order agrees, and the first two pin both prices down.
  format: steps
  prompt: Three orders of paint. 1 Rose and 3 Sky cost 13 dollars. 1 Rose and 1 Sky cost 7. 3 Rose and 7 Sky cost
    33.
  reference_answer: The third order has to cost 33. The third order agrees, and the first two pin both prices down.
  difficulty: 3
  case_of: the-third-order
- key: the-third-order-3
  concept: last-row-says
  kind: check
  dimension: application
  solved:
  - Can you build the third line from the first two?
  - If so, its result has to be built the same way.
  parts:
  - kind: number
    ask: What does the third order have to cost, going by the first two?
    right: 6
    reply: 'It’s the second order less the first: 18 − 12 = 6.'
    slips:
    - t: 30
      note: That’s both orders together. This one is what lies between them.
  - kind: choice
    ask: It says 6. How many pairs of prices fit all three orders?
    right:
    - Endlessly many
    wrong:
    - t: One
      note: Try Rose 2 and Sky 2, then Rose 4 and Sky 1. Both fit.
    - t: None
      note: Nothing clashes. All three say the same thing.
    reply: Each order is only more of 1 Rose and 2 Sky for 6 dollars.
  format: steps
  prompt: Three orders of paint. 2 Rose and 4 Sky cost 12 dollars. 3 Rose and 6 Sky cost 18. 1 Rose and 2 Sky cost
    6.
  reference_answer: The third order has to cost 6. Each order is only more of 1 Rose and 2 Sky for 6 dollars.
  difficulty: 3
  case_of: the-third-order
- key: nobody-at-the-scanner-notices
  concept: unseen-change
  kind: check
  dimension: application
  solved:
  - Both readings have to stay the same.
  - Start with the color that you know, and use the reading where only one other is missing.
  parts:
  - kind: number
    ask: How much blue do you add? Use a minus to take some out.
    right: -2
    reply: White raises the second reading by 2, so 2 liters of blue have to go.
    slips:
    - t: 2
      note: Then the second reading goes up by 4.
    - t: -1
      note: White counts twice in the second reading.
  - kind: number
    ask: And how much red?
    right: 2
    reply: The first reading lost 2 with the blue. Red puts them back.
    slips:
    - t: -2
      note: Blue took 2 out of the first reading already. Put them back.
    - t: 0
      note: Without red, the first reading drops by 2.
  - kind: number
    ask: A paint has 3 red, 4 blue and 1 white. Another one gives the same readings and has no blue. How much **white**
      is in it?
    right: 3
    reply: 'Blue has to drop by 4, so it’s that change twice: 1 + 2.'
    slips:
    - t: 2
      note: That’s the change done once. It still leaves 2 blue.
    - t: 1
      note: White has to change as well, or the second reading does.
  format: steps
  prompt: 'A scanner turns a paint into two readings: red + blue, and blue + 2 × white. You pour in 1 liter of white
    and want both readings to stay the same.'
  reference_answer: The change [2, −2, 1] is never noticed. Twice of it turns [3, 4, 1] into [7, 0, 3].
  difficulty: 4
- key: nobody-at-the-scanner-notices-2
  concept: unseen-change
  kind: check
  dimension: application
  solved:
  - Both readings have to stay the same.
  - Start with the color that you know, and use the reading where only one other is missing.
  parts:
  - kind: number
    ask: How much red do you add? Use a minus to take some out.
    right: -3
    reply: White raises the first reading by 3, so 3 liters of red have to go.
    slips:
    - t: 3
      note: Then the first reading goes up by 6.
    - t: -1
      note: White counts three times in the first reading.
  - kind: number
    ask: And how much blue?
    right: 2
    reply: 'Second reading: −3 from red, 1 from white. Blue makes up for 2.'
    slips:
    - t: 3
      note: White already makes up for 1 of the 3.
    - t: -2
      note: The second reading has dropped. Put something in.
  - kind: number
    ask: A paint has 6 red, 1 blue and no white. Another one gives the same readings and has no red. How much **blue**
      is in it?
    right: 5
    reply: 'Red has to drop by 6, so it’s that change twice: 1 + 4.'
    slips:
    - t: 3
      note: That’s the change done once. It still leaves 3 red.
    - t: 7
      note: That’s the total. Some of it is white.
  format: steps
  prompt: 'A scanner turns a paint into two readings: red + 3 × white, and red + blue + white. You pour in 1 liter
    of white and want both readings to stay the same.'
  reference_answer: The change [−3, 2, 1] is never noticed. Twice of it turns [6, 1, 0] into [0, 5, 2].
  difficulty: 4
  case_of: nobody-at-the-scanner-notices
- key: nobody-at-the-scanner-notices-3
  concept: unseen-change
  kind: check
  dimension: application
  solved:
  - Both readings have to stay the same.
  - Start with the color that you know, and use the reading where only one other is missing.
  parts:
  - kind: number
    ask: How much blue do you add? Use a minus to take some out.
    right: -2
    reply: Red raises the first reading by 2, so 2 liters of blue have to go.
    slips:
    - t: 2
      note: Then the first reading goes up by 4.
    - t: -1
      note: Red counts twice in the first reading.
  - kind: number
    ask: And how much white?
    right: -1
    reply: Red raised the second reading by 1. White takes it back.
    slips:
    - t: 1
      note: Then the second reading goes up by 2.
  - kind: number
    ask: A paint has no red, 5 blue and 4 white. Another one gives the same readings and has only 1 blue. How much
      **white** is in it?
    right: 2
    reply: 'Blue has to drop by 4, so it’s that change twice: 4 − 2.'
    slips:
    - t: 3
      note: That’s the change done once. It still leaves 3 blue.
    - t: 0
      note: White drops by 1 each time, and you do it twice.
  format: steps
  prompt: 'A scanner turns a paint into two readings: 2 × red + blue, and red + white. You pour in 1 liter of red
    and want both readings to stay the same.'
  reference_answer: The change [1, −2, −1] is never noticed. Twice of it turns [0, 5, 4] into [2, 1, 2].
  difficulty: 4
  case_of: nobody-at-the-scanner-notices
- key: one-more-reading
  concept: matrix-rank
  kind: check
  dimension: application
  solved:
  - Go through the readings one by one. Is this one a mix of those before it?
  - Count the ones that aren’t. Then compare with the number of colors.
  parts:
  - kind: number
    ask: How many of the three readings really say something new?
    right: 2
    reply: The third one is the first two added up.
    slips:
    - t: 3
      note: One of them can be mixed from the other two.
    - t: 1
      note: They don’t all say the same thing.
  - kind: number
    ask: How many separate changes does the scanner miss?
    right: 1
    reply: 3 colors go in, and 2 directions come out.
    slips:
    - t: 0
      note: Then you could work out every paint. Try to change one without being noticed.
  - kind: choice
    ask: You can add one more reading. Which one tells you everything?
    right:
    - White alone
    wrong:
    - t: Red − white
      note: That’s the first reading less the second. You have it already.
    - t: 2 × red + 2 × blue
      note: That’s the first reading, doubled.
    reply: Then blue follows from the second reading, and red from the first.
  format: steps
  prompt: 'A scanner gives three readings of a paint made of red, blue and white: red + blue, blue + white, and
    red + 2 × blue + white. You want to know what’s in the paint.'
  reference_answer: The third one is the first two added up. So the rank is 2. Then blue follows from the second
    reading, and red from the first.
  difficulty: 3
- key: one-more-reading-2
  concept: matrix-rank
  kind: check
  dimension: application
  solved:
  - Go through the readings one by one. Is this one a mix of those before it?
  - Count the ones that aren’t. Then compare with the number of colors.
  parts:
  - kind: number
    ask: How many of the three readings really say something new?
    right: 2
    reply: The second one is the other two added up.
    slips:
    - t: 3
      note: One of them can be mixed from the other two.
    - t: 1
      note: They don’t all say the same thing.
  - kind: number
    ask: How many separate changes does the scanner miss?
    right: 1
    reply: 3 colors go in, and 2 directions come out.
    slips:
    - t: 0
      note: Then you could work out every paint. Try to change one without being noticed.
  - kind: choice
    ask: You can add one more reading. Which one tells you everything?
    right:
    - Red + white
    wrong:
    - t: Red − blue
      note: Nothing in it depends on white.
    - t: 3 × red + 2 × blue
      note: A new mix of the old ones. White is still missing.
    reply: Until now, nothing depended on white. Take the red away, and there it is.
  format: steps
  prompt: 'A scanner gives three readings of a paint made of red, blue and white: red, red + blue, and blue. You
    want to know what’s in the paint.'
  reference_answer: The second one is the other two added up. So the rank is 2. Until now, nothing depended on white.
    Take the red away, and there it is.
  difficulty: 3
  case_of: one-more-reading
- key: one-more-reading-3
  concept: matrix-rank
  kind: check
  dimension: application
  solved:
  - Go through the readings one by one. Is this one a mix of those before it?
  - Count the ones that aren’t. Then compare with the number of colors.
  parts:
  - kind: number
    ask: How many of the three readings really say something new?
    right: 2
    reply: The second one is the first one, doubled.
    slips:
    - t: 3
      note: One of them can be mixed from the other two.
    - t: 1
      note: They don’t all say the same thing.
  - kind: number
    ask: How many separate changes does the scanner miss?
    right: 1
    reply: 3 colors go in, and 2 directions come out.
    slips:
    - t: 0
      note: Then you could work out every paint. Try to change one without being noticed.
  - kind: choice
    ask: You can add one more reading. Which one tells you everything?
    right:
    - Blue − white
    wrong:
    - t: Blue + white
      note: That’s the first reading less the red one.
    - t: 3 × red + blue + white
      note: That’s the first reading and two times the red one.
    reply: You know blue + white already. With blue − white, you get each of them.
  format: steps
  prompt: 'A scanner gives three readings of a paint made of red, blue and white: red + blue + white, twice that,
    and red. You want to know what’s in the paint.'
  reference_answer: The second one is the first one, doubled. So the rank is 2. You know blue + white already. With
    blue − white, you get each of them.
  difficulty: 3
  case_of: one-more-reading
- key: the-other-shops-jars
  concept: change-of-basis
  kind: check
  dimension: application
  solved:
  - Go through plain red and blue first.
  - Then ask which amounts of the other jars give the same red and blue.
  parts:
  - kind: number
    ask: How many liters of red is that?
    right: 5
    reply: 1 × 2 + 3 × 1 = 5.
    slips:
    - t: 3
      note: That’s the blue.
    - t: 4
      note: That counts jars. How much red is in each?
  - kind: number
    ask: You need the same paint from shop 2. How many jars of Rust?
    right: 4
    reply: The wall is 5 red and 3 blue. One Night takes 1 red and all the blue, and 4 red are left.
    slips:
    - t: 1
      note: That’s Night.
  - kind: number
    ask: And how many of Night?
    right: 1
    reply: Only Night has blue in it, and 3 blue are one jar.
    slips:
    - t: 4
      note: That’s Rust.
  format: steps
  prompt: 'In shop 1, a jar of Brick is 2 red and 0 blue, and a jar of Plum is 1 red and 1 blue. Shop 2 has other
    jars: Rust is 1 red and 0 blue, and Night is 1 red and 3 blue. All in liters. Your wall took 1 Brick and 3 Plum.'
  reference_answer: The wall is 5 red and 3 blue. In shop 2 that’s 4 Rust and 1 Night.
  difficulty: 4
- key: the-other-shops-jars-2
  concept: change-of-basis
  kind: check
  dimension: application
  solved:
  - Go through plain red and blue first.
  - Then ask which amounts of the other jars give the same red and blue.
  parts:
  - kind: number
    ask: How many liters of red is that?
    right: 8
    reply: 2 × 1 + 6 × 1 = 8.
    slips:
    - t: 4
      note: That’s the blue.
  - kind: number
    ask: You need the same paint from shop 2. How many jars of Berry?
    right: 4
    reply: The wall is 8 red and 4 blue. Only Berry has blue, 1 in each jar.
    slips:
    - t: 2
      note: That’s Flame.
  - kind: number
    ask: And how many of Flame?
    right: 2
    reply: 4 Berry bring 4 red. The other 4 are 2 jars of Flame.
    slips:
    - t: 4
      note: That’s Berry.
  format: steps
  prompt: 'In shop 1, a jar of Iris is 1 red and 2 blue, and a jar of Coral is 1 red and 0 blue. Shop 2 has other
    jars: Berry is 1 red and 1 blue, and Flame is 2 red and 0 blue. All in liters. Your wall took 2 Iris and 6 Coral.'
  reference_answer: The wall is 8 red and 4 blue. In shop 2 that’s 4 Berry and 2 Flame.
  difficulty: 4
  case_of: the-other-shops-jars
- key: the-other-shops-jars-3
  concept: change-of-basis
  kind: check
  dimension: application
  solved:
  - Go through plain red and blue first.
  - Then ask which amounts of the other jars give the same red and blue.
  parts:
  - kind: number
    ask: How many liters of red is that?
    right: 6
    reply: 2 × 3 + 1 × 0 = 6.
    slips:
    - t: 4
      note: That’s the blue.
    - t: 3
      note: That counts jars. How much red is in each?
  - kind: number
    ask: You need the same paint from shop 2. How many jars of Mauve?
    right: 4
    reply: The wall is 6 red and 4 blue. Only Mauve has blue, 1 in each jar.
    slips:
    - t: 1
      note: That’s Poppy.
  - kind: number
    ask: And how many of Poppy?
    right: 1
    reply: 4 Mauve bring 4 red. The other 2 are 1 jar of Poppy.
    slips:
    - t: 4
      note: That’s Mauve.
  format: steps
  prompt: 'In shop 1, a jar of Clay is 3 red and 1 blue, and a jar of Lake is 0 red and 2 blue. Shop 2 has other
    jars: Mauve is 1 red and 1 blue, and Poppy is 2 red and 0 blue. All in liters. Your wall took 2 Clay and 1 Lake.'
  reference_answer: The wall is 6 red and 4 blue. In shop 2 that’s 4 Mauve and 1 Poppy.
  difficulty: 4
  case_of: the-other-shops-jars
- key: what-the-painter-wants
  concept: axes-for-the-job
  kind: check
  dimension: application
  solved:
  - Which two numbers does the painter talk about?
  - Work them out, and change only the one that should change.
  - Half the total, plus or minus half the gap, gives the colors back.
  parts:
  - kind: number
    ask: How many liters should be in the bucket then?
    right: 20
    reply: There are 10 now. Twice that is 20.
    slips:
    - t: 10
      note: That’s what’s in it now.
  - kind: number
    ask: How much **red** is that?
    right: 12
    reply: 'The total is 20 and the gap is 4. Half of each: 10 + 2.'
    slips:
    - t: 8
      note: That’s the blue. There’s more red than blue.
    - t: 10
      note: Then there would be no gap.
  - kind: number
    ask: And how much blue?
    right: 8
    reply: '20 − 12 = 8. Check the gap: 12 − 8 = 4.'
  format: steps
  prompt: 'A bucket holds 7 liters of red and 3 of blue. The painter says: “Twice as much paint, please. But red
    should stay just as far ahead of blue as it is now.”'
  reference_answer: On the axes [1, 1] and [1, −1], only one number changes. The bucket needs 12 red and 8 blue.
  difficulty: 4
- key: what-the-painter-wants-2
  concept: axes-for-the-job
  kind: check
  dimension: application
  solved:
  - Which two numbers does the painter talk about?
  - Work them out, and change only the one that should change.
  - Half the total, plus or minus half the gap, gives the colors back.
  parts:
  - kind: number
    ask: How many liters should be in the bucket then?
    right: 14
    reply: There are 14 now. It stays at 14.
  - kind: number
    ask: How much **red** is that?
    right: 11
    reply: 'The total is 14 and the gap is 8. Half of each: 7 + 4.'
    slips:
    - t: 3
      note: That’s the blue. There’s more red than blue.
    - t: 7
      note: Then there would be no gap.
  - kind: number
    ask: And how much blue?
    right: 3
    reply: '14 − 11 = 3. Check the gap: 11 − 3 = 8.'
  format: steps
  prompt: 'A bucket holds 9 liters of red and 5 of blue. The painter says: “Don’t add any paint in all. But I want
    red twice as far ahead of blue.”'
  reference_answer: On the axes [1, 1] and [1, −1], only one number changes. The bucket needs 11 red and 3 blue.
  difficulty: 4
  case_of: what-the-painter-wants
- key: what-the-painter-wants-3
  concept: axes-for-the-job
  kind: check
  dimension: application
  solved:
  - Which two numbers does the painter talk about?
  - Work them out, and change only the one that should change.
  - Half the total, plus or minus half the gap, gives the colors back.
  parts:
  - kind: number
    ask: How many liters should be in the bucket then?
    right: 10
    reply: There are 20 now. Half of that is 10.
    slips:
    - t: 20
      note: That’s what’s in it now.
  - kind: number
    ask: How much **red** is that?
    right: 7
    reply: 'The total is 10 and the gap is 4. Half of each: 5 + 2.'
    slips:
    - t: 3
      note: That’s the blue. There’s more red than blue.
    - t: 5
      note: Then there would be no gap.
  - kind: number
    ask: And how much blue?
    right: 3
    reply: '10 − 7 = 3. Check the gap: 7 − 3 = 4.'
  format: steps
  prompt: 'A bucket holds 12 liters of red and 8 of blue. The painter says: “Half as much paint is enough. Red should
    be just as many liters ahead as it is now.”'
  reference_answer: On the axes [1, 1] and [1, −1], only one number changes. The bucket needs 7 red and 3 blue.
  difficulty: 4
  case_of: what-the-painter-wants
- key: the-shops-program
  concept: rank-and-null-space
  kind: check
  dimension: application
  code:
  - scan = np.array([[1, 1, 0], [0, 1, 2]])
  - paint = np.array([3, 4, 1])
  - unseen = np.array([2, -2, 1])
  - twin = paint * unseen
  solved:
  - Can a paint hold less than nothing?
  - Send `unseen` through the scanner. What does that make it?
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 4
    miss: 'Up to there it’s fine: the scanner turns [2, −2, 1] into [0, 0].'
    reply: It multiplies two lists number by number, and nothing says that such a list reads the same.
  - kind: fix
    ask: Fix it.
    text: twin = {{paint + unseen}}
    tiles:
    - t: scan @ unseen
      note: That’s two readings, [0, 0], and no paint.
    - t: 2 * paint
      note: Twice the paint doubles both readings.
    reply: That’s [5, 2, 2]. The change adds nothing to either reading.
    typed:
    - twin = unseen + paint
    - twin = paint - unseen
    - twin = paint + 2 * unseen
    - twin = np.add(paint, unseen)
    slips:
    - t: twin = unseen
      note: Its readings are [0, 0]. The paint’s aren’t.
    - t: twin = paint
      note: It has the same readings, but it isn’t another paint.
  - kind: number
    ask: There’s also a twin with no white at all. How much **blue** is in it?
    right: 6
    reply: 'Take the change away once: [3 − 2, 4 + 2, 1 − 1] is [1, 6, 0].'
    slips:
    - t: 2
      note: That’s the change added. Then there’s even more white.
    - t: 4
      note: That’s the paint itself. If white goes, blue has to change as well.
    - t: 1
      note: That’s the red.
  format: steps
  prompt: '`twin` should be another paint that gives the same two readings as `paint`. It comes out as [6, −8, 1].'
  reference_answer: '[2, −2, 1] is a change that the scanner never notices. Add it or take it away, and the readings
    stay the same.'
  difficulty: 4
- key: the-shops-program-2
  concept: rank-and-null-space
  kind: check
  dimension: application
  code:
  - 'shop1 = np.array([[2, 1], [0, 1]])   # columns: Brick, Plum'
  - 'shop2 = np.array([[1, 1], [0, 3]])   # columns: Rust, Night'
  - liters = shop1 @ np.array([1, 3])
  - jars = np.linalg.solve(shop2, liters)
  solved:
  - What do the columns of each table stand for?
  - Which step goes from jars to liters, and which one from liters to jars?
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 0
    miss: It’s all in order this time. Check each line against the goal.
    reply: Nothing’s wrong here.
  - kind: choice
    ask: Why does the last line solve instead of multiplying?
    right:
    - It asks which jars make these liters
    wrong:
    - t: Solving is faster
      note: Speed isn’t the point. `shop2 @ liters` would mean nothing.
    - t: The table isn’t square
      note: It has 2 rows and 2 columns.
    reply: '`shop2 @ jars` gives liters. Going back means solving.'
  - kind: number
    ask: Someone types [2, 3] instead of [1, 3]. How many jars of Rust, the **first** number, come out?
    right: 6
    reply: That’s 7 red and 3 blue. One Night takes 1 red and all the blue, and 6 red are left.
    slips:
    - t: 7
      note: Night brings 1 red with it.
    - t: 1
      note: That’s the second number, Night.
  format: steps
  prompt: The program should turn a recipe in shop 1’s jars into one in shop 2’s jars. Red is the first number,
    blue the second.
  reference_answer: Nothing’s wrong. Jars of shop 1 become liters, and solving turns the liters into jars of shop
    2.
  difficulty: 4
  case_of: the-shops-program
- key: the-shops-program-3
  concept: rank-and-null-space
  kind: check
  dimension: application
  code:
  - scan = np.array([[1, 1, 0], [0, 1, 2], [1, 2, 2], [2, 2, 0]])
  - rank = np.linalg.matrix_rank(scan)
  - spare = scan.shape[1] - rank
  solved:
  - Which readings can you build from the ones before them?
  - What does each number in `shape` count?
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 3
    miss: 'The rank is right: only two of the four say something new.'
    reply: '`shape[1]` is the number of colors. The question is about readings, and those are the rows.'
  - kind: fix
    ask: Fix it.
    text: spare = {{scan.shape[0]}} - rank
    tiles:
    - t: scan.size
      note: That’s all 12 numbers in the table.
    - t: rank
      note: That’s always 0.
    reply: 4 readings, and 2 of them say something new. So 2 are spare.
    typed:
    - spare = len(scan) - rank
    - spare = scan.shape[-2] - rank
    - spare = scan.T.shape[1] - rank
    slips:
    - t: spare = len(scan[0]) - rank
      note: That’s the number of colors again.
    - t: spare = 4 - rank
      note: Right for this scanner, wrong for the next one.
  - kind: number
    ask: And how many separate **changes in a paint** does this scanner never notice?
    right: 1
    reply: 3 colors go in and 2 directions come out, so 1 is lost.
    slips:
    - t: 2
      note: That’s the spare readings. Now count colors.
    - t: 0
      note: Four readings, but the rank is only 2, and there are 3 colors.
  format: steps
  prompt: The scanner gives four readings of red, blue and white. `spare` should say how many of them the shop can
    drop without losing anything. It says 1.
  reference_answer: Rows minus the rank are readings that repeat others. Columns minus the rank are changes that
    go unseen.
  difficulty: 4
  case_of: the-shops-program
- key: the-sellers-claim
  concept: claim-and-evidence
  kind: check
  dimension: application
  solved:
  - What’s the change, as a list?
  - Send it through each reading.
  - One reading that moves is enough to prove it wrong.
  parts:
  - kind: number
    ask: By how much does the first reading change?
    right: 0
    reply: 2 × −3 + 2 × 3 = 0.
    slips:
    - t: 12
      note: The red goes out, so it counts with a minus.
  - kind: number
    ask: And the second one?
    right: 6
    reply: 1 × −3 + 3 × 3 = 6.
    slips:
    - t: 12
      note: The red goes out, so it counts with a minus.
    - t: 9
      note: 'The red is missing as well: take 3 away.'
  - kind: choice
    ask: Is the seller right?
    right:
    - No, the second reading notices
    wrong:
    - t: Yes, the first reading stays put
      note: Both have to. The second one goes up by 6.
    - t: Nobody can tell without a machine
      note: You’ve just worked it out on paper.
    reply: One reading that moves is enough.
  format: steps
  prompt: 'A scanner has two readings: 2 × red + 2 × blue + white, and red + 3 × blue. The seller says: “Swap red
    for blue, liter for liter, and it never notices.” You swap 3 liters of red for 3 of blue.'
  reference_answer: The change [−3, 3, 0] gives 0 and 6. The second reading moves, so the claim is false.
  difficulty: 4
- key: the-sellers-claim-2
  concept: claim-and-evidence
  kind: check
  dimension: application
  solved:
  - What’s the change, as a list?
  - Send it through each reading.
  - One reading that moves is enough to prove it wrong.
  parts:
  - kind: number
    ask: By how much does the first reading change?
    right: 0
    reply: 1 − 1 = 0.
    slips:
    - t: 2
      note: The blue goes out, so it counts with a minus.
  - kind: number
    ask: How much white leaves the second reading in place, too?
    right: 2
    reply: 2 × −1 + 2 = 0.
    slips:
    - t: 1
      note: Blue counts twice in the second reading.
    - t: -2
      note: Then the second reading drops by 4.
  - kind: choice
    ask: Is the seller right?
    right:
    - No, the change [1, −1, 2] moves neither
    wrong:
    - t: Yes, two good readings are enough
      note: You’ve just found a change that neither of them sees.
    - t: Only if the scanner is broken
      note: It works as built. Two readings can’t see three colors.
    reply: Three colors go in and only two readings come out. Something has to get lost.
  format: steps
  prompt: 'A scanner has two readings: red + blue, and 2 × blue + white. The seller says: “Whatever you change,
    one of the two will move.” A friend adds 1 red, takes out 1 blue and adds some white.'
  reference_answer: '[1, −1, 2] gives 0 and 0. With three colors and two readings there’s always such a change.'
  difficulty: 4
  case_of: the-sellers-claim
- key: the-sellers-claim-3
  concept: claim-and-evidence
  kind: check
  dimension: application
  solved:
  - What’s the change, as a list?
  - Send it through each reading.
  - One reading that moves is enough to prove it wrong.
  parts:
  - kind: number
    ask: To keep the first reading in place, how much red has to be added? Use a minus to take some out.
    right: -1
    reply: Red + white stays the same if red drops by 1.
    slips:
    - t: 1
      note: Then the first reading goes up by 2.
  - kind: number
    ask: Blue has to drop by 1 as well. By how much does the **third** reading change?
    right: -2
    reply: −1 − 1 = −2.
    slips:
    - t: 0
      note: Both colors drop. They don’t cancel out.
    - t: 2
      note: Both colors go out, so it drops.
  - kind: choice
    ask: Is the seller right?
    right:
    - Yes, no change can hide
    wrong:
    - t: No, the first two stayed put
      note: All three have to. The third one moved.
    - t: No, there’s always a change that hides
      note: That’s so with fewer readings than colors. Here are three of each.
    reply: To keep the first two still, red and blue both drop, and the third one shows it. The rank is 3.
  format: steps
  prompt: 'A scanner has three readings: red + white, blue + white, and red + blue. The seller says: “Whatever you
    change, one of them will move.” A friend tries to fool it, and adds 1 white.'
  reference_answer: With 1 white, red and blue both have to drop by 1, and then the third reading drops by 2. The
    rank is 3, so nothing hides.
  difficulty: 4
  case_of: the-sellers-claim
- key: which-idea-helps
  concept: matrix-rank
  kind: check
  dimension: application
  groups:
    Rank:
    - Do we need all 9 test cards, or do some repeat others?
    Null space:
    - The total on a bill is right, but two prices are wrong. How can that be?
    - How can two different cans give the same reading?
    Change of basis:
    - What’s our recipe in the other factory’s jars?
    - Which two numbers let us change the shade and keep the amount?
  replies:
  - piece: Do we need all 9 test cards, or do some repeat others?
    note: It asks how many bring something new.
  - piece: How can two different cans give the same reading?
    note: Their difference is a change that nobody sees.
  format: sort
  prompt: Five questions land on the shop’s desk. Which idea answers each of them?
  reference_answer: How many are new, what goes unseen, and the same thing in other numbers.
  difficulty: 3
- key: which-idea-helps-2
  concept: matrix-rank
  kind: check
  dimension: application
  groups:
    Rank:
    - Do these 5 bills really tell us 5 things?
    - Would a fourth scanner reading be news?
    Null space:
    - How could someone swap colors without the scale noticing?
    Change of basis:
    - They measure in buckets and scoops. How much is that in liters?
    - I know the total and the gap. How much is red?
  replies:
  - piece: Would a fourth scanner reading be news?
    note: It’s news if the first three can’t make it.
  - piece: I know the total and the gap. How much is red?
    note: Total and gap are other axes for the same bucket.
  format: sort
  prompt: The new helper doesn’t know where to start. Which idea answers each question?
  reference_answer: How many are new, what goes unseen, and the same thing in other numbers.
  difficulty: 3
  case_of: which-idea-helps
- key: which-idea-helps-3
  concept: matrix-rank
  kind: check
  dimension: application
  groups:
    Rank:
    - What’s the smallest number of these 12 colors that still mixes all the others?
    Null space:
    - The scanner says “no change”, but someone poured something in. What could it be?
    - Which recipes can’t the scale tell apart?
    Change of basis:
    - Our list says red and blue. The machine wants Plum and Moss.
  replies:
  - piece: Which recipes can’t the scale tell apart?
    note: They differ by a change that it never notices.
  format: sort
  prompt: Closing time, and four notes are left. Which idea answers each of them?
  reference_answer: How many are new, what goes unseen, and the same thing in other numbers.
  difficulty: 3
  case_of: which-idea-helps
- key: father-and-son
  concept: solution-sets
  kind: end_check
  stage: apply
  dimension: application
  answer: 9
  tolerance: 0
  format: numeric
  prompt: A father and his son are 44 years old together, and the father is 26 years older. How old is the **son**?
  reference_answer: Without the 26 years, two equal parts of 18 are left.
  difficulty: 2
- key: through-one-spot
  concept: solution-sets
  kind: end_check
  stage: apply
  dimension: application
  answer: 5
  tolerance: 0
  format: numeric
  prompt: Three lines all run through the spot [3, 1]. One of them is x + k × y = 8. What’s k?
  reference_answer: 3 + k × 1 = 8.
  difficulty: 2
- key: heads-and-legs
  concept: solution-sets
  kind: end_check
  stage: apply
  dimension: application
  answer: 4
  tolerance: 0
  format: numeric
  prompt: 'A yard has chickens and rabbits: 10 heads and 28 legs. How many **rabbits** are there?'
  reference_answer: Ten chickens would have 20 legs. Each rabbit brings 2 more, and 8 are missing.
  difficulty: 2
- key: where-it-meets-the-edge
  concept: solution-sets
  kind: end_check
  stage: apply
  dimension: application
  answer: 4
  tolerance: 0
  format: numeric
  prompt: A line holds every pair with 2x + 3y = 12. At which **y** does it meet the edge where x is 0?
  reference_answer: 3y = 12.
  difficulty: 2
- key: stairs-and-a-product
  concept: row-reduction
  kind: end_check
  stage: apply
  dimension: application
  answer: 20
  tolerance: 0
  format: numeric
  prompt: z = 3, y + z = 7 and x + y + z = 12. What is x × y?
  reference_answer: y is 4 and x is 5.
  difficulty: 2
- key: the-last-place
  concept: row-reduction
  kind: end_check
  stage: apply
  dimension: application
  answer: -8
  tolerance: 0
  format: numeric
  prompt: From [6, 5, 22] you take away [2, 3, 10] until the first number is 0. What’s the new **last** number?
  reference_answer: 'That’s three times: 22 − 30.'
  difficulty: 2
- key: one-step-up
  concept: row-reduction
  kind: end_check
  stage: apply
  dimension: application
  answer: 9
  tolerance: 0
  format: numeric
  prompt: The last row says 3z = 12, and the one above says y − 2z = 1. What’s y?
  reference_answer: z is 4, so y = 1 + 8.
  difficulty: 2
- key: how-many-to-clear
  concept: row-reduction
  kind: end_check
  stage: apply
  dimension: application
  answer: 4
  tolerance: 0
  format: numeric
  prompt: A table has 5 rows, and none of them starts with a 0. In how many rows do you have to clear the first
    unknown?
  reference_answer: The top row keeps it. The 4 below lose it.
  difficulty: 2
- key: smallest-set
  concept: matrix-rank
  kind: end_check
  stage: apply
  dimension: application
  answer: 3
  tolerance: 0
  format: numeric
  prompt: 'Five jars: [1, 0, 0], [0, 1, 1], [1, 1, 1], [2, 0, 0] and [0, 0, 3]. What’s the **smallest** number of
    them that makes every paint the five can make?'
  reference_answer: Keep [1, 0, 0], [0, 1, 1] and [0, 0, 3]. The other two are mixes of those.
  difficulty: 2
- key: number-that-lowers-it
  concept: matrix-rank
  kind: end_check
  stage: apply
  dimension: application
  answer: 6
  tolerance: 0
  format: numeric
  prompt: '[1, 2] and [3, c] are two readings. One value of c makes the second reading useless. Which one?'
  reference_answer: Only then is the second row three times the first.
  difficulty: 2
- key: glued-tables
  concept: matrix-rank
  kind: end_check
  stage: apply
  dimension: application
  answer: 2
  tolerance: 0
  format: numeric
  prompt: A table of 4 rows has rank 2. You copy all of its rows once more underneath, so there are 8. What’s the
    rank now?
  reference_answer: Copies bring nothing new.
  difficulty: 2
- key: sensors-on-a-bridge
  concept: matrix-rank
  kind: end_check
  stage: apply
  dimension: application
  answer: 2
  tolerance: 0
  format: numeric
  prompt: A bridge can shake in 5 separate ways. Engineers have sensors of rank 3. At least how many more do they
    need to see every shake?
  reference_answer: Each new sensor can add 1 to the rank at most, and 5 − 3 = 2.
  difficulty: 2
- key: two-weighings
  concept: unseen-change
  kind: end_check
  stage: apply
  dimension: application
  answer: 4
  tolerance: 0
  format: numeric
  prompt: A scale shows apples + pears together, and another shows pears + plums. You put in 4 more apples, and
    neither changes. By how many did the **plums** change?
  reference_answer: The pears went down by 4, so the plums went up by 4.
  difficulty: 2
- key: same-perimeter
  concept: unseen-change
  kind: end_check
  stage: apply
  dimension: application
  answer: 1
  tolerance: 0
  format: numeric
  prompt: A fence of 20 meters goes around a garden that is 7 long and 3 wide. Another garden needs the same fence
    and is 2 longer. How **wide** is it?
  reference_answer: Long and wide always add up to 10. The fence never notices [2, −2].
  difficulty: 2
- key: difference-of-two
  concept: unseen-change
  kind: end_check
  stage: apply
  dimension: application
  answer: 5
  tolerance: 0
  format: numeric
  prompt: A and B give the same output. A is [5, 2, 1] and B is [3, 2, ?]. The machine never notices [1, 0, −2]
    or any multiple of it. What’s the missing number?
  reference_answer: From 5 to 3 is −2 times the change, so the last number goes up by 4.
  difficulty: 2
- key: clock-face
  concept: unseen-change
  kind: end_check
  stage: apply
  dimension: application
  answer: 1
  tolerance: 0
  format: numeric
  prompt: A clock with hands can’t tell 2 in the morning from 2 in the afternoon. It’s now 9, and 100 hours pass.
    Which hour does it show?
  reference_answer: It never notices 12 hours. 100 is 8 × 12 + 4, and 9 + 4 is 1.
  difficulty: 2
- key: coins-and-notes
  concept: change-of-basis
  kind: end_check
  stage: apply
  dimension: application
  answer: 6
  tolerance: 0
  format: numeric
  prompt: 'You think in tens and ones: 3 tens and 4 ones. A cashier thinks in bundles of 5 and ones, and uses as
    many bundles as fit. How many **bundles** is that?'
  reference_answer: 34 = 6 × 5 + 4.
  difficulty: 2
- key: which-axis
  concept: change-of-basis
  kind: end_check
  stage: apply
  dimension: application
  answer: 3
  tolerance: 0
  format: numeric
  prompt: The new axes are [2, 1] and [1, k]. The arrow [7, 11] is [2, 3] on them. What’s k?
  reference_answer: 2 × 1 + 3 × k = 11, so k = 3.
  difficulty: 2
- key: map-turned
  concept: change-of-basis
  kind: end_check
  stage: apply
  dimension: application
  answer: 5
  tolerance: 0
  format: numeric
  prompt: A hiker’s map has its axes along [1, 1] and [−1, 1]. The hut is at [4, 1] on that map. How far **up**
    is it on the usual one?
  reference_answer: 4 × [1, 1] + 1 × [−1, 1] = [3, 5].
  difficulty: 2
- key: twice-as-long-axes
  concept: change-of-basis
  kind: end_check
  stage: apply
  dimension: application
  answer: 3
  tolerance: 0
  format: numeric
  prompt: Someone makes both axes twice as long and keeps their directions. An arrow was [6, 10]. What’s its **first**
    number now?
  reference_answer: Longer axes, smaller numbers.
  difficulty: 2
---
## New problems, no labels {#checkpoint}
<!-- locator: Idea 1 -->
<!-- concept: matrix-rank -->
<!-- short -->

You’re helping out in a paint shop. Paints are lists of liters, and scanners are matrices.

Nine new problems, and nobody tells you which idea to use. Grab some paper, work it out and enter the answer. Miss one and it comes back with new numbers.

<!-- task: the-price-of-a-jar -->

<!-- task: nobody-at-the-scanner-notices -->

<!-- task: the-third-order -->

<!-- task: the-other-shops-jars -->

<!-- task: which-idea-helps -->

<!-- task: one-more-reading -->

<!-- task: the-shops-program -->

<!-- task: what-the-painter-wants -->

<!-- task: the-sellers-claim -->

### Unit done
You found prices from bills, fooled a scanner and traded jars between two shops.

Next unit: a machine turns almost every arrow. Are there arrows that it **doesn’t turn at all**?

## The unit on one page {#full-checkpoint}
<!-- locator: Full text -->

- **Each equation is a line.** Two lines can cross once, never, or lie on each other: one answer, none, or endlessly many.
- **Clear one unknown at a time.** Add rows, take them away, multiply by anything but 0. Every step can be taken back, so the answer stays.
- **The rank counts what’s new.** Rows that can be mixed from the rows before them add nothing. After the steps they say 0 = 0. If one says 0 = 5, no answer exists.
- **What a matrix never notices** is every change that it sends to zero. There are as many separate ones as numbers going in, minus the rank. Add one of them to an answer, and you have another answer.
- **New axes, same arrow.** With the new axes as columns, P turns new numbers into old ones, and its inverse goes back. Good axes put what you want to change into one number of its own.
- **Good evidence** would look different if you were wrong. Ask which change this machine would never notice.
