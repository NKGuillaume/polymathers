---
slug: checkpoint-house-prices
title: 'Checkpoint: house prices'
objectives:
- Use every idea of the unit in a new setting
- Work out fits and projections by hand
- Pick the right idea when nobody tells you which one it is
concepts:
- orthogonal-projection
- least-squares-fit
- residuals
- unstable-fits
- ridge-regression
exercises:
- key: the-new-bus-stop
  concept: orthogonal-projection
  kind: check
  dimension: application
  solved:
  - Draw the road and the house.
  - The shortest way meets the road at a right angle.
  - Halfway is the average of the two spots.
  parts:
  - kind: number
    ask: How far across is the spot nearest to [7, 4]?
    right: 3
    reply: 7 × 1 + 4 × 2 = 15, and 15 / 5 = 3. The spot is [3, 6].
    slips:
    - t: 7
      note: That’s the house. The spot has to be on the road.
    - t: 2
      note: That’s straight across from the house, on [2, 4]. A shorter way crosses the road at a right angle.
  - kind: number
    ask: How far across is the bus stop?
    right: 4
    reply: The other spot is [5, 10], and halfway between 3 and 5 is 4.
    slips:
    - t: 5
      note: That’s the spot nearest to the second house.
    - t: 3
      note: That’s the spot nearest to the first house.
  format: steps
  prompt: A straight road runs from [0, 0] through [1, 2]. Two houses stand at [7, 4] and at [1, 12]. The bus stop
    goes exactly halfway between the two spots on the road that are nearest to them.
  reference_answer: The nearest spots are [3, 6] and [5, 10], so the stop is at [4, 8].
  difficulty: 3
- key: the-new-bus-stop-2
  concept: orthogonal-projection
  kind: check
  dimension: application
  solved:
  - Draw the road and the house.
  - The shortest way meets the road at a right angle.
  parts:
  - kind: number
    ask: How long is the shortest path from [5, 5], squared?
    right: 5
    reply: 15 / 5 = 3, so it ends at [6, 3]. The path is [−1, 2], squared 5.
    slips:
    - t: 50
      note: That’s the way to [0, 0]. Another spot on the road is closer.
  - kind: number
    ask: And from [6, −2], squared?
    right: 20
    reply: 10 / 5 = 2, so it ends at [4, 2]. The path is [2, −4], squared 20.
    slips:
    - t: 40
      note: That’s the way to [0, 0]. Another spot on the road is closer.
  format: steps
  prompt: A straight road runs from [0, 0] through [2, 1]. One house stands at [5, 5], another one at [6, −2]. Both
    want a short path to the road.
  reference_answer: '[5, 5] is 5 away from the road, squared, and [6, −2] is 20 away.'
  difficulty: 3
  case_of: the-new-bus-stop
- key: the-new-bus-stop-3
  concept: orthogonal-projection
  kind: check
  dimension: application
  solved:
  - The way from the stop to the house crosses the road at a right angle.
  - So its two parts have to cancel out.
  parts:
  - kind: number
    ask: How far up is the house?
    right: 7
    reply: 'From the stop it’s 3 to the left, so it has to be 3 up: [−3, 3].'
    slips:
    - t: 4
      note: Then the way would be [−3, 0], and that doesn’t cross the road at a right angle.
    - t: 1
      note: Then the house would stand on the road.
  - kind: choice
    ask: Could another house have the same nearest spot?
    right:
    - Yes, any house on the line across the road there
    wrong:
    - t: No, each house has its own spot
      note: 'Try [5, 3]: 8 / 2 = 4 as well.'
    - t: Only one on the other side
      note: There’s a whole line of them, on both sides.
    reply: '[6, 2] and [3, 5] too: they all add up to 8.'
  format: steps
  prompt: A straight road runs from [0, 0] through [1, 1]. The bus stop at [4, 4] is the nearest spot on the road
    for a certain house. The house is 1 across.
  reference_answer: The way from [4, 4] to the house is [−3, 3], so the house is at [1, 7].
  difficulty: 3
  case_of: the-new-bus-stop
- key: two-streets
  concept: orthogonal-bases
  kind: check
  dimension: application
  solved:
  - Do the two directions cross at a right angle?
  - Then each shadow tells you how far to go that way.
  parts:
  - kind: number
    ask: How many times [2, 1]?
    right: 2
    reply: (6 + 4) / 5 = 2.
    slips:
    - t: 10
      note: Divide by [2, 1] · [2, 1], which is 5.
  - kind: number
    ask: How many times [−1, 2]?
    right: 1
    reply: (−3 + 8) / 5 = 1.
    slips:
    - t: 5
      note: Divide by [−1, 2] · [−1, 2], which is 5.
  format: steps
  prompt: In this town, streets run along [2, 1] and along [−1, 2]. You start at [0, 0] and want to reach a house
    at [3, 4], using only these two directions.
  reference_answer: 2 × [2, 1] + 1 × [−1, 2] = [4, 2] + [−1, 2] = [3, 4].
  difficulty: 4
- key: two-streets-2
  concept: orthogonal-bases
  kind: check
  dimension: application
  solved:
  - What do two such shadows add up to?
  - So what’s left for the second one?
  parts:
  - kind: number
    ask: How far across is its nearest spot on the second street?
    right: -2
    reply: 3 − 5 = −2.
    slips:
    - t: 2
      note: The first spot is further across than the house, so the second one has to go back.
    - t: 8
      note: The two spots add up to the house. Take the first one away.
  - kind: number
    ask: And how far up?
    right: 2
    reply: 7 − 5 = 2.
    slips:
    - t: 12
      note: The two spots add up to the house. Take the first one away.
  format: steps
  prompt: Two streets cross at [0, 0], at a right angle. A house stands at [3, 7]. Its nearest spot on the first
    street is [5, 5]. The map with the second street is lost.
  reference_answer: The streets cross at a right angle, so the two spots add up to the house. [3, 7] − [5, 5] =
    [−2, 2].
  difficulty: 4
  case_of: two-streets
