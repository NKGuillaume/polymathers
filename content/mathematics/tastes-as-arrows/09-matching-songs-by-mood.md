---
slug: matching-songs-by-mood
title: 'Checkpoint: matching songs by mood'
objectives:
- Solve new problems with every idea of the unit
- Pick the right idea when nobody tells you which one it is
- Work the answer out by hand and check it
concepts:
- vector-arithmetic
- vector-span
- basis-and-dimension
- cosine-similarity
- distance-or-angle
retired:
- the-remix
- two-presets
- clear-out
- score-the-song
- what-the-score-says
- pick-the-next-track
- before-anyone-starts
- order-then-break
- ninety-eight-percent
- hand-it-over
- question-recall-1
- question-apply-1
- question-distinguish-1
- question-transfer-1
- question-connect-1
exercises:
- key: undo-the-remix
  concept: vector-arithmetic
  kind: check
  dimension: application
  solved:
  - The last step gets undone first.
  - Undo each step in both places.
  - Play the remix forward to check.
  parts:
  - kind: order
    ask: Put the undo steps in order.
    right:
    - Turn it around again
    - Take away [1, −2]
    - Halve both places
    reply: Like taking off shoes before socks.
    slips:
    - t: Take away [1, −2]
      before: Turn it around again
      note: The last thing done gets undone first.
    - t: Halve both places
      before: Take away [1, −2]
      note: The last thing done gets undone first.
    - t: Halve both places
      before: Turn it around again
      note: The last thing done gets undone first.
  - kind: number
    ask: How much energy did it have?
    right: 3
    reply: 'Going back: −7, then 7, then 6, then 3.'
    slips:
    - t: 4.5
      note: That undoes the steps in the order they were done.
    - t: -4
      note: Turn it around too, and watch the minus signs when you take away.
    - t: -7
      note: That’s how it came out. Go back three steps.
  - kind: number
    ask: And how much joy?
    right: 2
    reply: 'Going back: −2, then 2, then 4, then 2.'
    slips:
    - t: -1
      note: That undoes the steps in the order they were done.
    - t: 0
      note: Turn it around too, and watch the minus signs when you take away.
    - t: -2
      note: That’s how it came out. Go back three steps.
  format: steps
  prompt: A remix doubles a song, adds [1, −2], then turns it around (both places × −1). It comes out as [−7, −2].
    What was the song before?
  reference_answer: 'Going back: [7, 2], then [6, 4], then [3, 2].'
  difficulty: 3
- key: undo-the-remix-2
  concept: vector-arithmetic
  kind: check
  dimension: application
  solved:
  - The last step gets undone first.
  - Undo each step in both places.
  - Play the remix forward to check.
  parts:
  - kind: order
    ask: Put the undo steps in order.
    right:
    - Cut both places to a third
    - Take away [3, 3]
    - Turn it around again
    reply: Like taking off shoes before socks.
    slips:
    - t: Take away [3, 3]
      before: Cut both places to a third
      note: The last thing done gets undone first.
    - t: Turn it around again
      before: Take away [3, 3]
      note: The last thing done gets undone first.
    - t: Turn it around again
      before: Cut both places to a third
      note: The last thing done gets undone first.
  - kind: number
    ask: How much energy did it have?
    right: 1
    reply: 'Going back: 6, then 2, then −1, then 1.'
    slips:
    - t: -3
      note: That undoes the steps in the order they were done.
    - t: -1
      note: 'One step is missing: turn it around.'
    - t: 6
      note: That’s how it came out. Go back three steps.
  - kind: number
    ask: And how much joy?
    right: -2
    reply: 'Going back: 15, then 5, then 2, then −2.'
    slips:
    - t: -6
      note: That undoes the steps in the order they were done.
    - t: 2
      note: 'One step is missing: turn it around.'
    - t: 15
      note: That’s how it came out. Go back three steps.
  format: steps
  prompt: A remix turns a song around (both places × −1), adds [3, 3], then triples it. It comes out as [6, 15].
    What was the song before?
  reference_answer: 'Going back: [2, 5], then [−1, 2], then [1, −2].'
  difficulty: 3
  case_of: undo-the-remix
- key: undo-the-remix-3
  concept: vector-arithmetic
  kind: check
  dimension: application
  solved:
  - The last step gets undone first.
  - Undo each step in both places.
  - Play the remix forward to check.
  parts:
  - kind: order
    ask: Put the undo steps in order.
    right:
    - Turn it around again
    - Take away [1, 3]
    - Double both places
    reply: Like taking off shoes before socks.
    slips:
    - t: Take away [1, 3]
      before: Turn it around again
      note: The last thing done gets undone first.
    - t: Double both places
      before: Take away [1, 3]
      note: The last thing done gets undone first.
    - t: Double both places
      before: Turn it around again
      note: The last thing done gets undone first.
  - kind: number
    ask: How much energy did it have?
    right: 4
    reply: 'Going back: −3, then 3, then 2, then 4.'
    slips:
    - t: 7
      note: That undoes the steps in the order they were done.
    - t: -8
      note: Turn it around too, and watch the minus signs when you take away.
    - t: -3
      note: That’s how it came out. Go back three steps.
  - kind: number
    ask: And how much joy?
    right: 2
    reply: 'Going back: −4, then 4, then 1, then 2.'
    slips:
    - t: 11
      note: That undoes the steps in the order they were done.
    - t: -14
      note: Turn it around too, and watch the minus signs when you take away.
    - t: -4
      note: That’s how it came out. Go back three steps.
  format: steps
  prompt: A remix halves a song, adds [1, 3], then turns it around (both places × −1). It comes out as [−3, −4].
    What was the song before?
  reference_answer: 'Going back: [3, 4], then [2, 1], then [4, 2].'
  difficulty: 3
  case_of: undo-the-remix
- key: aim-for-a-score
  concept: dot-product
  kind: check
  dimension: application
  solved:
  - Work out what energy gives first.
  - How much is left for joy to do?
  - Divide by the listener’s joy number, and watch its sign.
  parts:
  - kind: number
    ask: How much joy makes the score exactly 5?
    right: 3
    reply: Energy gives 2 × 4 = 8. Joy has to give −3, and −1 × 3 is −3.
    slips:
    - t: -3
      note: 'Check the sign: that joy gives 3, so the score would be 11.'
    - t: -13
      note: Energy gives 8. Take that away from 5, don’t add it.
  - kind: number
    ask: How much joy makes the score 0?
    right: 8
    reply: 'Joy has to cancel 8: −1 × 8 = −8. That’s a right angle.'
    slips:
    - t: -8
      note: That gives 8 + 8. It has to cancel, not add.
    - t: 0
      note: With no joy, the score is still 8.
  - kind: number
    ask: Joy goes up by 1. By how much does the score change?
    right: -1
    reply: Each point of joy counts −1, the listener’s own joy number.
    slips:
    - t: 1
      note: One more point of joy is multiplied by the listener’s joy number.
    - t: 2
      note: That’s what one more point of energy does.
  format: steps
  prompt: A listener is [2, −1]. A song has 4 energy, and you choose its joy. The score is the dot product.
  reference_answer: 2 × 4 = 8. Joy gives the rest, −1 for each point.
  difficulty: 3
- key: aim-for-a-score-2
  concept: dot-product
  kind: check
  dimension: application
  solved:
  - Work out what energy gives first.
  - How much is left for joy to do?
  - Divide by the listener’s joy number, and watch its sign.
  parts:
  - kind: number
    ask: How much joy makes the score exactly 10?
    right: 2
    reply: Energy gives 3 × 2 = 6. Joy has to give 4, and 2 × 2 is 4.
    slips:
    - t: -2
      note: 'Check the sign: that joy gives −4, so the score would be 2.'
    - t: 4
      note: That’s what joy has to give in all. Divide it by the listener’s joy number.
    - t: 8
      note: Energy gives 6. Take that away from 10, don’t add it.
  - kind: number
    ask: How much joy makes the score 0?
    right: -3
    reply: 'Joy has to cancel 6: 2 × −3 = −6. That’s a right angle.'
    slips:
    - t: 3
      note: That gives 6 + 6. It has to cancel, not add.
    - t: 0
      note: With no joy, the score is still 6.
  - kind: number
    ask: Joy goes up by 1. By how much does the score change?
    right: 2
    reply: Each point of joy counts 2, the listener’s own joy number.
    slips:
    - t: 1
      note: One more point of joy is multiplied by the listener’s joy number.
    - t: -2
      note: Right size, wrong direction.
    - t: 3
      note: That’s what one more point of energy does.
  format: steps
  prompt: A listener is [3, 2]. A song has 2 energy, and you choose its joy. The score is the dot product.
  reference_answer: 3 × 2 = 6. Joy gives the rest, 2 for each point.
  difficulty: 3
  case_of: aim-for-a-score
