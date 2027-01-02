---
slug: checkpoint-a-town-of-prices
title: 'Checkpoint: a town of prices'
objectives:
- Use every idea of the unit in a new setting
- Work out pieces, shares and predictions by hand
- Pick the right idea when nobody tells you which one it is
concepts:
- symmetric-matrices
- singular-value-decomposition
- principal-components
- low-rank-prediction
- held-out-testing
exercises:
- key: a-table-with-holes
  concept: symmetric-matrices
  kind: check
  dimension: application
  solved:
  - Which spot is the partner of which?
  parts:
  - kind: number
    ask: What’s the first number in row C?
    right: 35
    reply: From C to A takes as long as from A to C.
    slips:
    - t: 20
      note: That’s from B to A.
    - t: 15
      note: That’s from B to C.
  - kind: number
    ask: What does the whole of row C add up to?
    right: 50
    reply: 35 + 15 + 0 = 50.
    slips:
    - t: 35
      note: Between C and B it’s 15 minutes. That’s missing.
  format: steps
  prompt: 'A table shows the driving minutes between three towns, the same both ways. Row A: 0, 20, 35. Row B: ?,
    0, 15. Row C: ?, ?, 0.'
  reference_answer: The table is symmetric, so row C is 35, 15, 0.
  difficulty: 3
- key: a-table-with-holes-2
  concept: symmetric-matrices
  kind: check
  dimension: application
  solved:
  - What the south does to the north is the partner of what the north does to the south.
  parts:
  - kind: number
    ask: How much higher does the north end up then?
    right: 2
    reply: 'The two pull on each other equally: 2 both ways.'
    slips:
    - t: 4
      note: That’s what the north does to itself.
    - t: 7
      note: That’s what the south does to itself.
  - kind: number
    ask: Both go up by 1. How much higher does the south end up?
    right: 9
    reply: 2 from the north and 7 from itself.
    slips:
    - t: 7
      note: The north pulls on it too.
    - t: 6
      note: 'That’s the north: 4 + 2.'
  format: steps
  prompt: Prices in two districts pull on each other, and a symmetric matrix says how. When only the north goes
    up by 1, the north ends up 4 higher and the south 2 higher. When only the south goes up by 1, the south ends
    up 7 higher.
  reference_answer: The matrix is [[4, 2], [2, 7]]. If both go up by 1, the north ends up 6 higher and the south
    9 higher.
  difficulty: 3
  case_of: a-table-with-holes
- key: a-table-with-holes-3
  concept: symmetric-matrices
  kind: check
  dimension: application
  solved:
  - The top right number is the rooms column dotted with the baths column.
  - What does the flip do to it?
  parts:
  - kind: number
    ask: What’s its top right number?
    right: 13
    reply: 3 × 1 + 2 × 1 + 4 × 2 = 13.
    slips:
    - t: 9
      note: That adds up the rooms. Dot them with the baths.
  - kind: number
    ask: And its bottom left number?
    right: 13
    reply: The same two columns, dotted the other way around.
    slips:
    - t: 6
      note: That’s the baths with themselves, at the bottom right.
    - t: 29
      note: That’s the rooms with themselves, at the top left.
  format: steps
  prompt: 'A table `A` has a row for each of three houses: [rooms, baths]. The rows are [3, 1], [2, 1] and [4, 2].
    Someone works out `A.T @ A`.'
  reference_answer: '`A.T @ A` is always symmetric: [[29, 13], [13, 6]].'
  difficulty: 3
  case_of: a-table-with-holes
- key: two-districts
  concept: symmetric-matrices
  kind: check
  dimension: application
  solved:
  - Split both years into a part along [1, 1] and a part along [1, −1].
  - Compare the parts, one direction at a time.
  parts:
  - kind: number
    ask: By how much does it stretch [1, 1]?
    right: 3
    reply: The parts are [3, 3] and then [9, 9].
    slips:
    - t: 2
      note: 'That compares the north alone: 5 and 10. Split both years first.'
    - t: 9
      note: That’s where the part ends up. It started at 3.
  - kind: number
    ask: And [1, −1]?
    right: 0.5
    reply: The parts are [2, −2] and then [1, −1].
    slips:
    - t: 1
      note: That’s where the part ends up. It started at 2.
    - t: 2
      note: It got shorter, not longer.
  format: steps
  prompt: '[north, south] says how far the prices of two districts are above normal. A symmetric matrix takes one
    year to the next. It stretches [1, 1] by one number and [1, −1] by another. This year it’s [5, 1], and next
    year it’s [10, 8].'
  reference_answer: '[5, 1] = [3, 3] + [2, −2], and [10, 8] = [9, 9] + [1, −1]. So 3 along [1, 1] and 0.5 along
    [1, −1].'
  difficulty: 4
- key: two-districts-2
  concept: symmetric-matrices
  kind: check
  dimension: application
  solved:
  - Split the arrow into a part along [1, 1] and a part along [1, −1].
  - Each part has its own stretch.
  - Which part makes the difference between the two?
  parts:
  - kind: number
    ask: After how many years are the two only 1 apart?
    right: 3
    reply: The gap is 8, then 4, 2 and 1.
    slips:
    - t: 1
      note: After one year it’s [8, 4], still 4 apart.
    - t: 8
      note: 8 is the gap today. It halves every year.
  - kind: number
    ask: How far above normal is the north then?
    right: 6.5
    reply: '[6, 6] stays, and [4, −4] has shrunk to [0.5, −0.5].'
    slips:
    - t: 1.25
      note: That halves everything. The part along [1, 1] stays.
    - t: 6
      note: That’s where it ends up after many years. Today’s gap isn’t quite gone.
  format: steps
  prompt: '[north, south] says how far the prices of two districts are above normal. Each year, a symmetric matrix
    keeps whatever lies along [1, 1] and halves whatever lies along [1, −1]. This year it’s [10, 2].'
  reference_answer: '[10, 2] = [6, 6] + [4, −4]. After 3 years the second part is [0.5, −0.5], so it’s [6.5, 5.5].'
  difficulty: 4
  case_of: two-districts