- key: two-streets-3
  concept: orthogonal-bases
  kind: check
  dimension: application
  solved:
  - What was the spot on the first street?
  - That street runs straight across, so what does the spot tell you?
  - '[4, 4] is the shadow on [1, 1]. What do the house’s two numbers add up to?'
  parts:
  - kind: number
    ask: How far across is the house really?
    right: 2
    reply: The first spot is [6, 4] − [4, 4] = [2, 0], and it lies straight below the house.
    slips:
    - t: 6
      note: That’s the wrong address.
    - t: 4
      note: That’s the spot on the second street.
  - kind: number
    ask: And how far up?
    right: 6
    reply: '[4, 4] means that the two numbers add up to 8, and one of them is 2.'
    slips:
    - t: 4
      note: That’s the wrong address.
    - t: 0
      note: That’s the spot on the first street. The house is somewhere above it.
  - kind: choice
    ask: Why was his address wrong?
    right:
    - The two streets share a direction
    wrong:
    - t: One of the spots was wrong
      note: Both were right. It’s the adding that fails.
    - t: Nearest spots never add up to the house
      note: They do when the streets cross at a right angle.
    reply: '[1, 0] · [1, 1] = 1, so a part was counted twice.'
  format: steps
  prompt: One street runs along [1, 0], another one along [1, 1]. A surveyor added a house’s nearest spots on the
    two and wrote down [6, 4] as its address. That’s wrong. The spot on the second street was [4, 4].
  reference_answer: The first spot is [2, 0], so the house is 2 across. The second one is [4, 4], so 2 + 6 = 8.
    The house is at [2, 6].
  difficulty: 4
  case_of: two-streets
- key: what-is-a-room-worth
  concept: least-squares-fit
  kind: check
  dimension: application
  solved:
  - How far off is k = 60 at each house?
  - Misses times rooms should add up to 0. How far from 0 are they?
  - Moving k up by 1 takes rooms × rooms off that sum, for every house.
  parts:
  - kind: number
    ask: With k = 60, what do misses times rooms add up to?
    right: 50
    reply: 'The misses are 20 and 10: 1 × 20 + 3 × 10.'
    slips:
    - t: 30
      note: Multiply each miss by its rooms before you add.
    - t: 0
      note: Then 60 would be the best k. Work out both misses.
  - kind: choice
    ask: What does that tell you about 60?
    right:
    - It’s too low
    wrong:
    - t: It’s too high
      note: Both houses cost more than 60 a room.
    - t: It’s the best k
      note: Then the sum would be 0.
    reply: The sum is above 0, so the houses with more rooms still want more.
  - kind: number
    ask: What’s the best k?
    right: 65
    reply: 1 × 1 + 3 × 3 = 10, and 50 / 10 = 5 more than 60.
    slips:
    - t: 110
      note: Divide the 50 by the rooms dotted with themselves first.
    - t: 55
      note: The houses cost more than the ad says, so k goes up.
  format: steps
  prompt: 'An ad says: “In this town, a room is worth 60.” Two houses were sold: 1 room for 80, and 3 rooms for
    190. The model is: price = k × rooms. All prices are in thousands of dollars.'
  reference_answer: At k = 60, misses times rooms add up to 50. Divided by 1 + 9 = 10, that’s 5 to go, so k = 65.
    The misses are then 15 and −5, and 15 − 15 = 0.
  difficulty: 4
- key: what-is-a-room-worth-2
  concept: least-squares-fit
  kind: check
  dimension: application
  solved:
  - How far off is the model at the first house?
  - Misses times rooms have to add up to 0.
  parts:
  - kind: number
    ask: By how much does the model miss the second house?
    right: -10
    reply: 1 × 30 + 3 × miss = 0, so the miss is −10.
    slips:
    - t: -30
      note: 'Each miss is multiplied by the rooms first: 3 × miss has to be −30.'
    - t: 30
      note: The two have to cancel out, so this one is below 0.
  - kind: number
    ask: So what did the second house cost?
    right: 110
    reply: 3 × 40 − 10 = 110.
    slips:
    - t: 120
      note: That’s what the model says. The house cost 10 less.
  format: steps
  prompt: The best price for a room, going by two houses, is k = 40. The first house has 1 room and cost 70. The
    second one has 3 rooms, and its price is smudged. All prices are in thousands of dollars.
  reference_answer: 'The misses are 30 and −10, since 1 × 30 + 3 × −10 = 0. So the second house cost 110. Check:
    (70 + 330) / 10 = 40.'
  difficulty: 4
  case_of: what-is-a-room-worth
- key: what-is-a-room-worth-3
  concept: least-squares-fit
  kind: check
  dimension: application
  solved:
  - Every dot moves up by 10.
  - Which line misses the new dots by as much as the old line missed the old ones?
  parts:
  - kind: number
    ask: What’s the start of the best line now?
    right: 40
    reply: 'The whole line moves up with the dots: 30 + 10.'
    slips:
    - t: 30
      note: Then it would miss every house by 10 more.
  - kind: number
    ask: And its slope?
    right: 40
    reply: All houses went up by the same amount, so size makes the same difference as before.
    slips:
    - t: 50
      note: The 10 doesn’t depend on the size. It belongs to the start.
    - t: 44
      note: That would be 10 percent more. The tax is the same for every house.
  - kind: choice
    ask: What happened to the misses?
    right:
    - Nothing, they’re the same
    wrong:
    - t: Each one grew by 10
      note: They would, if the line had stayed.
    - t: They’re all 0 now
      note: The dots are as scattered as before.
    reply: Dots and line moved together.
  format: steps
  prompt: The best line for a list of houses is price = 40 × size + 30. Then a new tax makes every house exactly
    10 more expensive.
  reference_answer: 'The line moves up with the dots: price = 40 × size + 40, with the same misses.'
  difficulty: 4
  case_of: what-is-a-room-worth