- key: aim-for-a-score-3
  concept: dot-product
  kind: check
  dimension: application
  solved:
  - Work out what energy gives first.
  - How much is left for joy to do?
  - Divide by the listener’s joy number, and watch its sign.
  parts:
  - kind: number
    ask: How much joy makes the score exactly 9?
    right: 4
    reply: Energy gives −1 × 3 = −3. Joy has to give 12, and 3 × 4 is 12.
    slips:
    - t: -4
      note: 'Check the sign: that joy gives −12, so the score would be −15.'
    - t: 12
      note: That’s what joy has to give in all. Divide it by the listener’s joy number.
    - t: 2
      note: Energy gives −3. Take that away from 9, don’t add it.
  - kind: number
    ask: How much joy makes the score 0?
    right: 1
    reply: 'Joy has to cancel −3: 3 × 1 = 3. That’s a right angle.'
    slips:
    - t: -1
      note: That gives −3 − 3. It has to cancel, not add.
    - t: 0
      note: With no joy, the score is still −3.
  - kind: number
    ask: Joy goes up by 1. By how much does the score change?
    right: 3
    reply: Each point of joy counts 3, the listener’s own joy number.
    slips:
    - t: 1
      note: One more point of joy is multiplied by the listener’s joy number.
    - t: -3
      note: Right size, wrong direction.
    - t: -1
      note: That’s what one more point of energy does.
  format: steps
  prompt: A listener is [−1, 3]. A song has 3 energy, and you choose its joy. The score is the dot product.
  reference_answer: −1 × 3 = −3. Joy gives the rest, 3 for each point.
  difficulty: 3
  case_of: aim-for-a-score
- key: two-sliders
  concept: vector-span
  kind: check
  dimension: application
  solved:
  - Take the start from the target. That’s what has to change.
  - Energy gives one equation, joy gives another.
  - Add the two equations, and B cancels.
  parts:
  - kind: number
    ask: How many notches of A?
    right: 3
    reply: 'The song has to change by [5, 4]. With a of A and b of B: 2a − b = 5 and a + b = 4. Added up, 3a = 9.'
    slips:
    - t: 4
      note: That mix starts from [0, 0]. This song starts at [1, 2].
    - t: 1
      note: 'Put it back in: do both places come out right?'
  - kind: number
    ask: How many notches of B?
    right: 1
    reply: 'Put A back in: 3 × [2, 1] + 1 × [−1, 1] = [5, 4].'
    slips:
    - t: 2
      note: That mix starts from [0, 0]. This song starts at [1, 2].
    - t: -1
      note: Right size, wrong direction.
    - t: 3
      note: That’s the amount of A.
  - kind: choice
    ask: Now each slider only goes from 0 to 4. Can you still get to [6, 6]?
    right:
    - 'Yes'
    wrong:
    - t: 'No: A would go past the top'
      note: A needs 3. The top is 4.
    - t: 'No: B would go below zero'
      note: B needs 1, and that’s allowed.
    reply: 3 and 1 are both between 0 and 4.
    inOrder:
    - 'Yes'
    - 'No: A would go past the top'
    - 'No: B would go below zero'
  format: steps
  prompt: A song is at [1, 2] and should end at [6, 6]. Each notch of slider A adds [2, 1]. Each notch of slider
    B adds [−1, 1]. First work it out as if any amount were allowed.
  reference_answer: 'The change is [5, 4]: 3 of A and 1 of B. 3 and 1 are both between 0 and 4.'
  difficulty: 3
- key: two-sliders-2
  concept: vector-span
  kind: check
  dimension: application
  solved:
  - Take the start from the target. That’s what has to change.
  - Energy gives one equation, joy gives another.
  - Add the two equations, and B cancels.
  parts:
  - kind: number
    ask: How many notches of A?
    right: 2
    reply: 'The song has to change by [1, 5]. With a of A and b of B: a + b = 1 and 2a − b = 5. Added up, 3a = 6.'
    slips:
    - t: 3
      note: That mix starts from [0, 0]. This song starts at [2, 1].
    - t: -1
      note: 'Put it back in: do both places come out right?'
  - kind: number
    ask: How many notches of B?
    right: -1
    reply: 'Put A back in: 2 × [1, 2] − 1 × [1, −1] = [1, 5].'
    slips:
    - t: 0
      note: That mix starts from [0, 0]. This song starts at [2, 1].
    - t: 1
      note: Right size, wrong direction.
    - t: 2
      note: That’s the amount of A.
  - kind: choice
    ask: Now each slider only goes from 0 to 4. Can you still get to [3, 6]?
    right:
    - 'No: B would go below zero'
    wrong:
    - t: 'Yes'
      note: Check 2 and −1 against 0 and 4.
    - t: 'No: A would go past the top'
      note: A needs 2, and that’s allowed.
    reply: B needs −1, and no slider goes below 0.
    inOrder:
    - 'Yes'
    - 'No: A would go past the top'
    - 'No: B would go below zero'
  format: steps
  prompt: A song is at [2, 1] and should end at [3, 6]. Each notch of slider A adds [1, 2]. Each notch of slider
    B adds [1, −1]. First work it out as if any amount were allowed.
  reference_answer: 'The change is [1, 5]: 2 of A and −1 of B. B needs −1, and no slider goes below 0.'
  difficulty: 3
  case_of: two-sliders
- key: two-sliders-3
  concept: vector-span
  kind: check
  dimension: application
  solved:
  - Take the start from the target. That’s what has to change.
  - Energy gives one equation, joy gives another.
  - Add the two equations, and B cancels.
  parts:
  - kind: number
    ask: How many notches of A?
    right: 6
    reply: 'The song has to change by [4, 14]. With a of A and b of B: a − b = 4 and 2a + b = 14. Added up, 3a =
      18.'
    slips:
    - t: 5
      note: That mix starts from [0, 0]. This song starts at [0, −3].
    - t: 2
      note: 'Put it back in: do both places come out right?'
  - kind: number
    ask: How many notches of B?
    right: 2
    reply: 'Put A back in: 6 × [1, 2] + 2 × [−1, 1] = [4, 14].'
    slips:
    - t: 1
      note: That mix starts from [0, 0]. This song starts at [0, −3].
    - t: -2
      note: Right size, wrong direction.
    - t: 6
      note: That’s the amount of A.
  - kind: choice
    ask: Now each slider only goes from 0 to 4. Can you still get to [4, 11]?
    right:
    - 'No: A would go past the top'
    wrong:
    - t: 'Yes'
      note: Check 6 and 2 against 0 and 4.
    - t: 'No: B would go below zero'
      note: B needs 2, and that’s allowed.
    reply: A needs 6, and it stops at 4.
    inOrder:
    - 'Yes'
    - 'No: A would go past the top'
    - 'No: B would go below zero'
  format: steps
  prompt: A song is at [0, −3] and should end at [4, 11]. Each notch of slider A adds [1, 2]. Each notch of slider
    B adds [−1, 1]. First work it out as if any amount were allowed.
  reference_answer: 'The change is [4, 14]: 6 of A and 2 of B. A needs 6, and it stops at 4.'
  difficulty: 3
  case_of: two-sliders
- key: one-song-backwards
  concept: shared-order
  kind: check
  dimension: application
  solved:
  - Take the bad song out of the total.
  - Turn it into energy first.
  - Put it back in.
  parts:
  - kind: number
    ask: What’s the right total energy?
    right: 12
    reply: 'Take out the wrong 1, put in the real 4: 9 − 1 + 4 = 12.'
    slips:
    - t: 13
      note: The wrong 1 is still in there.
    - t: 8
      note: The song is gone now. Put it back the right way round.
    - t: 6
      note: That swaps the whole total. Only one song was wrong.
  - kind: number
    ask: And the right total joy?
    right: 3
    reply: '[8, 2] + [4, 1] = [12, 3].'
    slips:
    - t: 7
      note: The wrong 4 is still in there.
    - t: 2
      note: The song is gone now. Put it back the right way round.
    - t: 9
      note: That swaps the whole total. Only one song was wrong.
  - kind: choice
    ask: A check only looks at energy + joy of the total. Would it have noticed the mistake?
    right:
    - 'No: swapping keeps the sum'
    wrong:
    - t: 'Yes: both numbers changed'
      note: They did, by 3 up and 3 down. Add them.
    - t: 'Yes: any mistake changes the sum'
      note: Work out both sums.
    reply: 9 + 6 and 12 + 3 are both 15.
  format: steps
  prompt: Three songs add up to [9, 6], energy first. Then you find out that one of them, [1, 4], was stored joy
    first. The others are fine.
  reference_answer: 'Take [1, 4] out, put [4, 1] in: [12, 3].'
  difficulty: 3