- key: two-districts-3
  concept: symmetric-matrices
  kind: check
  dimension: application
  solved:
  - Split the arrow into a part along [1, 1] and a part along [1, −1].
  - Each part has its own stretch.
  - 'This time you go back: undo each stretch.'
  parts:
  - kind: number
    ask: How far above normal was the north before?
    right: 4
    reply: '[8, 4] = [6, 6] + [2, −2]. A third of the first is [2, 2], so it was [4, 0].'
    slips:
    - t: 20
      note: That runs it once more. You want to go back.
    - t: 24
      note: That triples the whole arrow. Split it first, and go back, not on.
  - kind: number
    ask: And the south?
    right: 0
    reply: 2 − 2 = 0.
    slips:
    - t: 16
      note: That runs it once more. You want to go back.
    - t: 12
      note: That triples the whole arrow. Split it first, and go back, not on.
  format: steps
  prompt: '[north, south] says how far the prices of two districts are above normal. A symmetric matrix tripled
    whatever lay along [1, 1] last year and left alone whatever lay along [1, −1]. Now it’s [8, 4].'
  reference_answer: '[8, 4] = [6, 6] + [2, −2]. Before, it was [2, 2] + [2, −2] = [4, 0].'
  difficulty: 4
  case_of: two-districts
- key: a-shorter-price-list
  concept: singular-value-decomposition
  kind: check
  dimension: application
  solved:
  - Square the sizes and add them up.
  - Add pieces, largest first, until it’s enough.
  parts:
  - kind: number
    ask: What do all the squares add up to?
    right: 100
    reply: 64 + 16 + 16 + 4.
    slips:
    - t: 18
      note: Those are the plain sizes. Square them first.
  - kind: number
    ask: How many pieces do you need?
    right: 3
    reply: 64, then 80, then 96.
    slips:
    - t: 2
      note: Two keep 80 percent.
    - t: 4
      note: Four keep everything. Three are enough.
  format: steps
  prompt: A price list has a row for each district and a column for each year. Its pieces have the sizes 8, 4, 4
    and 2. At least 90 percent of the squares should be kept.
  reference_answer: The squares are 64, 16, 16 and 4. Three pieces keep 96 percent.
  difficulty: 3
- key: a-shorter-price-list-2
  concept: singular-value-decomposition
  kind: check
  dimension: application
  solved:
  - What does the second piece have to add?
  - Size × row number × column number has to give that.
  parts:
  - kind: number
    ask: What’s the second piece’s number for 2020?
    right: -0.5
    reply: It has to add −30, and 100 × 0.6 × −0.5 = −30.
    slips:
    - t: 0.5
      note: 270 is below 300, so the piece takes something away.
    - t: -30
      note: That’s what the piece adds. Divide it by 100 × 0.6.
  - kind: number
    ask: Another district has 0.2 in the second piece. What does that piece add there in 2020?
    right: -10
    reply: 100 × 0.2 × −0.5.
    slips:
    - t: -30
      note: That’s for the harbor, with 0.6.
    - t: 10
      note: 2020 has a number below 0.
  format: steps
  prompt: Two pieces rebuild a price list. In the harbor district, a house cost 270 in 2020, and the first piece
    says 300. The second piece has the size 100, and the harbor has 0.6 in it. The number for 2020 got lost. All
    prices are in thousands of dollars.
  reference_answer: −30 = 100 × 0.6 × −0.5, so 2020 has −0.5. In the other district the piece adds 100 × 0.2 × −0.5
    = −10.
  difficulty: 3
  case_of: a-shorter-price-list
- key: a-shorter-price-list-3
  concept: singular-value-decomposition
  kind: check
  dimension: application
  solved:
  - What a copy misses is what was dropped.
  parts:
  - kind: number
    ask: What do all the squared misses add up to?
    right: 10
    reply: 9 + 1 = 10.
    slips:
    - t: 4
      note: 'Square the dropped sizes first: 9 and 1.'
    - t: 100
      note: That’s what was kept.
  - kind: number
    ask: The second piece is added too. What’s left?
    right: 1
    reply: 'Only the last piece is missing: 1 × 1.'
    slips:
    - t: 0
      note: The third piece is still missing.
  - kind: choice
    ask: Which piece would be the worst one to drop?
    right:
    - The first
    wrong:
    - t: The last
      note: It holds 1 of 110.
    - t: They’re all the same
      note: Their sizes are very different.
    reply: It alone holds 100 of 110.
  format: steps
  prompt: A price list was rebuilt from its first piece alone. The sizes of all the pieces are 10, 3 and 1.
  reference_answer: 'Every dropped piece adds its squared size to the misses: 9 + 1 = 10, then only 1.'
  difficulty: 3
  case_of: a-shorter-price-list