- key: two-agents
  concept: least-squares-fit
  kind: check
  dimension: application
  solved:
  - Work out the three misses of each agent.
  - Square them and add them up.
  parts:
  - kind: number
    ask: What do A’s squared misses add up to?
    right: 2
    reply: The misses are −1, 1 and 0.
    slips:
    - t: 0
      note: Square them first. Plain misses cancel out.
  - kind: number
    ask: And B’s?
    right: 1.5
    reply: 'The misses are −0.5, 1 and −0.5: 0.25 + 1 + 0.25.'
    slips:
    - t: 0
      note: Square them first. Plain misses cancel out.
  - kind: choice
    ask: Can any line do better than B?
    right:
    - 'No'
    wrong:
    - t: Yes, one that hits a house
      note: A hits one, and it’s worse.
    - t: Nobody can know
      note: Two sums tell you, and both are 0.
    reply: 'B’s misses add up to 0, and so do the misses times size: −0.5 + 2 − 1.5.'
  format: steps
  prompt: Two agents drew a line for three houses with sizes 1, 2 and 3 and prices 2, 6 and 7. Agent A says 2 ×
    size + 1. Agent B says 2.5 × size.
  reference_answer: A gets 2 and B gets 1.5. Both of B’s sums are 0, so B has the best line there is.
  difficulty: 4
- key: two-agents-2
  concept: least-squares-fit
  kind: check
  dimension: application
  solved:
  - One of the two sums is enough to find the last miss.
  - Use the other one to check.
  parts:
  - kind: number
    ask: By how much does it miss the fourth?
    right: 2
    reply: 3 − 4 − 1 + 2 = 0. And 3 − 8 − 3 + 8 = 0 as well.
    slips:
    - t: -2
      note: Then they’d add up to −4.
  - kind: choice
    ask: A fifth house lies exactly on this line. What happens to the best line?
    right:
    - Nothing, it stays
    wrong:
    - t: It moves toward the new house
      note: The house is on it already.
    - t: It gets steeper
      note: Nothing is left over that could tilt it.
    reply: The new miss is 0, so both sums are still 0.
  format: steps
  prompt: Four houses have the sizes 1, 2, 3 and 4. The best line, with a slope and a start, misses the first three
    by 3, −4 and −1.
  reference_answer: The misses of the best line add up to 0, so the last one is 2. A house on the line changes nothing.
  difficulty: 4
  case_of: two-agents
- key: two-agents-3
  concept: least-squares-fit
  kind: check
  dimension: application
  solved:
  - What does the line say for that house?
  - How large is its miss?
  parts:
  - kind: number
    ask: What does the line say for size 10?
    right: 25
    reply: 2 × 10 + 5.
  - kind: choice
    ask: What happens to the best line when he adds the house?
    right:
    - Nothing, it stays
    wrong:
    - t: It turns toward the new house
      note: The house lies on it already.
    - t: It has to be worked out again to know
      note: Both sums only get a 0 more. They’re still 0.
    reply: The new miss is 0, so nothing pulls on the line.
  - kind: number
    ask: His next house has size 10 too, and was sold for 31. By how much does the line miss it?
    right: 6
    reply: 31 − 25. Now the line will move up a little.
    slips:
    - t: -6
      note: Start from the price, and take the line’s number away.
  format: steps
  prompt: 'An agent works out the best line for his houses, and it says: price = 2 × size + 5. He then notices that
    he forgot a house of size 10, sold for 25. All prices are in thousands of dollars.'
  reference_answer: A house on the line changes nothing. One that lies 6 above it pulls the line up.
  difficulty: 4
  case_of: two-agents
- key: would-the-bank-lend
  concept: residuals
  kind: check
  dimension: application
  solved:
  - What may the average square be?
  - So what may the four squares add up to?
  parts:
  - kind: number
    ask: What may all four squares add up to at most?
    right: 100
    reply: The average square may be 25, and 4 × 25 = 100.
    slips:
    - t: 25
      note: That’s for one house. There are four.
    - t: 20
      note: That’s 4 × 5. Square the 5 first.
  - kind: number
    ask: By how much may the line miss the fourth house at most?
    right: 7
    reply: 1 + 25 + 25 = 51. That leaves 49, and 7 × 7 = 49.
    slips:
    - t: 49
      note: That’s the square. Take the root.
    - t: 5
      note: The first house was missed by only 1, so there’s some room left.
    - t: 9
      note: 'That works with plain sizes: 20 − 11. Work with squares.'
  format: steps
  prompt: A bank uses a line only if its typical miss is 5 or less. On three houses, it missed by 1, −5 and 5. The
    fourth house gets sold tomorrow.
  reference_answer: The squares may add up to 100, and 51 are used. 49 are left, so the line may miss by 7.
  difficulty: 3
- key: would-the-bank-lend-2
  concept: residuals
  kind: check
  dimension: application
  solved:
  - A miss below 0 means that the line said too much.
  - Read them as one sweep.
  parts:
  - kind: number
    ask: What do the misses add up to?
    right: 0
    reply: −60 + 60. So the line is neither too high nor too low overall.
  - kind: choice
    ask: What’s wrong with it?
    right:
    - The prices follow a curve
    wrong:
    - t: Nothing, they add up to 0
      note: The misses of every best line do.
    - t: One house is odd
      note: No single miss stands out. The whole row bends.
    reply: Too much at both ends, too little in the middle.
  - kind: choice
    ask: What will it say about an even larger house?
    right:
    - Too much, most likely
    wrong:
    - t: Too little, most likely
      note: 'At the large end the miss is −30: the line said too much there.'
    - t: Exactly right
      note: It was off by 30 at the last one already.
    reply: The misses go down at the large end, and the curve goes on.
  format: steps
  prompt: A line gives a price for every size. From the smallest house to the largest, it missed by −30, 10, 40,
    10 and −30.
  reference_answer: 'The misses bend: below, above, below. A line is the wrong shape, and past the largest house
    it says too much.'
  difficulty: 3
  case_of: would-the-bank-lend