- key: one-song-backwards-2
  concept: shared-order
  kind: check
  dimension: application
  solved:
  - Take the bad song out of the total.
  - Turn it into energy first.
  - Put it back in.
  parts:
  - kind: number
    ask: What’s the right total energy?
    right: 6
    reply: 'Take out the wrong −1, put in the real 3: 2 + 1 + 3 = 6.'
    slips:
    - t: 5
      note: The wrong −1 is still in there.
    - t: 3
      note: The song is gone now. Put it back the right way round.
    - t: 7
      note: That swaps the whole total. Only one song was wrong.
  - kind: number
    ask: And the right total joy?
    right: 3
    reply: '[3, 4] + [3, −1] = [6, 3].'
    slips:
    - t: 6
      note: The wrong 3 is still in there.
    - t: 4
      note: The song is gone now. Put it back the right way round.
    - t: 2
      note: That swaps the whole total. Only one song was wrong.
  - kind: choice
    ask: In this library no song has energy below zero. Would checking every song for that have caught this one?
    right:
    - 'Yes: it reads as energy −1'
    wrong:
    - t: 'No: −1 is a fine joy score'
      note: It is. But the program reads the first number as energy.
    - t: 'No: the total has no minus'
      note: The total hides it. Look at the song.
    reply: Read in our order, the song has energy −1. That can’t be.
  format: steps
  prompt: Four songs add up to [2, 7], energy first. Then you find out that one of them, [−1, 3], was stored joy
    first. The others are fine.
  reference_answer: 'Take [−1, 3] out, put [3, −1] in: [6, 3].'
  difficulty: 3
  case_of: one-song-backwards
- key: one-song-backwards-3
  concept: shared-order
  kind: check
  dimension: application
  solved:
  - Take the bad song out of the total.
  - Turn it into energy first.
  - Put it back in.
  parts:
  - kind: number
    ask: What’s the right total energy?
    right: 14
    reply: 'Take out the wrong 2, put in the real 6: 10 − 2 + 6 = 14.'
    slips:
    - t: 16
      note: The wrong 2 is still in there.
    - t: 8
      note: The song is gone now. Put it back the right way round.
    - t: 4
      note: That swaps the whole total. Only one song was wrong.
  - kind: number
    ask: And the right total joy?
    right: 0
    reply: '[8, −2] + [6, 2] = [14, 0].'
    slips:
    - t: 6
      note: The wrong 6 is still in there.
    - t: -2
      note: The song is gone now. Put it back the right way round.
    - t: 10
      note: That swaps the whole total. Only one song was wrong.
  - kind: choice
    ask: A check looks at each song and makes sure both numbers are from −10 to 10. Would it have caught this one?
    right:
    - 'No: 2 and 6 pass either way'
    wrong:
    - t: 'Yes: 6 is too high for energy'
      note: 6 is between −10 and 10.
    - t: 'Yes: the right total is 14'
      note: The check looks at songs, not at totals.
    reply: The range is fine. Only the meaning was wrong.
  format: steps
  prompt: Five songs add up to [10, 4], energy first. Then you find out that one of them, [2, 6], was stored joy
    first. The others are fine.
  reference_answer: 'Take [2, 6] out, put [6, 2] in: [14, 0].'
  difficulty: 3
  case_of: one-song-backwards
- key: turn-it-up
  concept: cosine-similarity
  kind: check
  dimension: application
  solved:
  - Similarity = dot product ÷ both lengths. Run it backward.
  - What does the change do to the dot product?
  - What does it do to the song’s length?
  parts:
  - kind: number
    ask: What’s their dot product?
    right: 40
    reply: 0.8 × 5 × 10 = 40.
    slips:
    - t: 50
      note: That’s only the two lengths. The similarity counts too.
    - t: -40
      note: Check the sign of the similarity.
  - kind: number
    ask: The song gets twice as strong. What’s the dot product now?
    right: 80
    reply: 'Every product changes the same way: 2 × 40 = 80.'
    slips:
    - t: 40
      note: Every number in the song changed, so every product did.
  - kind: number
    ask: And the similarity now?
    right: 0.8
    reply: The direction is the same. The longer length divides the extra back out.
    slips:
    - t: 1.6
      note: The song’s length grew as well, and you divide by it.
  format: steps
  prompt: A listener’s arrow is 5 long and a song’s is 10 long. Their similarity is 0.8.
  reference_answer: The dot product goes from 40 to 80. The similarity stays 0.8.
  difficulty: 3
- key: turn-it-up-2
  concept: cosine-similarity
  kind: check
  dimension: application
  solved:
  - Similarity = dot product ÷ both lengths. Run it backward.
  - What does the change do to the dot product?
  - What does it do to the song’s length?
  parts:
  - kind: number
    ask: What’s their dot product?
    right: 12
    reply: 0.5 × 4 × 6 = 12.
    slips:
    - t: 24
      note: That’s only the two lengths. The similarity counts too.
    - t: -12
      note: Check the sign of the similarity.
  - kind: number
    ask: The song gets three times as strong. What’s the dot product now?
    right: 36
    reply: 'Every product changes the same way: 3 × 12 = 36.'
    slips:
    - t: 12
      note: Every number in the song changed, so every product did.
  - kind: number
    ask: And the similarity now?
    right: 0.5
    reply: The direction is the same. The longer length divides the extra back out.
    slips:
    - t: 1.5
      note: The song’s length grew as well, and you divide by it.
  format: steps
  prompt: A listener’s arrow is 4 long and a song’s is 6 long. Their similarity is 0.5.
  reference_answer: The dot product goes from 12 to 36. The similarity stays 0.5.
  difficulty: 3
  case_of: turn-it-up
- key: turn-it-up-3
  concept: cosine-similarity
  kind: check
  dimension: application
  solved:
  - Similarity = dot product ÷ both lengths. Run it backward.
  - What does the change do to the dot product?
  - What does it do to the song’s length?
  parts:
  - kind: number
    ask: What’s their dot product?
    right: -6
    reply: −0.5 × 4 × 3 = −6.
    slips:
    - t: 12
      note: That’s only the two lengths. The similarity counts too.
    - t: 6
      note: Check the sign of the similarity.
  - kind: number
    ask: 'The song is turned around: both places × −1. What’s the dot product now?'
    right: 6
    reply: 'Every product changes the same way: −1 × −6 = 6.'
    slips:
    - t: -6
      note: Every number in the song changed, so every product did.
  - kind: number
    ask: And the similarity now?
    right: 0.5
    reply: Same length, opposite direction. Only the sign flips.
    slips:
    - t: -0.5
      note: Turning around flips the direction.
  format: steps
  prompt: A listener’s arrow is 4 long and a song’s is 3 long. Their similarity is −0.5.
  reference_answer: The dot product goes from −6 to 6. The similarity flips to 0.5.
  difficulty: 3
  case_of: turn-it-up
- key: the-broken-preset
  concept: linear-independence
  kind: check
  dimension: application
  solved:
  - Build one C out of A and B.
  - Every C in the recipe turns into that many A and B.
  - Add them to what was already there.
  parts:
  - kind: number
    ask: How many of A go into one C?
    right: 2
    reply: 'With a of A and b of B: 2a + b = 5 and a − b = 1. Added up, 3a = 6.'
    slips:
    - t: 1
      note: 'Put it back in: do both places come out right?'
    - t: -2
      note: Right size, wrong direction.
  - kind: number
    ask: How many of B go into one C?
    right: 1
    reply: 2 of A is [4, 2]. From there to [5, 1] is 1 of B.
    slips:
    - t: 2
      note: 'Put it back in: do both places come out right?'
    - t: -1
      note: Right size, wrong direction.
  - kind: number
    ask: 'Same song without C: how much A?'
    right: 7
    reply: 3 + 2 × 2 = 7.
    slips:
    - t: 2
      note: That’s what one C holds. The song had 3 already.
    - t: 4
      note: That’s what the 2 Cs bring. Add the 3 you had.
    - t: 5
      note: That replaces one C. There were 2.
    - t: 3
      note: That just leaves C out. The song would change.
    - t: -1
      note: Watch the sign of what C holds.
  - kind: number
    ask: And how much B?
    right: 6
    reply: 4 + 2 × 1 = 6.
    slips:
    - t: 1
      note: That’s what one C holds. The song had 4 already.
    - t: 2
      note: That’s what the 2 Cs bring. Add the 4 you had.
    - t: 5
      note: That replaces one C. There were 2.
    - t: 4
      note: That just leaves C out. The song would change.
  format: steps
  prompt: 'Three presets: A is [2, 1], B is [1, −1], C is [5, 1]. Your song uses 3 of A, 4 of B and 2 of C. Then
    C breaks. An amount can be below zero.'
  reference_answer: C is 2 of A and 1 of B, so the song is 7 of A and 6 of B. C was a spare, so nothing is lost.
  difficulty: 3