- key: houses-as-dots
  concept: principal-components
  kind: check
  dimension: application
  solved:
  - What was done to each house before it was written this way?
  - What do all distances from an average add up to?
  parts:
  - kind: number
    ask: How many rooms does the average house have?
    right: 4
    reply: 6 − 2.
    slips:
    - t: 8
      note: The first house has 2 more than the average, not 2 fewer.
  - kind: number
    ask: How many rooms does the third house have?
    right: 5
    reply: 2 − 3 + 1 = 0, so it’s 1 above the average of 4.
    slips:
    - t: 1
      note: That’s measured from the average. Add the 4 again.
    - t: 3
      note: 'The three distances add up to 0: 2, −3 and then 1.'
  - kind: number
    ask: And how many baths?
    right: 1
    reply: 1 + 1 − 2 = 0, so it’s 2 below the average of 3.
    slips:
    - t: -2
      note: That’s measured from the average. Add the 3 again.
  format: steps
  prompt: Three houses are written as [rooms, baths]. Measured from the average house, the first two are [2, 1]
    and [−3, 1]. The first one really has 6 rooms and 4 baths. The third one’s sheet is lost.
  reference_answer: The average house is [4, 3]. The third one is [1, −2] from it, so it has 5 rooms and 1 bath.
  difficulty: 4
- key: houses-as-dots-2
  concept: principal-components
  kind: check
  dimension: application
  solved:
  - Where’s the middle between the two houses?
  - How far apart are they, in each column?
  parts:
  - kind: number
    ask: From the average, how far out is the second house in square feet?
    right: 500
    reply: 2,000 − 1,500.
    slips:
    - t: 2000
      note: Take the average, 1,500, away.
  - kind: number
    ask: And in rooms?
    right: 1
    reply: 5 − 4.
    slips:
    - t: 5
      note: Take the average, 4, away.
  - kind: choice
    ask: What will the main direction be?
    right:
    - Almost only square feet
    wrong:
    - t: Half and half
      note: On one scale it would be. These are raw units.
    - t: Almost only rooms
      note: Rooms differ by 1, square feet by 500.
    reply: 500 against 1. Rooms hardly count.
  format: steps
  prompt: 'Two houses, as [square feet, rooms]: [1,000, 3] and [2,000, 5]. The main direction is wanted.'
  reference_answer: '500 against 1: the unit decides. Bring both columns to one scale before you look for a direction.'
  difficulty: 4
  case_of: houses-as-dots
- key: houses-as-dots-3
  concept: principal-components
  kind: check
  dimension: application
  solved:
  - Draw one dot, its shadow and what’s left over.
  - Along which direction does the leftover lie?
  parts:
  - kind: number
    ask: How much does the direction that crosses it at a right angle keep?
    right: 8
    reply: 60 − 52. What one direction loses, the other one keeps.
    slips:
    - t: 52
      note: Then both together would keep more than there is.
  - kind: choice
    ask: Can any other direction keep 55?
    right:
    - 'No'
    wrong:
    - t: Yes, a slanted one
      note: The main direction is the one that keeps the most.
    - t: Only after scaling
      note: Then the dots would be other dots, and so would the 60.
    reply: 52 is the most, or it wouldn’t be the main direction.
  format: steps
  prompt: Many houses are drawn as dots in the plane, measured from their average. All the squared lengths add up
    to 60. The main direction keeps 52.
  reference_answer: Kept and lost add up to 60. So the crossing direction keeps the other 8.
  difficulty: 4
  case_of: houses-as-dots
- key: what-would-it-cost
  concept: low-rank-prediction
  kind: check
  dimension: application
  solved:
  - Measure the prices from 200.
  - The cottage gives you the harbor’s number.
  - Then the harbor gives you the loft’s.
  parts:
  - kind: number
    ask: What’s the harbor’s number?
    right: 30
    reply: 2 × 30 = 60, and 200 + 60 = 260.
    slips:
    - t: 130
      note: Measure the price from 200 first.
    - t: 60
      note: That’s for a cottage, with the number 2.
  - kind: number
    ask: So what’s the loft’s number?
    right: 3
    reply: 30 × 3 = 90, and 200 + 90 = 290.
    slips:
    - t: 90
      note: That’s the district’s number times the loft’s.
  - kind: number
    ask: Another district has the number −10. No loft was ever sold there. What would one cost?
    right: 170
    reply: 200 + −10 × 3.
    slips:
    - t: 230
      note: The district’s number is −10, so it goes below 200.
    - t: -30
      note: That’s measured from 200. Add the 200 again.
  format: steps
  prompt: 'The model: price = 200 + the district’s number × the house type’s number. In the harbor district, a cottage
    sold for 260, and a loft for 290. Cottages have the number 2. The numbers of the harbor and of lofts are missing.
    All prices are in thousands of dollars.'
  reference_answer: The harbor has 30 and lofts have 3. In the district with −10, a loft comes to 200 − 30 = 170.
  difficulty: 4
- key: what-would-it-cost-2
  concept: low-rank-prediction
  kind: check
  dimension: application
  solved:
  - It’s the same fit, the other way around.
  - The districts’ numbers are known now.
  parts:
  - kind: number
    ask: What’s the type’s number?
    right: 20
    reply: (1 × 20 + 3 × 60) / (1 + 9) = 200 / 10.
    slips:
    - t: 200
      note: Divide by the districts’ numbers dotted with themselves, 10.
  - kind: number
    ask: What would it cost in a district with the number −2?
    right: 160
    reply: 200 + −2 × 20.
    slips:
    - t: 240
      note: The district’s number is −2, so it goes below 200.
  format: steps
  prompt: 'The model: price = 200 + the district’s number × the house type’s number. A new house type was sold in
    two districts, with the numbers 1 and 3, for 220 and 260. This time the **type’s** number is missing. All prices
    are in thousands of dollars.'
  reference_answer: Fitted to the districts, the type’s number is 20. In the district with −2 it comes to 160.
  difficulty: 4
  case_of: what-would-it-cost