- key: would-the-bank-lend-3
  concept: residuals
  kind: check
  dimension: application
  solved:
  - Take the upper end of “give or take”.
  - Which size brings it to 200?
  - Where was the typical miss measured?
  parts:
  - kind: number
    ask: How large a home can they look for, if even the upper end should be affordable?
    right: 55
    reply: 3 × 55 + 20 = 185, and 185 + 15 = 200.
    slips:
    - t: 60
      note: Then the line itself says 200, and it can be 15 more.
    - t: 65
      note: That’s the lower end. They want to be safe.
  - kind: choice
    ask: A castle with 2,000 square meters is for sale too. What does the line know about its price?
    right:
    - Nothing
    wrong:
    - t: 6,020, give or take 15
      note: The 15 was measured on homes up to 150 square meters.
    - t: 6,020, give or take 300
      note: Where should the 300 come from? Nobody has measured it.
    reply: Nobody has checked the line anywhere near 2,000.
  format: steps
  prompt: 'A line was fitted to homes from 30 to 150 square meters: price = 3 × size + 20. It’s typically off by
    15. A family has 200 to spend. All prices are in thousands of dollars.'
  reference_answer: 'At 55 square meters: 185, give or take 15, so 200 at the upper end. For the castle, the line
    knows nothing.'
  difficulty: 3
  case_of: would-the-bank-lend
- key: one-more-sale
  concept: unstable-fits
  kind: check
  dimension: application
  solved:
  - The line turns around the first house.
  - How many times as far away is 150 as 100?
  parts:
  - kind: number
    ask: The second house turns out to cost 1 more. By how much does the answer for 150 move?
    right: 6
    reply: From 90 to 150 it’s 60, and from 90 to 100 it’s 10. So 6 times as far, and 6 times as much.
    slips:
    - t: 1
      note: Only at 100 does it move by 1. Further out it moves more.
    - t: 5
      note: Count from the first house, at 90. That’s where the line turns.
  - kind: number
    ask: By how much would it move if the first house had 50 square meters, not 90?
    right: 2
    reply: From 50 to 150 it’s 100, and from 50 to 100 it’s 50.
    slips:
    - t: 6
      note: The line turns around 50 now.
  format: steps
  prompt: Two houses were sold, with 90 and 100 square meters. A line through both gives the price of a house with
    150. All prices are in thousands of dollars.
  reference_answer: With 90 and 100, every error becomes 6 times as large at 150. With 50 and 100, only twice.
  difficulty: 4
- key: one-more-sale-2
  concept: unstable-fits
  kind: check
  dimension: application
  solved:
  - Try a house with 1 room and 2 windows.
  - Which other numbers give the same price?
  parts:
  - kind: number
    ask: Another run gives rooms the number −50. Which number for windows gives the same prices?
    right: 50
    reply: −50 + 2 × 50 = 50 for each room.
    slips:
    - t: 100
      note: Each room has 2 windows, so half of that is enough.
  - kind: choice
    ask: What can you say about what a window is worth?
    right:
    - Nothing, from this table
    wrong:
    - t: 50 each
      note: That’s one of endlessly many splits.
    - t: 0, as the first run said
      note: That’s one of endlessly many splits.
    reply: Rooms and windows always go together, so any split fits.
  format: steps
  prompt: 'In every house of a table, there are exactly 2 windows for each room. A model says: price = 50 × rooms
    + 0 × windows. All prices are in thousands of dollars.'
  reference_answer: Windows are an exact twin of rooms. The price of a whole house is settled, and the split between
    the two isn’t.
  difficulty: 4
  case_of: one-more-sale
- key: one-more-sale-3
  concept: unstable-fits
  kind: check
  dimension: application
  solved:
  - The line turns around the first sale.
  - How far does it swing at each size, compared with the second sale?
  parts:
  - kind: number
    ask: The sale at 120 is 1 too high. At which size, above 100, is the line 3 too high?
    right: 160
    reply: 'Three times as far from 100 as 120 is: 100 + 60.'
    slips:
    - t: 180
      note: Count from the first sale, at 100. That’s where the line turns.
    - t: 360
      note: Count from the first sale, at 100. That’s where the line turns.
  - kind: number
    ask: How far off is it at 90?
    right: -0.5
    reply: Half as far as from 100 to 120, and on the other side.
    slips:
    - t: 0.5
      note: On the other side of 100, the line goes down.
    - t: -10
      note: That’s the distance in square meters. How far does the line move there?
  - kind: choice
    ask: Where would a third sale calm the line the most?
    right:
    - Far away, at 200
    wrong:
    - t: At 110, in between
      note: The line is steady there already.
    - t: At 120, next to the second one
      note: That helps a bit. Far out, a sale has a much longer lever.
    reply: The further out it lies, the less the line can swing.
  format: steps
  prompt: A line is held up by two sales, at 100 and at 120 square meters. Prices are always a bit off, so the agent
    asks where that matters. All prices are in thousands of dollars.
  reference_answer: From 100 to 120 is 20, so at 160 every error is 3 times as large, and at 90 it’s half as large,
    the other way around. A sale far out holds the line best.
  difficulty: 4
  case_of: one-more-sale
- key: the-quiet-street
  concept: ridge-regression
  kind: check
  dimension: application
  solved:
  - The pull goes to the bottom only.
  - Both streets get the same pull.
  parts:
  - kind: number
    ask: How large does the pull have to be?
    right: 4
    reply: 60 / 6 = 10, and 6 = 2 + 4.
    slips:
    - t: 6
      note: That’s the whole bottom. 2 of it is there already.
    - t: 20
      note: The pull isn’t taken away from k. It’s added to the bottom.
  - kind: number
    ask: What does the same pull do to Main Street? What’s its k?
    right: 28.8
    reply: 2,880 / (96 + 4) = 28.8.
    slips:
    - t: 30
      note: That’s without the pull.
    - t: 10
      note: Main Street has far more data. Work it out.
  format: steps
  prompt: For each street, k says how much more a room costs than usual. Without a pull, k is 30 for both Quiet
    Lane (60 / 2, one house sold) and Main Street (2,880 / 96, many sold). The agent wants a pull that brings Quiet
    Lane down to 10. All prices are in thousands of dollars.
  reference_answer: A pull of 4 brings Quiet Lane from 30 to 10, and Main Street only to 28.8. Little data is pulled
    hard.
  difficulty: 4