- key: the-broken-preset-2
  concept: linear-independence
  kind: check
  dimension: application
  solved:
  - Build one C out of A and B.
  - Every C in the recipe turns into that many A and B.
  - Add them to what was already there.
  parts:
  - kind: number
    ask: How many of B go into one C?
    right: 3
    reply: Only B brings joy, and C has 3.
    slips:
    - t: -2
      note: 'Put it back in: do both places come out right?'
    - t: -3
      note: Right size, wrong direction.
  - kind: number
    ask: How many of A go into one C?
    right: -2
    reply: 3 of B is [3, 3]. That’s 2 energy too much, so take 2 of A away.
    slips:
    - t: 3
      note: 'Put it back in: do both places come out right?'
    - t: 2
      note: Right size, wrong direction.
  - kind: number
    ask: 'Same song without C: how much A?'
    right: 3
    reply: 5 + 1 × −2 = 3.
    slips:
    - t: -2
      note: That’s what one C holds. The song had 5 already.
    - t: 5
      note: That just leaves C out. The song would change.
    - t: 7
      note: Watch the sign of what C holds.
  - kind: number
    ask: And how much B?
    right: 4
    reply: 1 + 1 × 3 = 4.
    slips:
    - t: 3
      note: That’s what one C holds. The song had 1 already.
    - t: 1
      note: That just leaves C out. The song would change.
    - t: -2
      note: Watch the sign of what C holds.
  format: steps
  prompt: 'Three presets: A is [1, 0], B is [1, 1], C is [1, 3]. Your song uses 5 of A, 1 of B and 1 of C. Then
    C breaks. An amount can be below zero.'
  reference_answer: C is −2 of A and 3 of B, so the song is 3 of A and 4 of B. C was a spare, so nothing is lost.
  difficulty: 3
  case_of: the-broken-preset
- key: the-broken-preset-3
  concept: linear-independence
  kind: check
  dimension: application
  solved:
  - Build one C out of A and B.
  - Every C in the recipe turns into that many A and B.
  - Add them to what was already there.
  parts:
  - kind: number
    ask: How many of A go into one C?
    right: 2
    reply: Only A brings joy, and C has 2.
    slips:
    - t: -3
      note: 'Put it back in: do both places come out right?'
    - t: -2
      note: Right size, wrong direction.
  - kind: number
    ask: How many of B go into one C?
    right: -3
    reply: 2 of A is [4, 2]. That’s 3 energy too much, so take 3 of B away.
    slips:
    - t: 2
      note: 'Put it back in: do both places come out right?'
    - t: 3
      note: Right size, wrong direction.
  - kind: number
    ask: 'Same song without C: how much A?'
    right: 5
    reply: 1 + 2 × 2 = 5.
    slips:
    - t: 2
      note: That’s what one C holds. The song had 1 already.
    - t: 4
      note: That’s what the 2 Cs bring. Add the 1 you had.
    - t: 3
      note: That replaces one C. There were 2.
    - t: 1
      note: That just leaves C out. The song would change.
    - t: -3
      note: Watch the sign of what C holds.
  - kind: number
    ask: And how much B?
    right: 2
    reply: 8 + 2 × −3 = 2.
    slips:
    - t: -3
      note: That’s what one C holds. The song had 8 already.
    - t: -6
      note: That’s what the 2 Cs bring. Add the 8 you had.
    - t: 5
      note: That replaces one C. There were 2.
    - t: 8
      note: That just leaves C out. The song would change.
    - t: 14
      note: Watch the sign of what C holds.
  format: steps
  prompt: 'Three presets: A is [2, 1], B is [1, 0], C is [1, 2]. Your song uses 1 of A, 8 of B and 2 of C. Then
    C breaks. An amount can be below zero.'
  reference_answer: C is 2 of A and −3 of B, so the song is 5 of A and 2 of B. C was a spare, so nothing is lost.
  difficulty: 3
  case_of: the-broken-preset
- key: same-mix-new-strength
  concept: distance-or-angle
  kind: check
  dimension: application
  plane:
    x: [-1, 10]
    y: [-1, 9]
    names:
    - energy
    - joy
    arrows:
    - at: [4, 3]
      t: last
      tone: quiet
  solved:
  - The same mix means the same line through the middle.
  - 'Longer or shorter by the gap: how long is the new arrow?'
  - How many times as long is the new arrow?
  parts:
  - kind: number
    ask: How long is [4, 3]?
    right: 5
    reply: √(16 + 9) = 5.
    slips:
    - t: 7
      note: Square both first, add, then take the root.
    - t: 25
      note: Now take the square root.
  - kind: number
    ask: The new arrow is how many times as long?
    right: 2
    reply: It’s 10 long, and 10 ÷ 5 = 2.
    slips:
    - t: 10
      note: That’s its length. Compare it with the old one.
    - t: 5
      note: That’s the gap between them.
    - t: 0.5
      note: That’s old ÷ new. Compare the new one with the old one.
  - kind: place
    ask: Drag the next song to its spot.
    start: [4, 3]
    right: [8, 6]
    t: next
    reply: 2 × [4, 3] = [8, 6].
    slips:
    - t: [9, 8]
      note: Adding 5 to both places changes the mix.
    - t: [4, 8]
      note: 5 away, but the mix changed.
    - t: [9, 3]
      note: 5 away, but the mix changed.
  format: steps
  prompt: The last song was [4, 3]. The next one needs the same mood mix, but stronger, and exactly 5 away from
    it. When two arrows point the same way, their distance is the longer length minus the shorter one.
  reference_answer: 'Same line, 2 times as long: [8, 6].'
  difficulty: 3
- key: same-mix-new-strength-2
  concept: distance-or-angle
  kind: check
  dimension: application
  plane:
    x: [-9, 2]
    y: [-2, 8]
    names:
    - energy
    - joy
    arrows:
    - at: [-4, 3]
      t: last
      tone: quiet
  solved:
  - The same mix means the same line through the middle.
  - 'Longer or shorter by the gap: how long is the new arrow?'
  - How many times as long is the new arrow?
  parts:
  - kind: number
    ask: How long is [−4, 3]?
    right: 5
    reply: √(16 + 9) = 5.
    slips:
    - t: 7
      note: Square both first, add, then take the root.
    - t: 25
      note: Now take the square root.
  - kind: number
    ask: The new arrow is how many times as long?
    right: 2
    reply: It’s 10 long, and 10 ÷ 5 = 2.
    slips:
    - t: 10
      note: That’s its length. Compare it with the old one.
    - t: 5
      note: That’s the gap between them.
    - t: 0.5
      note: That’s old ÷ new. Compare the new one with the old one.
  - kind: place
    ask: Drag the next song to its spot.
    start: [-4, 3]
    right: [-8, 6]
    t: next
    reply: 2 × [−4, 3] = [−8, 6].
    slips:
    - t: [1, 8]
      note: Adding 5 to both places changes the mix.
    - t: [-4, 8]
      note: 5 away, but the mix changed.
    - t: [-9, 3]
      note: 5 away, but the mix changed.
  format: steps
  prompt: The last song was [−4, 3]. The next one needs the same mood mix, but stronger, and exactly 5 away from
    it. When two arrows point the same way, their distance is the longer length minus the shorter one.
  reference_answer: 'Same line, 2 times as long: [−8, 6].'
  difficulty: 3
  case_of: same-mix-new-strength
- key: same-mix-new-strength-3
  concept: distance-or-angle
  kind: check
  dimension: application
  plane:
    x: [-1, 8]
    y: [-9, 2]
    names:
    - energy
    - joy
    arrows:
    - at: [6, -8]
      t: last
      tone: quiet
  solved:
  - The same mix means the same line through the middle.
  - 'Longer or shorter by the gap: how long is the new arrow?'
  - How many times as long is the new arrow?
  parts:
  - kind: number
    ask: How long is [6, −8]?
    right: 10
    reply: √(36 + 64) = 10.
    slips:
    - t: 14
      note: Square both first, add, then take the root.
    - t: 100
      note: Now take the square root.
  - kind: number
    ask: The new arrow is how many times as long?
    right: 0.5
    reply: It’s 5 long, and 5 ÷ 10 = 0.5.
    slips:
    - t: 5
      note: That’s its length. Compare it with the old one.
    - t: 2
      note: That’s old ÷ new. Compare the new one with the old one.
  - kind: place
    ask: Drag the next song to its spot.
    start: [6, -8]
    right: [3, -4]
    t: next
    reply: 0.5 × [6, −8] = [3, −4].
    slips:
    - t: [1, -8]
      note: 5 away, but the mix changed.
    - t: [6, -3]
      note: 5 away, but the mix changed.
    - t: [0, 0]
      note: That’s 10 away, and silent.
  format: steps
  prompt: The last song was [6, −8]. The next one needs the same mood mix, but softer, and exactly 5 away from it.
    When two arrows point the same way, their distance is the longer length minus the shorter one.
  reference_answer: 'Same line, 0.5 times as long: [3, −4].'
  difficulty: 3
  case_of: same-mix-new-strength