- key: what-would-it-cost-3
  concept: low-rank-prediction
  kind: check
  dimension: application
  solved:
  - What do you know about the unsold ones?
  - Fill each gap with your best guess, and add up.
  parts:
  - kind: number
    ask: What’s your best guess for one unsold house?
    right: 270
    reply: 'The average of the sold ones: 540 / 2.'
    slips:
    - t: 135
      note: That counts the unsold ones as free.
    - t: 0
      note: 0 only means “not sold yet”. The house isn’t free.
  - kind: number
    ask: And for all four together?
    right: 1080
    reply: 240 + 270 + 300 + 270.
    slips:
    - t: 540
      note: That counts the unsold ones as free.
  format: steps
  prompt: A list holds the prices 240, 0, 300 and 0. A 0 means that the house hasn’t been sold yet. The tax office
    wants the value of all four together. All prices are in thousands of dollars.
  reference_answer: A gap isn’t a 0. With 270 for each unsold house, the four come to 1,080.
  difficulty: 4
  case_of: what-would-it-cost
- key: can-you-trust-the-model
  concept: held-out-testing
  kind: check
  dimension: application
  solved:
  - How many are left for the fit?
  parts:
  - kind: number
    ask: How many sales are left to fit the models to?
    right: 600
    reply: 200 are hidden, and 800 are left. A quarter of those, 200, is locked away.
    slips:
    - t: 800
      note: The locked ones may not be used for the fit either.
    - t: 550
      note: One in four of the rest, and the rest is 800.
  - kind: choice
    ask: Why lock some away for the end?
    right:
    - The winner was picked on the hidden ones, so it may just be lucky there
    wrong:
    - t: The hidden ones are easier to predict than all the other sales
      note: They were drawn at random, so they’re like the others.
    - t: With fewer sales to learn from, the fit gets better
      note: It makes it a bit worse, since there’s less to fit to.
    reply: Fresh sales show what it can really do.
  format: steps
  prompt: 1,000 sales are known. An agent hides one in five to choose between models. Of the rest, one in four is
    locked away for a single final test.
  reference_answer: 1,000 − 200 − 200 = 600 for the fit. One group chooses, the other one judges.
  difficulty: 3
- key: can-you-trust-the-model-2
  concept: held-out-testing
  kind: check
  dimension: application
  solved:
  - What will the model have to do in 2026?
  - Does the test ask it to do the same?
  parts:
  - kind: choice
    ask: What’s wrong with this test?
    right:
    - The model has seen other sales from the same years
    wrong:
    - t: 400 hidden sales are too few
      note: They’re plenty.
    - t: A random draw is never fair
      note: Often it is. Here the question is about a new year.
    reply: In 2026 it won’t have a single sale from that year.
  - kind: number
    ask: Hide a whole year instead, the last one. How many sales are left for the fit?
    right: 600
    reply: 300 + 300.
    slips:
    - t: 700
      note: That hides 2023 or 2024. The model should look ahead, not back.
    - t: 400
      note: Those are the hidden ones.
  - kind: choice
    ask: The typical miss is now larger than with the random draw. What do you do with the new number?
    right:
    - Report it
    wrong:
    - t: Go back to the random draw
      note: That number looks better, and it’s about an easier question.
    - t: Report the average of the two
      note: Only one of them is about a new year.
    reply: It’s closer to what will happen in 2026.
  format: steps
  prompt: A company knows 300 sales from 2023, 300 from 2024 and 400 from 2025. Its model should say what houses
    will cost in 2026. Someone hides 400 sales, drawn at random from all three years.
  reference_answer: Hide things the way the future will hide them. Fit on the 600 sales of 2023 and 2024, and test
    on 2025.
  difficulty: 3
  case_of: can-you-trust-the-model
- key: can-you-trust-the-model-3
  concept: held-out-testing
  kind: check
  dimension: application
  solved:
  - Which hidden sales has the model seen, in a way?
  parts:
  - kind: number
    ask: How many percent of the test were not really hidden?
    right: 25
    reply: 50 / 200.
    slips:
    - t: 50
      note: 50 is the count. Out of 200, that’s a quarter.
  - kind: choice
    ask: What does that do to the typical miss?
    right:
    - It looks smaller than it is
    wrong:
    - t: It looks larger than it is
      note: Knowing the house already makes it easier, not harder.
    - t: Nothing, a sale is a sale
      note: Two sales of one house are nearly the same answer.
    reply: On those 50, the model only had to remember.
  - kind: choice
    ask: How do you repair the test?
    right:
    - Hide whole houses, with all their sales
    wrong:
    - t: Hide 50 more sales
      note: Some of those may have been sold twice as well.
    - t: Fit the model again
      note: On the same groups, the same thing happens.
    reply: Then nothing about a hidden house is in the fit.
  format: steps
  prompt: 200 sales were hidden for a test. Later it turns out that 50 of those houses were sold twice, and their
    other sale was in the fit.
  reference_answer: A quarter of the test was known already, so the result looks too good. Split by house, not by
    sale.
  difficulty: 3
  case_of: can-you-trust-the-model
- key: rows-that-repeat
  concept: singular-value-decomposition
  kind: check
  dimension: application
  solved:
  - Compare the rows. What turns one into another?
  parts:
  - kind: number
    ask: How many pieces does it take to rebuild the first three rows exactly?
    right: 1
    reply: Every row is a multiple of [1, 2, 3].
    slips:
    - t: 3
      note: Three rows, but only one direction.
    - t: 9
      note: One piece fills all nine spots.
  - kind: number
    ask: What’s the missing price?
    right: 300
    reply: 150 × 2.
    slips:
    - t: 400
      note: That’s the second district. This one starts at 150.
  format: steps
  prompt: 'A price list has a row for each district and a column for each year. The rows are [100, 200, 300], [200,
    400, 600] and [50, 100, 150]. A fourth district fits the same pattern: [150, ?, 450]. All prices are in thousands
    of dollars.'
  reference_answer: All rows are multiples of [1, 2, 3], so one piece is enough, and the gap is 300.
  difficulty: 4