- key: the-quiet-street-2
  concept: ridge-regression
  kind: check
  dimension: application
  solved:
  - First find the top of the fraction.
  - Then ask which bottom gives 4.
  parts:
  - kind: number
    ask: What’s the top of the fraction?
    right: 60
    reply: 12 × 5.
    slips:
    - t: 2.4
      note: k is top / bottom, so the top is k × bottom.
  - kind: number
    ask: So how large was the pull?
    right: 10
    reply: 60 / 15 = 4, and 15 = 5 + 10.
    slips:
    - t: 15
      note: That’s the whole bottom. 5 of it was there before.
    - t: 8
      note: The pull is added to the bottom. It isn’t taken away from k.
  format: steps
  prompt: Someone forgot to write down the pull. Without it, k was 12, and the bottom of the fraction was 5. With
    it, k is 4.
  reference_answer: 60 / 5 = 12 and 60 / (5 + 10) = 4, so the pull was 10.
  difficulty: 4
  case_of: the-quiet-street
- key: the-quiet-street-3
  concept: ridge-regression
  kind: check
  dimension: application
  solved:
  - Add up all the sales, real and made-up.
  - Divide by how many there are now.
  parts:
  - kind: number
    ask: What does the site show for New Road?
    right: 20
    reply: 80 / 4 = 20.
    slips:
    - t: 80
      note: The 3 made-up sales count too.
  - kind: number
    ask: And for Old Road?
    right: 68
    reply: 17 × 80 / 20 = 68.
    slips:
    - t: 80
      note: The 3 made-up sales count too.
    - t: 20
      note: 17 real sales outweigh 3 made-up ones.
  format: steps
  prompt: A site mixes 3 made-up sales at “0 above normal” into the average of every street. New Road had one sale,
    80 above normal. Old Road had 17, also 80 above normal on average. All prices are in thousands of dollars.
  reference_answer: New Road drops from 80 to 20, and Old Road only to 68. That’s a pull toward 0.
  difficulty: 4
  case_of: the-quiet-street
- key: one-house-far-off
  concept: residuals
  kind: check
  dimension: application
  solved:
  - Square, average, take the root.
  - Then do it again without the last house.
  parts:
  - kind: number
    ask: What’s the typical miss?
    right: 4
    reply: (4 + 4 + 4 + 4 + 64) / 5 = 16, and the root is 4.
    slips:
    - t: 1.6
      note: That lets the pluses and minuses cancel out. Square first.
    - t: 16
      note: That’s the average square. Take the root.
    - t: 3.2
      note: That’s the average of the plain sizes. Square first, and take the root at the end.
  - kind: number
    ask: And without the fifth house?
    right: 2
    reply: 16 / 4 = 4, and the root is 2.
    slips:
    - t: 4
      note: That’s the average square. Take the root.
  - kind: choice
    ask: What do you do with the fifth house?
    right:
    - Find out what’s special about it
    wrong:
    - t: Delete it, then the number looks better
      note: It would. And nobody would ever know what the model can’t see.
    - t: Ignore it, 8 is normal
      note: It’s four times as far off as the others.
    reply: Maybe it was sold to a cousin. Maybe it has a pool that nobody wrote down.
  format: steps
  prompt: A line missed five houses by 2, −2, 2, −2 and 8.
  reference_answer: One house doubles the typical miss from 2 to 4. That’s a reason to look at it, not to hide it.
  difficulty: 4
- key: one-house-far-off-2
  concept: residuals
  kind: check
  dimension: application
  solved:
  - Square, average, take the root, for each agent.
  - What would you change about each line?
  parts:
  - kind: number
    ask: What’s A’s typical miss?
    right: 3
    reply: The average square is 9.
  - kind: number
    ask: And B’s?
    right: 3
    reply: 36 / 4 = 9, and the root is 3.
    slips:
    - t: 1.5
      note: That’s the average of the plain sizes. Square first.
    - t: 6
      note: That’s the largest one, not the typical one.
  - kind: choice
    ask: Which line is easy to improve?
    right:
    - 'A’s: move it up by 3'
    wrong:
    - t: 'B’s: move it up by 6'
      note: Then it misses the other three.
    - t: Neither, they’re equally good
      note: The one number is the same. The misses tell another story.
    reply: Then it hits all four.
  format: steps
  prompt: Agent A’s line misses four houses by 3, 3, 3 and 3. Agent B’s line misses them by 0, 0, 0 and 6.
  reference_answer: Both have a typical miss of 3. A’s misses all go the same way, so moving the line up by 3 removes
    them all.
  difficulty: 4
  case_of: one-house-far-off
- key: one-house-far-off-3
  concept: residuals
  kind: check
  dimension: application
  solved:
  - First all four houses, then only the size you need.
  parts:
  - kind: number
    ask: What’s the typical miss for all four?
    right: 7
    reply: (25 + 25 + 25 + 121) / 4 = 49, and the root is 7.
    slips:
    - t: 6.5
      note: That’s the average of the plain sizes. Square first.
    - t: 49
      note: That’s the average square. Take the root.
  - kind: number
    ask: A **small** house is for sale. Going by the houses of its size, how far off will the line typically be?
    right: 5
    reply: All three small ones were missed by 5.
    slips:
    - t: 7
      note: That mixes in the large house.
  - kind: choice
    ask: What’s wrong with “give or take 7” for everyone?
    right:
    - It’s too much for small houses and too little for large ones
    wrong:
    - t: Nothing, it’s the correct number
      note: It’s correct for all four together, and for nobody in particular.
    - t: It should be 0, since misses cancel out
      note: Squares don’t cancel out.
    reply: The misses grow with the size.
  format: steps
  prompt: A line missed three small houses by 5, −5 and 5, and a large one by 11.
  reference_answer: 7 for all, 5 for the small ones, 11 for the large one. If misses grow with the size, one number
    is not enough.
  difficulty: 4
  case_of: one-house-far-off