- key: same-average
  concept: what-a-measure-misses
  kind: check
  dimension: application
  solved:
  - Add the two songs of B place by place, then halve.
  - The gap from the average to a song is an arrow. How long is it?
  - What do two playlists with one average still not share?
  parts:
  - kind: number
    ask: What’s B’s average energy?
    right: 4
    reply: (8 + 0) ÷ 2 = 4.
    slips:
    - t: 8
      note: That’s the sum. There are two songs.
  - kind: number
    ask: And its average joy?
    right: 3
    reply: (0 + 6) ÷ 2 = 3. The same average as A.
    slips:
    - t: 6
      note: That’s the sum. There are two songs.
  - kind: number
    ask: How far is [8, 0] from that average?
    right: 5
    reply: The gap is [4, −3], and that is 5 long.
    slips:
    - t: 7
      note: Square both gaps first, add, then take the root.
    - t: 25
      note: Now take the square root.
  - kind: choice
    ask: What does the average not tell you?
    right:
    - How much the songs jump around
    wrong:
    - t: The two songs’ total energy
      note: 'Double the average: 8.'
    - t: Whether there’s more energy or joy in all
      note: 'Compare its two numbers: 4 and 3.'
    reply: A’s songs are 0 away from the average, B’s are 5 away. The average can’t say which is which.
  format: steps
  prompt: Playlist A has two songs, both [4, 3]. Playlist B has [8, 0] and [0, 6]. To get a playlist’s average,
    add its songs place by place, then divide by how many there are.
  reference_answer: Both average [4, 3]. In B every song is 5 away from it.
  difficulty: 3
- key: same-average-2
  concept: what-a-measure-misses
  kind: check
  dimension: application
  solved:
  - Add the two songs of B place by place, then halve.
  - The gap from the average to a song is an arrow. How long is it?
  - What do two playlists with one average still not share?
  parts:
  - kind: number
    ask: What’s B’s average energy?
    right: 3
    reply: (6 + 0) ÷ 2 = 3.
    slips:
    - t: 6
      note: That’s the sum. There are two songs.
  - kind: number
    ask: And its average joy?
    right: 1
    reply: (5 − 3) ÷ 2 = 1. The same average as A.
    slips:
    - t: 2
      note: That’s the sum. There are two songs.
    - t: 4
      note: Watch the minus sign.
  - kind: number
    ask: How far is [6, 5] from that average?
    right: 5
    reply: The gap is [3, 4], and that is 5 long.
    slips:
    - t: 7
      note: Square both gaps first, add, then take the root.
    - t: 25
      note: Now take the square root.
  - kind: choice
    ask: Which number would tell the two playlists apart?
    right:
    - How far songs are from the average
    wrong:
    - t: The average, with more decimals
      note: It’s exactly the same.
    - t: How many songs there are
      note: Two in each.
    reply: 0 for A, 5 for B.
  format: steps
  prompt: Playlist A has two songs, both [3, 1]. Playlist B has [6, 5] and [0, −3]. To get a playlist’s average,
    add its songs place by place, then divide by how many there are.
  reference_answer: Both average [3, 1]. In B every song is 5 away from it.
  difficulty: 3
  case_of: same-average
- key: same-average-3
  concept: what-a-measure-misses
  kind: check
  dimension: application
  solved:
  - Add the two songs of B place by place, then halve.
  - The gap from the average to a song is an arrow. How long is it?
  - What do two playlists with one average still not share?
  parts:
  - kind: number
    ask: What’s B’s average energy?
    right: 6
    reply: (12 + 0) ÷ 2 = 6.
    slips:
    - t: 12
      note: That’s the sum. There are two songs.
  - kind: number
    ask: And its average joy?
    right: 2
    reply: (−6 + 10) ÷ 2 = 2. The same average as A.
    slips:
    - t: 4
      note: That’s the sum. There are two songs.
    - t: 8
      note: Watch the minus sign.
  - kind: number
    ask: How far is [12, −6] from that average?
    right: 10
    reply: The gap is [6, −8], and that is 10 long.
    slips:
    - t: 14
      note: Square both gaps first, add, then take the root.
    - t: 100
      note: Now take the square root.
  - kind: choice
    ask: Someone wants two songs with the same mood. Is the average enough to choose?
    right:
    - 'No: B swings from one end to the other'
    wrong:
    - t: 'Yes: the averages match'
      note: They do, and B is still a wild ride.
    - t: 'No: averages only work for more songs'
      note: It’s right for two. It just leaves something out.
    reply: B’s songs are each 10 away from the average, so nobody hears the average.
  format: steps
  prompt: Playlist A has two songs, both [6, 2]. Playlist B has [12, −6] and [0, 10]. To get a playlist’s average,
    add its songs place by place, then divide by how many there are.
  reference_answer: Both average [6, 2]. In B every song is 10 away from it.
  difficulty: 3
  case_of: same-average
- key: the-hidden-rule
  concept: vector-span
  kind: check
  dimension: application
  solved:
  - Write the mix of a × P and b × Q, place by place.
  - One place always follows from the other two.
  - Anything that breaks the rule is out of reach.
  parts:
  - kind: number
    ask: A mix has 3 energy and 4 joy. What’s its tempo?
    right: 7
    reply: It takes 3 of P and 4 of Q, and each brings 1 tempo.
    slips:
    - t: 1
      note: That subtracts. Both presets add tempo.
    - t: 3
      note: That counts P alone. Q brings tempo too.
    - t: 4
      note: That counts Q alone. P brings tempo too.
    - t: 12
      note: Add the two, don’t multiply.
  - kind: choice
    ask: Which song can’t you make?
    right:
    - '[2, 2, 5]'
    wrong:
    - t: '[5, 1, 6]'
      note: 'It follows the rule: 5 + 1 = 6.'
    - t: '[−2, 3, 1]'
      note: 'It follows the rule: −2 + 3 = 1.'
    reply: Tempo is always energy + joy. 2 + 2 isn’t 5.
  - kind: choice
    ask: Which third preset would let you make every song?
    right:
    - '[0, 0, 1]'
    wrong:
    - t: '[1, 1, 2]'
      note: It’s P + Q, so it adds nothing.
    - t: '[2, −1, 1]'
      note: It’s 2 × P − Q, so it adds nothing.
    reply: It breaks the rule, so it isn’t a mix of P and Q.
  format: steps
  prompt: 'Songs now have three numbers: [energy, joy, tempo]. You mix two presets, P = [1, 0, 1] and Q = [0, 1,
    1], by any amount, even negative.'
  reference_answer: Tempo is always energy + joy. A third preset helps only if it breaks that rule.
  difficulty: 4
- key: the-hidden-rule-2
  concept: vector-span
  kind: check
  dimension: application
  solved:
  - Write the mix of a × P and b × Q, place by place.
  - One place always follows from the other two.
  - Anything that breaks the rule is out of reach.
  parts:
  - kind: number
    ask: A mix has 4 energy and 3 joy. What’s its tempo?
    right: 5
    reply: 4 of P bring 8 tempo, and 3 of Q take 3 away.
    slips:
    - t: 11
      note: Q takes tempo away.
    - t: 1
      note: Each P brings 2 tempo.
    - t: 8
      note: That counts P alone. Q takes some away.
    - t: 7
      note: Each P brings 2 tempo, and each Q takes 1 away.
  - kind: choice
    ask: Which song can’t you make?
    right:
    - '[1, 1, 3]'
    wrong:
    - t: '[3, 6, 0]'
      note: 'It follows the rule: 2 × 3 − 6 = 0.'
    - t: '[1, 1, 1]'
      note: 'It follows the rule: 2 × 1 − 1 = 1.'
    reply: Tempo is always 2 × energy − joy. 2 × 1 − 1 isn’t 3.
  - kind: choice
    ask: Which third preset would let you make every song?
    right:
    - '[1, 0, 0]'
    wrong:
    - t: '[2, 1, 3]'
      note: It’s 2 × P + Q, so it adds nothing.
    - t: '[1, 2, 0]'
      note: It’s P + 2 × Q, so it adds nothing.
    reply: It breaks the rule, so it isn’t a mix of P and Q.
  format: steps
  prompt: 'Songs now have three numbers: [energy, joy, tempo]. You mix two presets, P = [1, 0, 2] and Q = [0, 1,
    −1], by any amount, even negative.'
  reference_answer: Tempo is always 2 × energy − joy. A third preset helps only if it breaks that rule.
  difficulty: 4
  case_of: the-hidden-rule