- key: rows-that-repeat-2
  concept: singular-value-decomposition
  kind: check
  dimension: application
  solved:
  - Size × row number × column number, for each spot.
  - Square all four, and add.
  parts:
  - kind: number
    ask: What’s the price in the second district, in the first year?
    right: 64
    reply: 100 × 0.8 × 0.8.
    slips:
    - t: 48
      note: That’s the first district in the first year, or the second one in the second year.
  - kind: number
    ask: What do the squares of all four prices add up to?
    right: 10000
    reply: '48², 36², 64² and 48²: 2,304 + 1,296 + 4,096 + 2,304. That’s 100 × 100.'
    slips:
    - t: 196
      note: Those are the plain prices. Square them first.
    - t: 100
      note: That’s the size. The squares add up to the size squared.
  format: steps
  prompt: A price list is a single piece with the size 100. Its two districts have the numbers 0.6 and 0.8, and
    its two years 0.8 and 0.6.
  reference_answer: The prices are 48, 36, 64 and 48. Their squares add up to 10,000, the size squared.
  difficulty: 4
  case_of: rows-that-repeat
- key: rows-that-repeat-3
  concept: singular-value-decomposition
  kind: check
  dimension: application
  solved:
  - 'One piece: a number for each row, a number for each column, and its size.'
  parts:
  - kind: number
    ask: How many numbers does one piece take?
    right: 71
    reply: 50 + 20 + 1.
    slips:
    - t: 1000
      note: That’s the whole list.
    - t: 70
      note: Don’t forget the size.
  - kind: number
    ask: How many pieces can you store at most and still use fewer numbers than the list?
    right: 14
    reply: 14 × 71 = 994, and 15 × 71 = 1,065.
    slips:
    - t: 20
      note: 20 pieces rebuild it exactly, and take 1,420 numbers.
  format: steps
  prompt: A price list for 50 districts and 20 years holds 1,000 numbers. You may store pieces in its place.
  reference_answer: One piece takes 71 numbers, so 14 pieces take 994. With 15, the list itself is shorter.
  difficulty: 4
  case_of: rows-that-repeat
- key: one-number-for-each-house
  concept: principal-components
  kind: check
  dimension: application
  solved:
  - Dot the house with the direction, and divide by 5. That’s how far along the direction its shadow falls.
  - Kept squared and lost squared add up to the house’s length squared.
  parts:
  - kind: number
    ask: How far along the main direction does its shadow fall?
    right: 3
    reply: '[5, 0] · [3, 4] = 15, and 15 / 5 = 3.'
    slips:
    - t: 15
      note: Divide that by the length of the direction, 5.
    - t: 0.6
      note: That’s in units of [3, 4]. Divide by 5 only once.
  - kind: number
    ask: How much of the house is lost, squared?
    right: 16
    reply: 25 − 9.
    slips:
    - t: 4
      note: That’s the length of what’s lost. Square it.
    - t: 22
      note: 'Square the 3 first: 25 − 9.'
  format: steps
  prompt: Houses are measured from the average house. The main direction is [3, 4], which is 5 long. One house is
    at [5, 0].
  reference_answer: Its shadow is 3 long. 25 − 9 = 16 is lost, so this house isn’t well described by the one number.
  difficulty: 4
- key: one-number-for-each-house-2
  concept: principal-components
  kind: check
  dimension: application
  solved:
  - 'Undo the steps: stretch the direction, then add the average.'
  parts:
  - kind: number
    ask: How many rooms does it have, going by the one number?
    right: 9
    reply: 2 × 2 + 5.
    slips:
    - t: 4
      note: That’s measured from the average. Add the 5 rooms.
  - kind: number
    ask: And how many baths?
    right: 5
    reply: 2 × 1 + 3.
    slips:
    - t: 2
      note: That’s measured from the average. Add the 3 baths.
  - kind: choice
    ask: Its owner says that it has 4 baths. Who’s right?
    right:
    - The owner, and the one number lost a bit
    wrong:
    - t: The number, it comes from an SVD
      note: It’s a short copy. The house is the original.
    - t: Nobody can know
      note: The owner can count them.
    reply: One number for each house can’t hold everything.
  format: steps
  prompt: 'Someone stored each house as a single number: how many times the main direction [2, 1] it lies from the
    average house. The average house has 5 rooms and 3 baths. One house is stored as 2.'
  reference_answer: 2 × [2, 1] + [5, 3] = [9, 5]. The real house may be a little off that line.
  difficulty: 4
  case_of: one-number-for-each-house
- key: one-number-for-each-house-3
  concept: principal-components
  kind: check
  dimension: application
  solved:
  - What’s left of the roofs once the average is gone?
  - Add the shares until it’s enough.
  parts:
  - kind: number
    ask: What number stands in the roof column for every house, after the average is taken away?
    right: 0
    reply: 1 − 1 = 0. What’s the same for all says nothing about anyone.
    slips:
    - t: 1
      note: 'Take the average away: 1 − 1.'
  - kind: number
    ask: How many components keep at least 85 percent?
    right: 2
    reply: 60 + 30 = 90.
    slips:
    - t: 3
      note: 'Two are enough: they keep 90 percent.'
    - t: 1
      note: The first one alone keeps 60.
  format: steps
  prompt: 'Four columns describe each house: rooms, baths, garden and roofs. Every house has exactly 1 roof. After
    the averages are gone, the components keep 60, 30, 10 and 0 percent of the squares.'
  reference_answer: The roofs vanish with the average, so the last component keeps 0. The first two keep 90 percent.
  difficulty: 4
  case_of: one-number-for-each-house