- key: steady-or-not
  concept: unstable-fits
  kind: check
  dimension: application
  solved:
  - The two columns always grow together.
  - What does one more square meter bring in all?
  parts:
  - kind: number
    ask: How much more does a house cost with 1 square meter more?
    right: 40
    reply: 500 − 10 × 46 = 40.
    slips:
    - t: 500
      note: The square feet grow too, by 10.
    - t: 454
      note: One square meter is 10 square feet, so take 46 away ten times.
  - kind: choice
    ask: What do you do about the odd −46?
    right:
    - Keep only one of the two columns
    wrong:
    - t: Collect many more houses
      note: The two columns stay exact twins, however many houses you add.
    - t: Tell owners to have fewer square feet
      note: The −46 means nothing on its own.
    reply: 'Then one number says it all: 40 for each square meter.'
  format: steps
  prompt: A table has the size of each house twice, once in square meters and once in square feet. Say that 1 square
    meter is 10 square feet. The model gives +500 for each square meter and −46 for each square foot.
  reference_answer: Together, a square meter brings 40. The two columns are twins, so the split between them means
    nothing.
  difficulty: 4
- key: steady-or-not-2
  concept: unstable-fits
  kind: check
  dimension: application
  solved:
  - Think of the line as held at 80 and at 120.
  - How far out is 300?
  parts:
  - kind: number
    ask: If the sale at 120 is 2 too high, by how much is the line too high at 300?
    right: 11
    reply: From 80 to 300 it’s 220, that’s 5.5 times as far as from 80 to 120. And 5.5 × 2 = 11.
    slips:
    - t: 2
      note: Only at 120. Further out, it’s more.
    - t: 5
      note: That’s the typical miss near the known sales.
  - kind: choice
    ask: What helps the most?
    right:
    - A few sales of large houses
    wrong:
    - t: More sales around 100
      note: They hold it where it’s steady already.
    - t: Printing more decimals
      note: That hides the trouble.
    reply: They hold the line out there.
  format: steps
  prompt: All known sales are between 80 and 120 square meters, and the line is typically off by 5. Now it’s asked
    about a house with 300. All prices are in thousands of dollars.
  reference_answer: Every error at 120 is 5.5 times as large at 300. Only sales out there hold the line.
  difficulty: 4
  case_of: steady-or-not
- key: steady-or-not-3
  concept: unstable-fits
  kind: check
  dimension: application
  solved:
  - 'Two questions: does it swing, and does it miss?'
  parts:
  - kind: number
    ask: How far apart are its largest and its smallest answer?
    right: 2
    reply: 251 − 249.
  - kind: number
    ask: If it says 250, what’s its typical miss on these four?
    right: 60
    reply: It’s off by 60 each time, two times above and two times below.
    slips:
    - t: 0
      note: The misses cancel out only if you don’t square them.
  - kind: choice
    ask: What’s the matter with it?
    right:
    - It’s steady, and it’s wrong
    wrong:
    - t: It’s shaky
      note: Leaving out a sale moves it by 1 at most.
    - t: Nothing, 250 is the average
      note: It is. That’s no help to someone with a house for 310.
    reply: It hardly listens to the houses at all.
  format: steps
  prompt: An agent’s model says 250 for every house. She leaves out one sale after the other, and it says 250, 251,
    249 and 250. The houses really cost 190, 310, 190 and 310. All prices are in thousands of dollars.
  reference_answer: Steady doesn’t mean right. It never moves by more than 2, and it’s off by 60 every time.
  difficulty: 4
  case_of: steady-or-not
- key: a-letter-from-a-seller
  concept: claim-and-evidence
  kind: check
  dimension: application
  code:
  - house    160 square meters
  - known    sales with 80 and 82 square meters
  - server   answered in 40 ms
  - fit      misses both sales by 0
  solved:
  - Say what went wrong in one sentence.
  - Which line would look different if you were wrong?
  parts:
  - kind: choice
    ask: What’s going on?
    right:
    - Two sales side by side can’t hold a line steady
    wrong:
    - t: The neighbor sold too cheaply
      note: A normal price can do this if the line is that shaky.
    - t: The fit is bad
      note: It hits both sales exactly.
    reply: The line turned around them, and swung at 160.
  - kind: line
    ask: Tap the line that shows the cause, not the damage.
    right: 2
    miss: Line 4 sounds good and proves nothing. Which line shows where the sales are?
    reply: Only 2 square meters apart, and 78 away from the house.
    isLog: true
  - kind: number
    ask: The sale with 82 comes in 1 lower. By how much does the answer at 160 fall?
    right: 40
    reply: From 80 to 160 it’s 80, and from 80 to 82 it’s 2. So 40 times as much.
    slips:
    - t: 1
      note: Only at 82. Far away it’s much more.
    - t: 39
      note: Count from the sale with 80. That’s where the line turns.
  format: steps
  prompt: 'A seller writes: “Last week my house was worth 310. One neighbor sold, and now you say 95!”'
  reference_answer: The two sales are 2 apart, and the house is 80 away from the first one. Every error becomes
    40 times as large.
  difficulty: 4
- key: a-letter-from-a-seller-2
  concept: claim-and-evidence
  kind: check
  dimension: application
  code:
  - garden   -40 for each unit
  - lot      +55 for each unit
  - table    lot = garden + 1, on every line
  - server   answered in 40 ms
  solved:
  - Say what went wrong in one sentence.
  - Which line would look different if you were wrong?
  parts:
  - kind: choice
    ask: What’s going on?
    right:
    - Garden and lot are twins, so the split means nothing
    wrong:
    - t: People don’t like gardens
      note: One number out of a pair of twins can’t say that.
    - t: The sign was typed wrong
      note: Then lot would have to be wrong as well. Look at the sum.
    reply: Together they’re +15 for each unit.
  - kind: line
    ask: Tap the line that shows the cause, not the damage.
    right: 3
    miss: Lines 1 and 2 are the complaint in numbers. Which line shows why the split is free?
    reply: The two columns move together, house by house.
    isLog: true
  - kind: number
    ask: Garden and lot both grow by 2 units. By how much does the price change?
    right: 30
    reply: 2 × (55 − 40) = 30.
    slips:
    - t: 110
      note: The garden takes 80 of that away.
    - t: -80
      note: That’s the garden alone. The lot grows as well.
  format: steps
  prompt: 'A buyer writes: “Your model says that a **bigger** garden makes a house cheaper. Really?”'
  reference_answer: Twins share one effect, +15 for each unit. How it’s split between them is noise.
  difficulty: 4
  case_of: a-letter-from-a-seller