- key: the-hidden-rule-3
  concept: vector-span
  kind: check
  dimension: application
  solved:
  - Write the mix of a × P and b × Q, place by place.
  - One place always follows from the other two.
  - Anything that breaks the rule is out of reach.
  parts:
  - kind: number
    ask: A mix has 2 energy and 6 tempo. What’s its joy?
    right: 8
    reply: It takes 2 of P and 6 of Q, and each brings 1 joy.
    slips:
    - t: 4
      note: That subtracts. Both presets add joy.
    - t: 2
      note: That counts P alone. Q brings joy too.
    - t: 6
      note: That counts Q alone. P brings joy too.
    - t: 12
      note: Add the two, don’t multiply.
  - kind: choice
    ask: Which song can’t you make?
    right:
    - '[4, 4, 1]'
    wrong:
    - t: '[1, 3, 2]'
      note: 'It follows the rule: 1 + 2 = 3.'
    - t: '[5, 2, −3]'
      note: 'It follows the rule: 5 − 3 = 2.'
    reply: Joy is always energy + tempo. 4 + 1 isn’t 4.
  - kind: choice
    ask: Which third preset would let you make every song?
    right:
    - '[0, 1, 0]'
    wrong:
    - t: '[1, 2, 1]'
      note: It’s P + Q, so it adds nothing.
    - t: '[2, 1, −1]'
      note: It’s 2 × P − Q, so it adds nothing.
    reply: It breaks the rule, so it isn’t a mix of P and Q.
  format: steps
  prompt: 'Songs now have three numbers: [energy, joy, tempo]. You mix two presets, P = [1, 1, 0] and Q = [0, 1,
    1], by any amount, even negative.'
  reference_answer: Joy is always energy + tempo. A third preset helps only if it breaks that rule.
  difficulty: 4
  case_of: the-hidden-rule
- key: what-will-it-find
  concept: search-limits
  kind: check
  dimension: application
  code:
  - a, b = [2, 0], [0, 4]
  - amounts = [n / 2 for n in range(-6, 7)]
  solved:
  - Write out the first few amounts, and the last one.
  - Work out by hand which amounts each goal needs.
  - Is each of them on the list?
  parts:
  - kind: number
    ask: How many amounts are on its list?
    right: 13
    reply: 6 below zero, 6 above, and 0 itself.
    slips:
    - t: 12
      note: Don’t forget 0.
    - t: 14
      note: '`range` stops one before its last number.'
    - t: 7
      note: The range starts below zero.
  - kind: number
    ask: What’s the largest one?
    right: 3
    reply: The last number in the range is 6, and 6 ÷ 2 = 3.
    slips:
    - t: 6
      note: Line 2 still divides it by 2.
    - t: 3.5
      note: '`range` stops one before its last number.'
    - t: 7
      note: '`range` stops one before its last number, and line 2 divides it.'
  - kind: number
    ask: How much of [0, 4] does [3, 1] need?
    right: 0.25
    reply: It takes 1.5 of [2, 0] first. Then 0.25 × [0, 4] brings the rest of the joy.
    slips:
    - t: 1.5
      note: That’s how much of [2, 0].
    - t: 4
      note: Turn the division around.
  - kind: choice
    ask: Which of these will it find?
    right:
    - '[5, 6]'
    wrong:
    - t: '[3, 1]'
      note: It takes 1.5 and 0.25, and 0.25 falls between two amounts.
    - t: '[8, 4]'
      note: It takes 4 and 1, and 4 is past the end.
    reply: It takes 2.5 and 1.5. Both are on the list.
  format: steps
  prompt: This search mixes [2, 0] and [0, 4]. Line 2 divides each number in the range by 2, and those are the only
    amounts it tries.
  reference_answer: The list runs from −3 to 3 in steps of 0.5. [5, 6] takes 2.5 and 1.5, and both are on it.
  difficulty: 4
- key: what-will-it-find-2
  concept: search-limits
  kind: check
  dimension: application
  code:
  - a, b = [4, 0], [0, 10]
  - amounts = [n / 4 for n in range(-8, 9)]
  solved:
  - Write out the first few amounts, and the last one.
  - Work out by hand which amounts each goal needs.
  - Is each of them on the list?
  parts:
  - kind: number
    ask: How many amounts are on its list?
    right: 17
    reply: 8 below zero, 8 above, and 0 itself.
    slips:
    - t: 16
      note: Don’t forget 0.
    - t: 18
      note: '`range` stops one before its last number.'
    - t: 9
      note: The range starts below zero.
  - kind: number
    ask: What’s the largest one?
    right: 2
    reply: The last number in the range is 8, and 8 ÷ 4 = 2.
    slips:
    - t: 8
      note: Line 2 still divides it by 4.
    - t: 2.25
      note: '`range` stops one before its last number.'
    - t: 9
      note: '`range` stops one before its last number, and line 2 divides it.'
  - kind: number
    ask: How much of [0, 10] does [2, 1] need?
    right: 0.1
    reply: It takes 0.5 of [4, 0] first. Then 0.1 × [0, 10] brings the rest of the joy.
    slips:
    - t: 0.5
      note: That’s how much of [4, 0].
    - t: 10
      note: Turn the division around.
  - kind: choice
    ask: Which of these will it find?
    right:
    - '[3, 5]'
    wrong:
    - t: '[2, 1]'
      note: It takes 0.5 and 0.1, and 0.1 falls between two amounts.
    - t: '[12, 10]'
      note: It takes 3 and 1, and 3 is past the end.
    reply: It takes 0.75 and 0.5. Both are on the list.
  format: steps
  prompt: This search mixes [4, 0] and [0, 10]. Line 2 divides each number in the range by 4, and those are the
    only amounts it tries.
  reference_answer: The list runs from −2 to 2 in steps of 0.25. [3, 5] takes 0.75 and 0.5, and both are on it.
  difficulty: 4
  case_of: what-will-it-find
- key: what-will-it-find-3
  concept: search-limits
  kind: check
  dimension: application
  code:
  - a, b = [1, 1], [0, 5]
  - amounts = [n / 2 for n in range(-10, 11)]
  solved:
  - Write out the first few amounts, and the last one.
  - Work out by hand which amounts each goal needs.
  - Is each of them on the list?
  parts:
  - kind: number
    ask: How many amounts are on its list?
    right: 21
    reply: 10 below zero, 10 above, and 0 itself.
    slips:
    - t: 20
      note: Don’t forget 0.
    - t: 22
      note: '`range` stops one before its last number.'
    - t: 11
      note: The range starts below zero.
  - kind: number
    ask: What’s the largest one?
    right: 5
    reply: The last number in the range is 10, and 10 ÷ 2 = 5.
    slips:
    - t: 10
      note: Line 2 still divides it by 2.
    - t: 5.5
      note: '`range` stops one before its last number.'
    - t: 11
      note: '`range` stops one before its last number, and line 2 divides it.'
  - kind: number
    ask: How much of [0, 5] does [3, 4] need?
    right: 0.2
    reply: It takes 3 of [1, 1] first. Then 0.2 × [0, 5] brings the rest of the joy.
    slips:
    - t: 3
      note: That’s how much of [1, 1].
    - t: 5
      note: Turn the division around.
    - t: 0.8
      note: The 3 of [1, 1] already brought some joy. Take that off first.
  - kind: choice
    ask: Which of these will it find?
    right:
    - '[1.5, 4]'
    wrong:
    - t: '[3, 4]'
      note: It takes 3 and 0.2, and 0.2 falls between two amounts.
    - t: '[6, 11]'
      note: It takes 6 and 1, and 6 is past the end.
    reply: It takes 1.5 and 0.5. Both are on the list.
  format: steps
  prompt: This search mixes [1, 1] and [0, 5]. Line 2 divides each number in the range by 2, and those are the only
    amounts it tries.
  reference_answer: The list runs from −5 to 5 in steps of 0.5. [1.5, 4] takes 1.5 and 0.5, and both are on it.
  difficulty: 4
  case_of: what-will-it-find