- key: which-tool
  concept: low-rank-prediction
  kind: check
  dimension: application
  groups:
    SVD:
    - Store a huge price list in far fewer numbers
    PCA:
    - Find what sets the houses apart the most
    Low-rank prediction:
    - Price a type of house that this district never sold
    - Fill the gaps in a list from what is known
  replies:
  - piece: Find what sets the houses apart the most
    note: '“Sets apart” means: from the average.'
  format: sort
  prompt: What do you reach for?
  reference_answer: 'Shorten, compare, or fill in: three uses of the same pieces.'
  difficulty: 3
- key: which-tool-2
  concept: low-rank-prediction
  kind: check
  dimension: application
  groups:
    Take the averages away:
    - The main direction points at the average house
    Bring the columns to one scale:
    - The main direction is all square feet
    Hide some answers:
    - Off by 1 on the known sales, by 50 on new ones
  format: sort
  prompt: Each of these went wrong. What was forgotten?
  reference_answer: Each of the three steps leaves its own trace when it’s missing.
  difficulty: 3
  case_of: which-tool
- key: which-tool-3
  concept: low-rank-prediction
  kind: check
  dimension: application
  groups:
    A gap:
    - No house of this type was ever sold here
    - The owner didn’t fill in the year
    A real 0:
    - The flat has no garden
    - The price didn’t change since last year
  replies:
  - piece: The flat has no garden
    note: Someone looked, and there’s none. That’s an answer.
  format: sort
  prompt: Is that a gap or a real 0?
  reference_answer: A real 0 is an answer. A gap means that nobody knows, so leave it out of the fit.
  difficulty: 3
  case_of: which-tool
- key: a-letter-from-an-owner
  concept: claim-and-evidence
  kind: check
  dimension: application
  code:
  - model    200 + district’s number * type’s number
  - harbor   number 30, from 64 sales
  - type     houseboat, 0 sales so far
  - server   answered in 40 ms
  solved:
  - Say what went wrong in one sentence.
  - Which line would look different if you were wrong?
  parts:
  - kind: choice
    ask: What’s going on?
    right:
    - Houseboats have no number yet, so only the average is left
    wrong:
    - t: The harbor has no number yet, so only the average is left
      note: 'It has one: 30, from 64 sales.'
    - t: The houseboat really is worth 200, like the average house
      note: Maybe. The model can’t know it either way.
    reply: Without a single sale, there’s nothing to fit it to.
  - kind: line
    ask: Tap the line that shows the cause, not the damage.
    right: 3
    miss: Line 2 says that the harbor is well known. Which line shows what isn’t?
    reply: A type that nobody has bought yet. That’s a cold start.
    isLog: true
  - kind: number
    ask: The houseboat is sold in the harbor for 320. What’s the number for houseboats now?
    right: 4
    reply: 120 above the average, and 120 / 30 = 4.
    slips:
    - t: 120
      note: That’s how far above the average it is. Divide by the harbor’s number.
    - t: 290
      note: The two numbers are multiplied, not added.
  format: steps
  prompt: 'An owner writes: “I built the first houseboat in town. You say 200, the same as for everything that you
    know nothing about!” All prices are in thousands of dollars.'
  reference_answer: Without a sale, a type has no number, and the model falls back on the average. One sale gives
    it 120 / 30 = 4.
  difficulty: 4
- key: a-letter-from-an-owner-2
  concept: claim-and-evidence
  kind: check
  dimension: application
  code:
  - columns  rooms (1 to 9), meters to station (200 to 9,000)
  - 'averages taken away: yes'
  - direction [0.00, 1.00]
  - server   answered in 40 ms
  solved:
  - Say what went wrong in one sentence.
  - Which line would look different if you were wrong?
  parts:
  - kind: choice
    ask: What’s going on?
    right:
    - The way to the station wins, because it spreads the most
    wrong:
    - t: The averages are still in there, and they drown the rest
      note: Line 2 says that they’re gone.
    - t: Hut and villa really are alike in nearly everything
      note: They share one number. The rooms were drowned.
    reply: Thousands of meters against a few rooms.
  - kind: line
    ask: Tap the line that shows the cause, not the damage.
    right: 1
    miss: Line 3 is what went wrong. Which line shows why?
    reply: Meters differ by up to 8,800, rooms by 8.
    isLog: true
  - kind: number
    ask: The houses are typically 2,000 meters away from their average, which is 4,000. On one scale, what stands
      there for a house at 7,000 meters?
    right: 1.5
    reply: 3,000 / 2,000.
    slips:
    - t: 3000
      note: Divide by the typical size, 2,000.
    - t: 3.5
      note: 'Take the average away first: 7,000 − 4,000.'
  format: steps
  prompt: 'A buyer writes: “You say that this hut and that villa are nearly the same house, just because they’re
    equally far from the station!”'
  reference_answer: Divide every centered column by its typical size. Then 7,000 meters become 1.5, and the rooms
    count again.
  difficulty: 4
  case_of: a-letter-from-an-owner