- key: a-letter-from-a-seller-3
  concept: claim-and-evidence
  kind: check
  dimension: application
  code:
  - street   1 house sold, 1 room
  - fit      k = 300 / 1
  - pull     0
  - server   answered in 40 ms
  solved:
  - Say what went wrong in one sentence.
  - Which line would look different if you were wrong?
  parts:
  - kind: choice
    ask: What’s going on?
    right:
    - One sale decides everything, and nothing holds it back
    wrong:
    - t: The seller got too much
      note: Maybe, maybe not. One sale can’t tell.
    - t: The street is the best in town
      note: One sale can’t tell that either.
    reply: Whatever the first buyer paid becomes the rule for the whole street.
  - kind: line
    ask: Tap the line that shows the cause, not the damage.
    right: 3
    miss: Line 1 says that there’s little data, and line 2 is what came out. Which line shows that nothing holds
      the number back?
    reply: With a pull, one sale couldn’t shout like that.
    isLog: true
  - kind: number
    ask: What is k with a pull of 2?
    right: 100
    reply: 300 / (1 + 2) = 100.
    slips:
    - t: 150
      note: The bottom is 1 already. Add the 2 to it.
    - t: 298
      note: The pull goes to the bottom of the fraction. It isn’t taken away from k.
  format: steps
  prompt: 'A seller writes: “Mine is the only house that was ever sold in our street. You say that a room here is
    worth 300 more than elsewhere. Even I don’t believe that!”'
  reference_answer: With one sale, the bottom is only 1. A pull of 2 brings k from 300 down to 100.
  difficulty: 4
  case_of: a-letter-from-a-seller
- key: fits-recall-1
  concept: orthogonal-projection
  kind: end_check
  stage: recall
  dimension: application
  groups:
    Projection:
    - Where on this straight road am I closest to the lake?
    Residual:
    - How far is this sale from what the line said?
    Ridge regression:
    - How do I keep two sales from deciding everything?
  format: sort
  prompt: Which idea helps with each question?
  reference_answer: 'All three come from one idea: get as close as you can.'
  difficulty: 2
- key: fits-apply-1
  concept: least-squares-fit
  kind: end_check
  stage: apply
  dimension: application
  answer: 80
  tolerance: 0
  format: numeric
  prompt: For a list of houses, price = k × rooms fits best with k = 40. Then every price in the list doubles. Which
    k fits best now?
  reference_answer: Every miss doubles if k doubles too, so they still cancel out along the rooms.
  difficulty: 2
- key: fits-distinguish-1
  concept: unstable-fits
  kind: end_check
  stage: distinguish
  dimension: analysis
  groups:
    Twin columns:
    - More garden makes a house cheaper, more land dearer
    Bunched examples:
    - Small houses are fine, castles come out below 0
    Too much pull:
    - Every street gets the town’s average
  format: sort
  prompt: A model says something odd. What do you suspect?
  reference_answer: The split swings, the far end swings, or nothing moves at all.
  difficulty: 3
- key: fits-transfer-1
  concept: residuals
  kind: end_check
  stage: transfer
  dimension: application
  options:
  - text: How far off it usually is
    correct: true
  - text: More digits, such as 512.38
    note: It sounds surer that way. It isn’t.
  - text: What other people burned
    note: That’s another question. This number still needs its “give or take”.
  format: choice
  prompt: 'A watch says: “You burned 512 calories.” What’s missing?'
  reference_answer: A number without its typical miss sounds like a promise.
  difficulty: 3
- key: fits-connect-1
  concept: ridge-regression
  kind: end_check
  stage: connect
  dimension: synthesis
  options:
  - text: The nudge finds a shaky answer, and the pull calms it
    correct: true
  - text: Both make the misses smaller
    note: A pull makes them a little larger. It buys calm.
  - text: Both add more data
    note: The nudge changes a number, and the pull only acts as if there were more.
  format: choice
  prompt: How do the nudge test and the pull go together?
  reference_answer: First find out whether it swings. Then decide what to do about it.
  difficulty: 3
- key: tree-and-path
  concept: orthogonal-projection
  kind: end_check
  stage: apply
  dimension: application
  answer: 5
  tolerance: 0
  format: numeric
  prompt: A path runs from [0, 0] through [3, 4]. A tree stands at [7, 1]. How long is the shortest way from the
    tree to the path?
  reference_answer: The nearest spot is [3, 4], since 25 / 25 = 1. The way there is [−4, 3], and 16 + 9 = 25, so
    it’s 5 long.
  difficulty: 2
- key: where-is-the-well
  concept: orthogonal-projection
  kind: end_check
  stage: apply
  dimension: application
  answer: 5
  tolerance: 0
  format: numeric
  prompt: Of all spots on the road through [1, 3], the one nearest to a well is [2, 6]. The well is 5 across. How
    far **up** is it?
  reference_answer: 'From the spot, the well is 3 across and −1 up: 3 × 1 + −1 × 3 = 0. So it’s at [5, 5].'
  difficulty: 2
- key: lamp-by-the-wall
  concept: orthogonal-projection
  kind: end_check
  stage: apply
  dimension: application
  answer: 1
  tolerance: 0
  format: numeric
  prompt: A wall runs from [0, 0] through [2, −1]. For a lamp at [k, 2], the nearest spot on the wall is [0, 0]
    itself. What is k?
  reference_answer: 'Then the lamp’s arrow crosses the wall at a right angle: 2 × k − 2 = 0.'
  difficulty: 2
- key: two-lines-five-houses
  concept: least-squares-fit
  kind: end_check
  stage: apply
  dimension: application
  answer: 6
  tolerance: 0
  format: numeric
  prompt: One line misses five houses by 3, −4, 0, 0 and 1. Another one misses them by 2, 2, −2, −2 and 2. How much
    smaller are the squared misses of the better line, all together?
  reference_answer: 9 + 16 + 1 = 26, and 5 × 4 = 20.
  difficulty: 2