- key: inside-the-box
  concept: claim-and-evidence
  kind: check
  dimension: application
  solved:
  - Work out what each tool would have picked.
  - Which tool agrees with the app?
  - What pick would that tool never make?
  parts:
  - kind: number
    ask: How far is Blaze from the listener?
    right: 2
    reply: The gaps are 0 and 2.
    slips:
    - t: 4
      note: Now take the square root.
  - kind: number
    ask: How far is Echo from the listener?
    right: 5
    reply: 'The gaps are 3 and 4: √(9 + 16) = 5.'
    slips:
    - t: 7
      note: Square both gaps first, add, then take the root.
    - t: 25
      note: Now take the square root.
  - kind: choice
    ask: Which tool is it using?
    right:
    - Distance
    wrong:
    - t: Angle
      note: Echo is exactly 2 × the listener, so by angle it wins.
    - t: The raw dot product
      note: Blaze gives 17 and Echo gives 50.
    reply: Blaze is nearer. Echo is the listener doubled, so the other two tools would both pick Echo.
    inOrder:
    - Distance
    - Angle
    - The raw dot product
  - kind: choice
    ask: What would prove you wrong?
    right:
    - For this listener, [30, 40] beats Blaze
    wrong:
    - t: Blaze gets more plays
      note: Plays don’t say how it was chosen.
    - t: Echo is picked for someone at [6, 8]
      note: Any tool would do that.
    reply: It’s 45 away. A ruler would never pick it.
  format: steps
  prompt: An app picks by angle, by distance or by the raw dot product. You can’t see which, only what it picks.
    The listener is [3, 4]. Blaze is [3, 2], Echo is [6, 8]. It picks **Blaze**.
  reference_answer: Blaze is nearer. Echo is the listener doubled, so the other two tools would both pick Echo.
  difficulty: 4
- key: inside-the-box-2
  concept: claim-and-evidence
  kind: check
  dimension: application
  solved:
  - Work out what each tool would have picked.
  - Which tool agrees with the app?
  - What pick would that tool never make?
  parts:
  - kind: number
    ask: How far is Halo from the listener?
    right: 4
    reply: The gaps are 0 and 4.
    slips:
    - t: 16
      note: Now take the square root.
  - kind: number
    ask: How far is Roar from the listener?
    right: 13
    reply: 'The gaps are 12 and 5: √(144 + 25) = 13.'
    slips:
    - t: 17
      note: Square both gaps first, add, then take the root.
    - t: 169
      note: Now take the square root.
  - kind: choice
    ask: Which tool is it using?
    right:
    - The raw dot product
    wrong:
    - t: Distance
      note: Halo is 4 away and Roar is 13.
    - t: Angle
      note: Halo points the same way as the listener.
    reply: Halo gives 5, Roar gives 50. Halo is nearer and has the same direction, so the other two would pick Halo.
    inOrder:
    - Distance
    - Angle
    - The raw dot product
  - kind: choice
    ask: What would prove you wrong?
    right:
    - Roar gets twice as strong and now loses
    wrong:
    - t: Halo loses again tomorrow
      note: That’s what you expect. It tests nothing new.
    - t: Roar is a popular song
      note: Popular or not, that isn’t in the lists.
    reply: Its dot product would double, so it should win by even more.
  format: steps
  prompt: An app picks by angle, by distance or by the raw dot product. You can’t see which, only what it picks.
    The listener is [0, 5]. Halo is [0, 1], Roar is [12, 10]. It picks **Roar**.
  reference_answer: Halo gives 5, Roar gives 50. Halo is nearer and has the same direction, so the other two would
    pick Halo.
  difficulty: 4
  case_of: inside-the-box
- key: inside-the-box-3
  concept: claim-and-evidence
  kind: check
  dimension: application
  solved:
  - Work out what each tool would have picked.
  - Which tool agrees with the app?
  - What pick would that tool never make?
  parts:
  - kind: number
    ask: How far is Drift from the listener?
    right: 2
    reply: The gaps are 0 and 2.
    slips:
    - t: 4
      note: Now take the square root.
  - kind: number
    ask: How far is Dusk from the listener?
    right: 2.5
    reply: 'The gaps are 2 and 1.5: √(4 + 2.25) = 2.5.'
    slips:
    - t: 3.5
      note: Square both gaps first, add, then take the root.
    - t: 6.25
      note: Now take the square root.
  - kind: choice
    ask: Which tool is it using?
    right:
    - Angle
    wrong:
    - t: Distance
      note: Drift is 2 away and Dusk is 2.5.
    - t: The raw dot product
      note: Drift gives 19 and Dusk gives 12.5.
    reply: 'Dusk is half the listener: the same direction. Drift is nearer, and it has the bigger dot product.'
    inOrder:
    - Distance
    - Angle
    - The raw dot product
  - kind: choice
    ask: What would prove you wrong?
    right:
    - Dusk gets ten times as strong and now loses
    wrong:
    - t: Drift gets a new cover
      note: That isn’t in the lists.
    - t: Dusk wins for someone at [8, −6]
      note: Same direction, so that’s what you expect.
    reply: Strength doesn’t change an angle, so it should still win.
  format: steps
  prompt: An app picks by angle, by distance or by the raw dot product. You can’t see which, only what it picks.
    The listener is [4, −3]. Drift is [4, −1], Dusk is [2, −1.5]. It picks **Dusk**.
  reference_answer: 'Dusk is half the listener: the same direction. Drift is nearer, and it has the bigger dot product.'
  difficulty: 4
  case_of: inside-the-box
- key: halfway-song
  concept: vector-arithmetic
  kind: end_check
  stage: apply
  dimension: application
  text: '[{{4}}, {{2}}]'
  decoys:
  - '8'
  - '3'
  replies:
  - piece: '8'
    gap: 1
    note: That’s the sum. Halve it.
  - piece: '4'
    gap: 2
    note: That’s the sum. Halve it.
  - piece: '3'
    gap: 2
    note: −1 + 5 is 4, not 6.
  typed: true
  format: blanks
  prompt: Which song is exactly halfway between [2, −1] and [6, 5]?
  reference_answer: 'Add them and halve: [8, 4] ÷ 2 = [4, 2].'
  difficulty: 2
- key: which-remix
  concept: vector-arithmetic
  kind: end_check
  stage: apply
  dimension: application
  options:
  - text: Add [1, 1], then double
    correct: true
  - text: Double, then add [1, 1]
    note: That lands on [5, 1].
  - text: Triple, then add [1, 2]
    note: That lands on [7, 2].
  format: choice
  prompt: A song at [2, 0] ends up at [6, 2]. Which remix did that?
  reference_answer: '[2, 0] + [1, 1] = [3, 1], doubled is [6, 2].'
  difficulty: 2
- key: windy-drone
  concept: vector-arithmetic
  kind: end_check
  stage: apply
  dimension: application
  answer: 12
  tolerance: 0
  format: numeric
  prompt: Every minute a drone flies [3, 1] and the wind pushes it [−1, 2]. It starts at [0, 0]. Where is it after
    4 minutes? Give the **second** number.
  reference_answer: 'Each minute it really moves [2, 3]. Four minutes: [8, 12].'
  difficulty: 3
- key: what-was-added
  concept: vector-arithmetic
  kind: end_check
  stage: apply
  dimension: application
  text: '[{{−3}}, {{2}}]'
  decoys:
  - '3'
  - −2
  replies:
  - piece: '3'
    gap: 1
    note: Energy went down, so the change is negative.
  - piece: −2
    gap: 2
    note: Joy went up.
  typed: true
  format: blanks
  prompt: A song was at [5, 1]. After one change it’s at [2, 3]. What was added?
  reference_answer: 2 − 5 = −3 and 3 − 1 = 2.
  difficulty: 2
- key: joy-first-then-energy
  concept: vector-span
  kind: end_check
  stage: apply
  dimension: application
  answer: 4
  tolerance: 0
  format: numeric
  prompt: Starting at [0, 0], slider A adds [2, 1] and is already on 3 notches. Slider B adds [−1, 3]. You move
    B until the song has 9 joy. How much **energy** does it have then?
  reference_answer: 'A brings [6, 3], so 6 joy are missing: 2 notches of B. Energy ends at 6 − 2 = 4.'
  difficulty: 3
- key: five-notches
  concept: vector-span
  kind: end_check
  stage: apply
  dimension: application
  answer: 11
  tolerance: 0
  format: numeric
  prompt: Slider A adds [3, 0], slider B adds [1, 1]. Starting at [0, 0], you use 5 notches in all and end with
    2 joy. How much **energy** do you have?
  reference_answer: 'Only B adds joy, so B gets 2 notches and A gets 3: 9 + 2 = 11.'
  difficulty: 3
- key: missing-middle
  concept: vector-span
  kind: end_check
  stage: apply
  dimension: application
  answer: 1
  tolerance: 0
  format: numeric
  prompt: You mix [1, 0, 3] and [0, 1, −2] by any amount. A song starts with 2 and ends with 4. What is its **middle**
    number?
  reference_answer: 'The last place is 3 × the first − 2 × the middle: 6 − 2 × 1 = 4.'
  difficulty: 3