- key: a-letter-from-an-owner-3
  concept: claim-and-evidence
  kind: check
  dimension: application
  code:
  - sizes    80, 60, 0, 0
  - kept     the first piece
  - years    2015 to 2025
  - server   answered in 40 ms
  solved:
  - Say what went wrong in one sentence.
  - Which line would look different if you were wrong?
  parts:
  - kind: choice
    ask: What’s going on?
    right:
    - The piece that sets the old town apart was dropped
    wrong:
    - t: The old town’s real prices were never in the table
      note: Nothing in the log says so. Look at what was kept.
    - t: A short list can never show a falling price
      note: It can, with the second piece in it.
    reply: The first piece only holds what all districts share.
  - kind: line
    ask: Tap the line that shows the cause, not the damage.
    right: 2
    miss: Line 1 shows that there are two strong pieces. Which line shows that one is missing?
    reply: One piece, and the second is almost as large as the first.
    isLog: true
  - kind: number
    ask: How many percent of the squares does the short list hold?
    right: 64
    reply: 80 × 80 = 6,400, out of 6,400 + 3,600.
    slips:
    - t: 57
      note: Square the sizes first.
    - t: 36
      note: That’s the part that was dropped.
  format: steps
  prompt: 'The mayor of the old town writes: “Prices rose everywhere, and here they fell. In your short price list,
    ours go up like all the others!”'
  reference_answer: The sizes are 80 and 60, so 36 percent of the squares were thrown away. With both pieces, the
    list is exact.
  difficulty: 4
  case_of: a-letter-from-an-owner
- key: pieces-recall-1
  concept: symmetric-matrices
  kind: end_check
  stage: recall
  dimension: application
  groups:
    Symmetric matrix:
    - Write down who is friends with whom
    SVD:
    - Store a huge table as a few short lists
    PCA:
    - Find what sets students apart the most
  format: sort
  prompt: Which idea helps with each job?
  reference_answer: The SVD is built from a symmetric matrix, and PCA is built from the SVD.
  difficulty: 2
- key: pieces-distinguish-1
  concept: principal-components
  kind: end_check
  stage: distinguish
  dimension: analysis
  groups:
    Take the average away:
    - Every shoe in the table is around size 40
    Bring to one scale:
    - Age in years next to income in dollars
    Neither, it’s ready:
    - Centered columns that all have a typical size of 1
  format: sort
  prompt: What has to happen before you look for the main direction?
  reference_answer: First the middle, then the units.
  difficulty: 3
- key: pieces-transfer-1
  concept: singular-value-decomposition
  kind: end_check
  stage: transfer
  dimension: application
  options:
  - text: To rebuild the big table of tastes from a few pieces
    correct: true
  - text: To rank songs by age
    note: Age needs one number, and no listener.
  - text: To save every play exactly
    note: Five numbers can’t hold that. They hold the pattern.
  format: choice
  prompt: A music app stores 5 numbers for each listener and 5 for each song. What for?
  reference_answer: 'Five pieces: one number for each listener and each song in every piece.'
  difficulty: 3
- key: pieces-connect-1
  concept: low-rank-prediction
  kind: end_check
  stage: connect
  dimension: synthesis
  options:
  - text: They look for the closest answer that is allowed
    correct: true
  - text: They all find an exact answer
    note: They’re for cases where there’s none.
  - text: They all need a square table
    note: None of them does.
  format: choice
  prompt: Projections, line fits, PCA and filled-in tables all use least squares. What do they share?
  reference_answer: Allowed is a line, a few columns, a few directions. Closest means the smallest squared misses.
  difficulty: 3
- key: pieces-connect-2
  concept: held-out-testing
  kind: end_check
  stage: connect
  dimension: synthesis
  options:
  - text: Answers that you hid from the model
    correct: true
  - text: The known answers
    note: They always vote for more directions.
  - text: The one with the most directions
    note: It fits the known answers best, and the hidden ones often worst.
  format: choice
  prompt: PCA and low-rank prediction both ask you how many directions to keep. Who should decide?
  reference_answer: Try a few numbers of directions, and keep the one that does best on hidden answers.
  difficulty: 3
- key: top-left
  concept: symmetric-matrices
  kind: end_check
  stage: apply
  dimension: application
  answer: 4
  tolerance: 0
  format: numeric
  prompt: A symmetric matrix stretches [1, 1] by 6 and [1, −1] by 2. What’s its **top left** number?
  reference_answer: '[1, 0] is half of [1, 1] plus half of [1, −1]. It lands on [3, 3] + [1, −1] = [4, 2].'
  difficulty: 2
- key: how-many-rows
  concept: symmetric-matrices
  kind: end_check
  stage: apply
  dimension: application
  answer: 3
  tolerance: 0
  format: numeric
  prompt: A list has 7 houses as rows and 3 facts about each as columns. How many rows does `A.T @ A` have?
  reference_answer: It compares facts with facts, so it’s 3 by 3.
  difficulty: 2
- key: crossing-partner
  concept: symmetric-matrices
  kind: end_check
  stage: apply
  dimension: application
  answer: 6
  tolerance: 0
  format: numeric
  prompt: A symmetric matrix stretches [2, 3] by 5 and [k, −4] by 1. What is k?
  reference_answer: 'The two directions cross at a right angle: 2 × 6 − 3 × 4 = 0.'
  difficulty: 2
- key: four-of-a-kind
  concept: singular-value-decomposition
  kind: end_check
  stage: apply
  dimension: application
  answer: 50
  tolerance: 0
  format: numeric
  prompt: A table has four pieces, all with the size 5. You keep two of them. How many **percent** of the squares
    is that?
  reference_answer: 25 + 25 out of 100. With pieces of the same size, no short copy is good.
  difficulty: 2
- key: double-the-prices
  concept: singular-value-decomposition
  kind: end_check
  stage: apply
  dimension: application
  answer: 14
  tolerance: 0
  format: numeric
  prompt: The largest piece of a price list has the size 7. Then every price doubles. What’s the size of the largest
    piece now?
  reference_answer: The numbers for rows and columns stay, and the size doubles.
  difficulty: 2