- key: start-of-the-line
  concept: least-squares-fit
  kind: end_check
  stage: apply
  dimension: application
  answer: 100
  tolerance: 0
  format: numeric
  prompt: The best line always goes through the average house. Here that’s a size of 5 and a price of 300. The slope
    is 40. What price does the line start at, for a size of 0?
  reference_answer: 300 − 5 × 40 = 100.
  difficulty: 2
- key: the-other-miss
  concept: least-squares-fit
  kind: end_check
  stage: apply
  dimension: application
  answer: 12
  tolerance: 0
  format: numeric
  prompt: Price = k × rooms was fitted to a house with 4 rooms and one with 1 room. The big house was missed by
    −3. By how much was the small one missed?
  reference_answer: 4 × −3 + 1 × 12 = 0.
  difficulty: 2
- key: typed-too-high
  concept: unstable-fits
  kind: end_check
  stage: apply
  dimension: application
  answer: 8
  tolerance: 0
  format: numeric
  prompt: A line goes through two sales, at 60 and at 70 square meters. The one at 70 was typed in 2 too high. By
    how much is the line too high at 100?
  reference_answer: From 60 to 100 it’s 4 times as far as from 60 to 70, and 4 × 2 = 8.
  difficulty: 2
- key: another-split
  concept: unstable-fits
  kind: end_check
  stage: apply
  dimension: application
  answer: 25
  tolerance: 0
  format: numeric
  prompt: In a table, every lot is 3 times as large as its house. A model gives 10 for each unit of house and 5
    for each unit of lot. Another model gives 0 for the lot, and the same prices. What does it give for the house?
  reference_answer: 'One unit of house brings 3 units of lot: 10 + 3 × 5 = 25.'
  difficulty: 2
- key: calmest-pair
  concept: unstable-fits
  kind: end_check
  stage: apply
  dimension: application
  answer: 2
  tolerance: 0
  format: numeric
  prompt: 'Three offers: sales at 90 and 100, at 50 and 100, or at 20 and 100 square meters. A line goes through
    the pair, and the sale at 100 may be 1 off. By how much is the line off at 180 with the **calmest** pair?'
  reference_answer: From 20 to 180 it’s 160, twice as far as from 20 to 100. The other pairs give 9 and 2.6.
  difficulty: 2
- key: upper-end
  concept: residuals
  kind: end_check
  stage: apply
  dimension: application
  answer: 137
  tolerance: 0
  format: numeric
  prompt: The average of a line’s squared misses is 49. The line says 130 for a house. What’s the **upper** end
    of “give or take”?
  reference_answer: The typical miss is the root of 49, so 7. And 130 + 7 = 137.
  difficulty: 2
- key: what-did-it-cost
  concept: residuals
  kind: end_check
  stage: apply
  dimension: application
  answer: 195
  tolerance: 0
  format: numeric
  prompt: A line said 210 for a house, and missed it by −15. What did the house cost?
  reference_answer: 'The miss is the price minus what the line said: 210 − 15 = 195.'
  difficulty: 2
- key: back-to-the-squares
  concept: residuals
  kind: end_check
  stage: apply
  dimension: application
  answer: 36
  tolerance: 0
  format: numeric
  prompt: On nine houses, a line has a typical miss of 2. What do all nine squared misses add up to?
  reference_answer: The average square is 4, and 9 × 4 = 36.
  difficulty: 2
- key: pull-for-half
  concept: ridge-regression
  kind: end_check
  stage: apply
  dimension: application
  answer: 15
  tolerance: 0
  format: numeric
  prompt: For one street, k is 90 / 15. How large a pull cuts k in half?
  reference_answer: 90 / 30 = 3, half of 6. So the pull has to double the bottom.
  difficulty: 2
- key: before-the-pull
  concept: ridge-regression
  kind: end_check
  stage: apply
  dimension: application
  answer: 12.5
  tolerance: 0
  format: numeric
  prompt: With a pull of 6, k is 5. The top of the fraction is 50. What was k **without** the pull?
  reference_answer: 50 / 10 = 5, so the bottom was 4 before the 6 came in. And 50 / 4 = 12.5.
  difficulty: 2
- key: no-longer-the-same
  concept: ridge-regression
  kind: end_check
  stage: apply
  dimension: application
  answer: 3
  tolerance: 0
  format: numeric
  prompt: Two streets both have k = 8. The bottoms of their fractions are 2 and 14. Both get a pull of 2. How far
    apart are their k now?
  reference_answer: 16 / 4 = 4 and 112 / 16 = 7.
  difficulty: 2
---
## Checkpoint {#checkpoint}
<!-- locator: Idea 1 -->
<!-- concept: orthogonal-projection -->
<!-- short -->

A small company puts a price on every house in town. The questions are new, and everything you need is in this unit.

Keep paper and a pencil ready: you’ll work out many answers yourself.

<!-- task: the-new-bus-stop -->

<!-- task: what-is-a-room-worth -->

<!-- task: would-the-bank-lend -->

<!-- task: two-streets -->

<!-- task: one-more-sale -->

<!-- task: two-agents -->

<!-- task: the-quiet-street -->

<!-- task: one-house-far-off -->

<!-- task: steady-or-not -->

<!-- task: a-letter-from-a-seller -->

### Unit done
You can find the closest answer, say how far off it is, notice when it swings, and calm it.

Next unit: a table of ratings with a thousand rows. **How little of it do you have to keep?**

## The unit on one page {#full-checkpoint}
<!-- locator: Full text -->

- **The closest spot is a projection:** (a · b) / (a · a) × a. What’s left over is at a right angle to the line.
- **Projections add up** on an orthogonal basis, so only on lines that cross at a right angle.
- **Least squares** is a projection too: the misses add up to 0, and so do the misses times each column.
- **Residuals say how far off:** square, average, take the root. Read them in order too: a sweep means the wrong shape. And only trust them where you’ve seen examples.
- **Nudge it.** Bunched examples and twin columns make an answer swing.
- **Ridge regression** calms it: a small pull at the bottom of the fraction. Little data is pulled hard, much data hardly at all.