- key: robot-steps
  concept: vector-span
  kind: end_check
  stage: apply
  dimension: application
  answer: 6
  tolerance: 0
  format: numeric
  prompt: A robot can only step [2, 0] or [0, 3], forward or back. How many steps does it need from [1, 1] to [7,
    10]?
  reference_answer: 'It has to move [6, 9]: three steps of each kind.'
  difficulty: 2
- key: rebuild-b
  concept: basis-and-dimension
  kind: end_check
  stage: apply
  dimension: application
  answer: 2
  tolerance: 0
  format: numeric
  prompt: C is 2 × A − B. Now B breaks, and you still have A and C. How many of **A** go into one B?
  reference_answer: 'Add B on both sides and take C away: B = 2 × A − C.'
  difficulty: 3
- key: twice-the-recipe
  concept: basis-and-dimension
  kind: end_check
  stage: apply
  dimension: application
  text: '{{8}} and {{6}}'
  decoys:
  - '4'
  - '5'
  replies:
  - piece: '6'
    gap: 1
    note: That adds 2. Twice as strong multiplies.
  - piece: '5'
    gap: 2
    note: That adds 2. Twice as strong multiplies.
  typed: true
  format: blanks
  prompt: In one basis, a song’s recipe is 4 and 3. What is the recipe for the song that is twice as strong?
  reference_answer: Doubling the song doubles every amount in its only recipe.
  difficulty: 2
- key: really-needed
  concept: basis-and-dimension
  kind: end_check
  stage: apply
  dimension: application
  answer: 3
  tolerance: 0
  format: numeric
  prompt: 'Four presets: [1, 2, 0], [0, 1, 1], [1, 3, 1], [0, 0, 2]. How many do you really need to make everything
    they can make together?'
  reference_answer: '[1, 3, 1] is the first two added up. The other three can’t be mixed from each other.'
  difficulty: 3
- key: lost-column
  concept: basis-and-dimension
  kind: end_check
  stage: apply
  dimension: application
  answer: 47
  tolerance: 0
  format: numeric
  prompt: A table stores goals scored, goals let in and the difference (scored minus let in). “Let in” got deleted.
    One team scored 41, and its difference is −6. How many goals did it let in?
  reference_answer: 41 − 47 = −6. Any two of the three columns rebuild the third.
  difficulty: 2
- key: make-it-zero
  concept: cosine-similarity
  kind: end_check
  stage: apply
  dimension: application
  answer: -3
  tolerance: 0
  format: numeric
  prompt: '[2, 1, 3] and [4, 1, ?] have similarity 0. What is the missing number?'
  reference_answer: 'The dot product has to be 0: 8 + 1 + 3 × ? = 0.'
  difficulty: 2
- key: exact-opposite
  concept: cosine-similarity
  kind: end_check
  stage: apply
  dimension: application
  text: '[{{−10}}, {{−24}}]'
  decoys:
  - '10'
  - '24'
  replies:
  - piece: '10'
    gap: 1
    note: That’s similarity 1. This one points the other way.
  - piece: '24'
    gap: 2
    note: That’s similarity 1. This one points the other way.
  typed: true
  format: blanks
  prompt: A song has similarity −1 with [5, 12], and its arrow is 26 long. Which song is it?
  reference_answer: '[5, 12] is 13 long. Twice as long and turned around: [−10, −24].'
  difficulty: 3
- key: rank-by-mood
  concept: cosine-similarity
  kind: end_check
  stage: apply
  dimension: application
  items:
  - '[5, 5]'
  - '[4, 1]'
  - '[1, −1]'
  - '[−2, −2]'
  format: order
  prompt: The listener is [1, 1]. Rank these songs by similarity, best first.
  reference_answer: Same direction, close, a right angle, opposite. Their lengths don’t matter.
  difficulty: 2
- key: yes-no-match
  concept: cosine-similarity
  kind: end_check
  stage: apply
  dimension: application
  answer: 0.5
  tolerance: 0.001
  format: numeric
  prompt: Two people answer 4 questions, 1 for yes and −1 for no. They agree on 3 and disagree on 1. Drawn as an
    arrow, each list has length 2, because √(1 + 1 + 1 + 1) = 2. What is their similarity?
  reference_answer: Three products are 1 and one is −1, so the dot product is 2. Then 2 ÷ (2 × 2) = 0.5.
  difficulty: 3
- key: five-to-the-right
  concept: distance-or-angle
  kind: end_check
  stage: apply
  dimension: application
  answer: 7
  tolerance: 0
  format: numeric
  prompt: A song is 5 away from [2, 3]. It has the same joy and more energy. How much **energy** does it have?
  reference_answer: 'All 5 go into energy: 2 + 5 = 7.'
  difficulty: 2
- key: total-jump
  concept: distance-or-angle
  kind: end_check
  stage: apply
  dimension: application
  answer: 14
  tolerance: 0
  format: numeric
  prompt: A set list goes [2, 7], then [8, −1], then [8, 3]. How far does the mood move in all, both jumps added
    up?
  reference_answer: The first jump is [6, −8], which is 10 long. The second is 4 up. Together 14.
  difficulty: 3
- key: wins-by-angle
  concept: distance-or-angle
  kind: end_check
  stage: apply
  dimension: application
  options:
  - text: '[1, 3]'
    correct: true
  - text: '[3, 6]'
    note: It’s the nearest one, 1 away.
  - text: '[4, 5]'
    note: It’s 2.2 away, and off the listener’s line.
  format: choice
  prompt: The listener is [2, 6]. Which song is best by angle and worst by distance?
  reference_answer: '[1, 3] is on the listener’s line, and 3.2 away.'
  difficulty: 2
- key: straight-ride
  concept: distance-or-angle
  kind: end_check
  stage: apply
  dimension: application
  answer: 30
  tolerance: 0
  format: numeric
  prompt: A courier rides in a straight line from [0, 0] to [6, 8], in kilometers, at 20 kilometers an hour. How
    many **minutes** does it take?
  reference_answer: The ride is 10 km long, which is half an hour.
  difficulty: 3
- key: opposite-and-away
  concept: distance-or-angle
  kind: end_check
  stage: connect
  dimension: synthesis
  answer: 4
  tolerance: 0
  format: numeric
  prompt: A song has similarity −1 with [8, 6] and is 14 away from it. How long is its arrow?
  reference_answer: 'They lie on one line, on opposite sides of [0, 0], so the two lengths add up to 14: 14 − 10
    = 4.'
  difficulty: 4
---
## New problems, no labels {#songs}
<!-- locator: Idea 1 -->
<!-- concept: vector-arithmetic -->
<!-- short -->

You run a music app now. Every song is a list: [energy, joy].

Eleven new problems, and nobody tells you which idea to use. Grab some paper, work it out and enter the answer. Miss one and it comes back with new numbers.

<!-- task: undo-the-remix -->

<!-- task: aim-for-a-score -->

<!-- task: two-sliders -->

<!-- task: one-song-backwards -->

<!-- task: turn-it-up -->

<!-- task: the-broken-preset -->

<!-- task: same-mix-new-strength -->

<!-- task: same-average -->

<!-- task: the-hidden-rule -->

<!-- task: what-will-it-find -->

<!-- task: inside-the-box -->

### Unit done
You undid a remix, aimed for a score, replaced a broken preset and worked out what an app was hiding.

Next puzzle: you’ve moved one arrow at a time. What if a machine moved **every** arrow at once?

## The unit on one page {#full-unit}
<!-- locator: Full text -->

- **An arrow is an ordered list.** Add and stretch it place by place. Matching places must mean the same thing.
- **A mix** stretches arrows and adds them. Two arrows reach the whole flat map unless they share a line. Check whether negative amounts are allowed.
- **A spare** can be mixed from the others. No spares and everything in reach is a basis: one recipe for every spot.
- **The dot product** multiplies matching places and adds. Divide by both lengths and only direction is left: 1 the same way, 0 a right angle, −1 opposite.
- **Angle or distance?** Angle compares the mix, distance the mix and the amount. The job decides.
- **What’s missing?** A score speaks about what’s in the lists, in the units they use. Language, age and words count only if someone wrote them down.
- **Not found isn’t impossible.** A search speaks for the amounts it tried. Work them out by hand before you believe a “no”.
- **Claim, evidence, fix, test.** Point to the line that would be there only if you’re right, then say what would prove you wrong.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Interactive Linear Algebra](https://textbooks.math.gatech.edu/ila/) by Dan Margalit and Joseph Rabinoff, an open textbook. Its next chapters move every arrow at once.