- key: the-third-size
  concept: singular-value-decomposition
  kind: end_check
  stage: apply
  dimension: application
  answer: 2
  tolerance: 0
  format: numeric
  prompt: Someone dropped three pieces of a table, with the sizes 4, 3 and one more. All squared misses of the copy
    add up to 29. What’s the third size?
  reference_answer: 16 + 9 = 25, and 29 − 25 = 4, which is 2 × 2.
  difficulty: 2
- key: third-distance
  concept: principal-components
  kind: end_check
  stage: apply
  dimension: application
  answer: 2
  tolerance: 0
  format: numeric
  prompt: 'Three houses, measured from their average: the first two are at 3 and −5 rooms. Where is the third?'
  reference_answer: Distances from an average add up to 0.
  difficulty: 2
- key: share-kept
  concept: principal-components
  kind: end_check
  stage: apply
  dimension: application
  answer: 90
  tolerance: 0
  format: numeric
  prompt: Measured from the average, the squared lengths of all houses add up to 50. The main direction loses 5.
    How many **percent** does it keep?
  reference_answer: 45 out of 50.
  difficulty: 2
- key: back-to-meters
  concept: principal-components
  kind: end_check
  stage: apply
  dimension: application
  answer: 150
  tolerance: 0
  format: numeric
  prompt: 'Sizes were brought to one scale: average 120 square meters, typical size 20. One house stands at 1.5.
    How many square meters does it have?'
  reference_answer: 120 + 1.5 × 20.
  difficulty: 2
- key: number-zero
  concept: low-rank-prediction
  kind: end_check
  stage: apply
  dimension: application
  answer: 250
  tolerance: 0
  format: numeric
  prompt: 'The model: price = 250 + the district’s number × the house type’s number. Garages have the number 0.
    What does it say for a garage in a district with the number 40?'
  reference_answer: 40 × 0 = 0, so only the average is left.
  difficulty: 2
- key: same-house-elsewhere
  concept: low-rank-prediction
  kind: end_check
  stage: apply
  dimension: application
  answer: 115
  tolerance: 0
  format: numeric
  prompt: 'The model: price = 100 + the district’s number × the house type’s number. In a district with the number
    8, a type sold for 140. What would it cost where the district’s number is 3?'
  reference_answer: The type’s number is 40 / 8 = 5, and 100 + 3 × 5 = 115.
  difficulty: 2
- key: two-numbers-each
  concept: low-rank-prediction
  kind: end_check
  stage: apply
  dimension: application
  answer: 110
  tolerance: 0
  format: numeric
  prompt: This time, every district and every house type has **two** hidden numbers. The average is 100, a district
    has [3, −1], and a type has [10, 20]. What price does the model say?
  reference_answer: 3 × 10 − 1 × 20 = 10, and 100 + 10 = 110.
  difficulty: 2
- key: left-for-the-fit
  concept: held-out-testing
  kind: end_check
  stage: apply
  dimension: application
  answer: 2000
  tolerance: 0
  format: numeric
  prompt: 2,500 sales are known, and one in five is hidden. How many are left for the fit?
  reference_answer: 500 are hidden.
  difficulty: 2
- key: better-than-a-guess
  concept: held-out-testing
  kind: end_check
  stage: apply
  dimension: application
  answer: 25
  tolerance: 0
  format: numeric
  prompt: On hidden houses, a model is typically off by 9. Always saying the average is off by 12. By how many **percent**
    is the model’s miss smaller?
  reference_answer: 3 less than 12, and 3 / 12 is a quarter.
  difficulty: 2
- key: what-to-promise
  concept: held-out-testing
  kind: end_check
  stage: apply
  dimension: application
  answer: 8
  tolerance: 0
  format: numeric
  prompt: A model is off by 2 on the sales it was fitted to, and by 8 on hidden ones. Which typical miss do you
    promise for new houses?
  reference_answer: 'New houses are like the hidden ones: the model has never seen them.'
  difficulty: 2
---
## Checkpoint {#checkpoint}
<!-- locator: Idea 1 -->
<!-- concept: symmetric-matrices -->
<!-- short -->

The company that prices houses now wants to do it for the whole town: every district, every type of house, every year.

Keep paper and a pencil ready: you’ll work out many answers yourself.

<!-- task: a-table-with-holes -->

<!-- task: rows-that-repeat -->

<!-- task: houses-as-dots -->

<!-- task: what-would-it-cost -->

<!-- task: two-districts -->

<!-- task: a-shorter-price-list -->

<!-- task: can-you-trust-the-model -->

<!-- task: one-number-for-each-house -->

<!-- task: which-tool -->

<!-- task: a-letter-from-an-owner -->

### Unit done
You can take a table apart, keep what matters, fill in what nobody told you, and check whether it’s true.

That was the last unit. What’s left is the big one: **a movie recommender with four planted faults**.

## The unit on one page {#full-checkpoint}
<!-- locator: Full text -->

- **Symmetric matrices** only stretch, along directions that cross at right angles. Split, stretch, add.
- **SVD:** any table is a sum of pieces. A piece is a size, a number for each row and a number for each column. Keep the largest: the squared sizes say how much that keeps.
- **PCA:** take the averages away, bring the columns to one scale, then use the SVD. The first direction is the one that sets the rows apart the most.
- **Low-rank prediction:** fit a few hidden numbers to what you know, and use them for what you don’t. A gap isn’t a 0.
- **Held-out testing:** hide some answers before you fit. Only answers that the model never saw tell you how good it is.
