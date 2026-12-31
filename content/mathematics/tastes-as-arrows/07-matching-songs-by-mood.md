---
slug: matching-songs-by-mood
title: 'Checkpoint: matching songs by mood'
objectives:
- Use every idea of the unit in a new setting
- Settle what a request means before you compute
- Decide what to hand to an AI, and what to keep
concepts:
- the-right-question
exercises:
- key: the-remix
  concept: vector-arithmetic
  kind: check
  dimension: application
  solved:
  - Add place by place first.
  - Then stretch every place by the same number.
  parts:
  - kind: choice
    ask: Where does it land?
    right:
    - '[6, 4]'
    wrong:
    - t: '[3, 4]'
      note: Only joy got doubled.
    - t: '[5, 1]'
      note: This doubles first and adds after.
    reply: '[3, 2], doubled.'
  format: steps
  prompt: Rooftop is [2, −1]. The remix adds [1, 3], then doubles everything.
  reference_answer: '[3, 2], doubled.'
  difficulty: 3
- key: the-remix-2
  concept: vector-arithmetic
  kind: check
  dimension: application
  solved:
  - Add place by place first.
  - Then stretch every place by the same number.
  parts:
  - kind: choice
    ask: Where does it land?
    right:
    - '[6, 9]'
    wrong:
    - t: '[2, 9]'
      note: Only joy got tripled.
    - t: '[10, 7]'
      note: This triples first and adds after.
    reply: '[2, 3], tripled.'
  format: steps
  prompt: Night Bus is [4, 2]. The remix adds [−2, 1], then triples everything.
  reference_answer: '[2, 3], tripled.'
  difficulty: 3
  case_of: the-remix
- key: the-remix-3
  concept: vector-arithmetic
  kind: check
  dimension: application
  solved:
  - Add place by place first.
  - Then stretch every place by the same number.
  parts:
  - kind: choice
    ask: Where does it land?
    right:
    - '[2, 2]'
    wrong:
    - t: '[4, 2]'
      note: Only joy got halved.
    - t: '[3.5, 1.5]'
      note: This halves first and adds after.
    reply: '[4, 4], halved.'
  format: steps
  prompt: Sunroof is [1, 5]. The acoustic cut adds [3, −1], then halves everything.
  reference_answer: '[4, 4], halved.'
  difficulty: 3
  case_of: the-remix
- key: the-remix-4
  concept: vector-arithmetic
  kind: check
  dimension: application
  solved:
  - Add place by place first.
  - Then stretch every place by the same number.
  parts:
  - kind: choice
    ask: Where does it land?
    right:
    - '[−2, 8]'
    wrong:
    - t: '[−1, 8]'
      note: Only joy got doubled.
    - t: '[−3, 7]'
      note: This doubles first and adds after.
    reply: '[−1, 4], doubled.'
  format: steps
  prompt: Low Tide is [−2, 3]. The remix adds [1, 1], then doubles everything.
  reference_answer: '[−1, 4], doubled.'
  difficulty: 3
  case_of: the-remix
- key: two-presets
  concept: vector-span
  kind: check
  dimension: application
  solved:
  - Two arrows reach the whole map unless they share a line.
  - Then check whether negative amounts are allowed.
  parts:
  - kind: choice
    ask: Can it make the target?
    right:
    - 'No: they share a line'
    wrong:
    - t: 'Yes: two presets reach everything'
      note: Only when they’re on different lines.
    - t: 'No: the amounts are too small'
      note: Any amount is allowed. Size isn’t the limit.
    reply: '[3, 6] is three times [1, 2], and [2, 1] is off that line.'
  format: steps
  prompt: A mixer blends two presets, [1, 2] and [3, 6], by any amount, even negative. The target is [2, 1].
  reference_answer: '[3, 6] is three times [1, 2], and [2, 1] is off that line.'
  difficulty: 3
- key: two-presets-2
  concept: vector-span
  kind: check
  dimension: application
  solved:
  - Two arrows reach the whole map unless they share a line.
  - Then check whether negative amounts are allowed.
  parts:
  - kind: choice
    ask: Can it make the target?
    right:
    - 'Yes: they’re on different lines'
    wrong:
    - t: 'No: the target goes below zero'
      note: So can the amounts.
    - t: 'No: they aren’t at right angles'
      note: They don’t need to be.
    reply: 2 of the first and −3 of the second.
  format: steps
  prompt: A mixer blends two presets, [1, 2] and [2, 1], by any amount, even negative. The target is [−4, 1].
  reference_answer: 2 of the first and −3 of the second.
  difficulty: 3
  case_of: two-presets
- key: two-presets-3
  concept: vector-span
  kind: check
  dimension: application
  solved:
  - Two arrows reach the whole map unless they share a line.
  - Then check whether negative amounts are allowed.
  parts:
  - kind: choice
    ask: Can it make the target?
    right:
    - 'Yes: it’s on their line'
    wrong:
    - t: 'No: they only cover a line'
      note: True, and [6, −3] is on it.
    - t: 'Yes: two presets reach everything'
      note: Not these two. They share a line.
    reply: It’s three times [2, −1].
  format: steps
  prompt: A mixer blends two presets, [2, −1] and [−4, 2], by any amount, even negative. The target is [6, −3].
  reference_answer: It’s three times [2, −1].
  difficulty: 3
  case_of: two-presets
- key: two-presets-4
  concept: vector-span
  kind: check
  dimension: application
  solved:
  - Two arrows reach the whole map unless they share a line.
  - Then check whether negative amounts are allowed.
  parts:
  - kind: choice
    ask: Can it make the target?
    right:
    - 'No: nothing pulls joy down'
    wrong:
    - t: 'Yes: they span the map'
      note: Only if amounts could go below zero.
    - t: 'No: they share a line'
      note: One is energy, the other is joy.
    reply: It would take −2 of [0, 1].
  format: steps
  prompt: A mixer blends two presets, [1, 0] and [0, 1], but no amount can go below zero. The target is [3, −2].
  reference_answer: It would take −2 of [0, 1].
  difficulty: 3
  case_of: two-presets
- key: clear-out
  concept: basis-and-dimension
  kind: check
  dimension: application
  solved:
  - A spare can be mixed from the others.
  - On a flat map you need two arrows on different lines, and no more.
  parts:
  - kind: choice
    ask: How many can you delete and still make every mood?
    right:
    - One, any of them
    wrong:
    - t: 'None: all three differ'
      note: Different isn’t the same as needed.
    - t: 'Two: one is enough'
      note: One preset only covers a line.
    reply: Any two are on different lines, and two is enough.
  format: steps
  prompt: 'You own three presets: [1, 1], [1, −1], [4, 2].'
  reference_answer: Any two are on different lines, and two is enough.
  difficulty: 3
- key: clear-out-2
  concept: basis-and-dimension
  kind: check
  dimension: application
  solved:
  - A spare can be mixed from the others.
  - On a flat map you need two arrows on different lines, and no more.
  parts:
  - kind: choice
    ask: How many can you delete and still make every mood?
    right:
    - One, but not [1, 0]
    wrong:
    - t: One, any of them
      note: Without [1, 0], the other two share a line.
    - t: 'None: all three differ'
      note: '[2, 4] is [1, 2] doubled.'
    reply: '[1, 2] and [2, 4] are copies. [1, 0] has no backup.'
  format: steps
  prompt: 'You own three presets: [1, 2], [2, 4], [1, 0].'
  reference_answer: '[1, 2] and [2, 4] are copies. [1, 0] has no backup.'
  difficulty: 3
  case_of: clear-out
- key: clear-out-3
  concept: basis-and-dimension
  kind: check
  dimension: application
  solved:
  - A spare can be mixed from the others.
  - On a flat map you need two arrows on different lines, and no more.
  parts:
  - kind: choice
    ask: How many can you delete and still make every mood?
    right:
    - None
    wrong:
    - t: 'One: they share the energy part'
      note: Overlapping isn’t repeating.
    - t: 'One: [1, 1] is slanted'
      note: Slanted isn’t spare.
    reply: Different lines, and you need two.
  format: steps
  prompt: 'You own two presets: [1, 0], [1, 1].'
  reference_answer: Different lines, and you need two.
  difficulty: 3
  case_of: clear-out
- key: clear-out-4
  concept: basis-and-dimension
  kind: check
  dimension: application
  solved:
  - A spare can be mixed from the others.
  - On a flat map you need two arrows on different lines, and no more.
  parts:
  - kind: choice
    ask: How many can you delete and still make every mood?
    right:
    - 'One: [0, 0]'
    wrong:
    - t: One, any of them
      note: Without [2, 1] or [1, 3], you’re down to a line.
    - t: 'None: [0, 0] is harmless'
      note: It’s harmless, and it’s still a spare.
    reply: It adds nothing. The other two cover the map.
  format: steps
  prompt: 'You own three presets: [0, 0], [2, 1], [1, 3].'
  reference_answer: It adds nothing. The other two cover the map.
  difficulty: 3
  case_of: clear-out
- key: score-the-song
  concept: dot-product
  kind: check
  dimension: application
  solved:
  - Multiply matching places, then add.
  - Watch the signs.
  parts:
  - kind: number
    ask: What’s the dot product?
    right: 10
    reply: 12 − 2 = 10.
    slips:
    - t: 14
      note: The second product is −2 × 1, so take 2 away.
  format: steps
  prompt: A listener is [3, −2]. A song is [4, 1].
  reference_answer: 12 − 2 = 10.
  difficulty: 3
- key: score-the-song-2
  concept: dot-product
  kind: check
  dimension: application
  solved:
  - Multiply matching places, then add.
  - Watch the signs.
  parts:
  - kind: number
    ask: What’s the dot product?
    right: 8
    reply: −2 + 10 = 8.
    slips:
    - t: 12
      note: The first product is 2 × −1, so it’s −2.
  format: steps
  prompt: A listener is [2, 5]. A song is [−1, 2].
  reference_answer: −2 + 10 = 8.
  difficulty: 3
  case_of: score-the-song
- key: score-the-song-3
  concept: dot-product
  kind: check
  dimension: application
  solved:
  - Multiply matching places, then add.
  - Watch the signs.
  parts:
  - kind: number
    ask: What’s the dot product?
    right: -2
    reply: −6 + 4 = −2.
    slips:
    - t: 10
      note: The first product is −3 × 2, so it’s −6.
  format: steps
  prompt: A listener is [−3, 1]. A song is [2, 4].
  reference_answer: −6 + 4 = −2.
  difficulty: 3
  case_of: score-the-song
- key: score-the-song-4
  concept: dot-product
  kind: check
  dimension: application
  solved:
  - Multiply matching places, then add.
  - Watch the signs.
  parts:
  - kind: number
    ask: What’s the dot product?
    right: 5
    reply: 0 + 5 = 5. Two negatives make a positive.
    slips:
    - t: -5
      note: −1 × −5 is positive.
  format: steps
  prompt: A listener is [4, −1]. A song is [0, −5].
  reference_answer: 0 + 5 = 5. Two negatives make a positive.
  difficulty: 3
  case_of: score-the-song
- key: what-the-score-says
  concept: cosine-similarity
  kind: check
  dimension: application
  solved:
  - 1 is the same direction, 0 is nothing shared or cancelled out, −1 is opposite.
  - Length doesn’t count.
  parts:
  - kind: choice
    ask: What does it say?
    right:
    - Nothing they care about is in it
    wrong:
    - t: They’ll dislike it
      note: That would be below zero.
    - t: The score is missing
      note: Zero is a real answer here.
    reply: They’re about energy, the song is all joy.
  format: steps
  prompt: 'A listener is [2, 0]. A song is [0, 5]. Similarity: 0.'
  reference_answer: They’re about energy, the song is all joy.
  difficulty: 3
- key: what-the-score-says-2
  concept: cosine-similarity
  kind: check
  dimension: application
  solved:
  - 1 is the same direction, 0 is nothing shared or cancelled out, −1 is opposite.
  - Length doesn’t count.
  parts:
  - kind: choice
    ask: What does it say?
    right:
    - It’s their exact opposite
    wrong:
    - t: Something broke
      note: −1 is a normal answer.
    - t: Nothing is shared
      note: That would be 0.
    reply: Same line, other way.
  format: steps
  prompt: 'A listener is [3, 3]. A song is [−1, −1]. Similarity: −1.'
  reference_answer: Same line, other way.
  difficulty: 3
  case_of: what-the-score-says
- key: what-the-score-says-3
  concept: cosine-similarity
  kind: check
  dimension: application
  solved:
  - 1 is the same direction, 0 is nothing shared or cancelled out, −1 is opposite.
  - Length doesn’t count.
  parts:
  - kind: choice
    ask: What does it say?
    right:
    - Same mood, stronger song
    wrong:
    - t: The two lists are identical
      note: They only point the same way.
    - t: It’s a weak match
      note: 1 is as high as it goes.
    reply: Same direction, four times as long.
  format: steps
  prompt: 'A listener is [1, 2]. A song is [4, 8]. Similarity: 1.'
  reference_answer: Same direction, four times as long.
  difficulty: 3
  case_of: what-the-score-says
- key: what-the-score-says-4
  concept: cosine-similarity
  kind: check
  dimension: application
  solved:
  - 1 is the same direction, 0 is nothing shared or cancelled out, −1 is opposite.
  - Length doesn’t count.
  parts:
  - kind: choice
    ask: What does it say?
    right:
    - A like and a dislike cancel out
    wrong:
    - t: Nothing they care about is in it
      note: Both places matter to them.
    - t: They’ll dislike it
      note: That would be below zero.
    reply: 2 and −2.
  format: steps
  prompt: 'A listener is [2, −1]. A song is [1, 2]. Similarity: 0.'
  reference_answer: 2 and −2.
  difficulty: 3
  case_of: what-the-score-says
- key: pick-the-next-track
  concept: distance-or-angle
  kind: check
  dimension: application
  plane:
    x: [-1, 4]
    y: [-1, 5]
    names:
    - energy
    - joy
    arrows:
    - at: [2, 4]
      t: now
    - at: [1, 2]
      t: '[1, 2]'
    - at: [3, 4]
      t: '[3, 4]'
  solved:
  - Does the job care about the mix, or the amount too?
  - Mix means angle. Amount means distance.
  parts:
  - kind: choice
    ask: Which song fits?
    right:
    - '[1, 2]'
    wrong:
    - t: '[3, 4]'
      note: It’s nearer by ruler, but the mix changed.
    - t: Both fit equally
      note: 'Look at the picture: one of them clearly fits this job better.'
    reply: Same direction, half as strong.
  format: steps
  prompt: A gym wants the same mood mix as [2, 4], soft or strong.
  reference_answer: Same direction, half as strong.
  difficulty: 3
- key: pick-the-next-track-2
  concept: distance-or-angle
  kind: check
  dimension: application
  plane:
    x: [-1, 4]
    y: [-1, 5]
    names:
    - energy
    - joy
    arrows:
    - at: [2, 4]
      t: now
    - at: [3, 4]
      t: '[3, 4]'
    - at: [1, 2]
      t: '[1, 2]'
  solved:
  - Does the job care about the mix, or the amount too?
  - Mix means angle. Amount means distance.
  parts:
  - kind: choice
    ask: Which song fits?
    right:
    - '[3, 4]'
    wrong:
    - t: '[1, 2]'
      note: Same mix, but the strength drops by half.
    - t: Both fit equally
      note: 'Look at the picture: one of them clearly fits this job better.'
    reply: It’s 1 step away. The other is 2.2.
  format: steps
  prompt: A DJ wants no jump in mood or strength after [2, 4].
  reference_answer: It’s 1 step away. The other is 2.2.
  difficulty: 3
  case_of: pick-the-next-track
- key: pick-the-next-track-3
  concept: distance-or-angle
  kind: check
  dimension: application
  plane:
    x: [-1, 6]
    y: [-6, 2]
    names:
    - energy
    - joy
    arrows:
    - at: [5, -5]
      t: now
    - at: [1, -1]
      t: '[1, −1]'
    - at: [4, -3]
      t: '[4, −3]'
  solved:
  - Does the job care about the mix, or the amount too?
  - Mix means angle. Amount means distance.
  parts:
  - kind: choice
    ask: Which song fits?
    right:
    - '[1, −1]'
    wrong:
    - t: '[4, −3]'
      note: Nearer by ruler, but a different mix.
    - t: Both fit equally
      note: 'Look at the picture: one of them clearly fits this job better.'
    reply: Same direction, much softer.
  format: steps
  prompt: A film scene needs the same feeling as [5, −5], at any strength.
  reference_answer: Same direction, much softer.
  difficulty: 3
  case_of: pick-the-next-track
- key: pick-the-next-track-4
  concept: distance-or-angle
  kind: check
  dimension: application
  plane:
    x: [-1, 6]
    y: [-6, 2]
    names:
    - energy
    - joy
    arrows:
    - at: [5, -5]
      t: now
    - at: [4, -3]
      t: '[4, −3]'
    - at: [1, -1]
      t: '[1, −1]'
  solved:
  - Does the job care about the mix, or the amount too?
  - Mix means angle. Amount means distance.
  parts:
  - kind: choice
    ask: Which song fits?
    right:
    - '[4, −3]'
    wrong:
    - t: '[1, −1]'
      note: Same mix, but the strength collapses.
    - t: Both fit equally
      note: 'Look at the picture: one of them clearly fits this job better.'
    reply: It’s 2.2 away. The other is 5.7.
  format: steps
  prompt: A DJ wants no jump in mood or strength after [5, −5].
  reference_answer: It’s 2.2 away. The other is 5.7.
  difficulty: 3
  case_of: pick-the-next-track
- key: before-anyone-starts
  concept: the-right-question
  kind: check
  dimension: application
  solved:
  - A vague word hides a decision.
  - Find the words two people could read differently.
  parts:
  - kind: choice
    ask: Pick **two** things to settle first.
    right:
    - What “similar” means
    - Which features count
    wrong:
    - t: What order to show them in
      note: You can shuffle later without redoing the work.
    - t: What to name the playlist
      note: That can wait until it exists.
    reply: Both change which songs win.
  format: steps
  prompt: “Make me a playlist of similar songs.”
  reference_answer: Both change which songs win.
  difficulty: 3
- key: before-anyone-starts-2
  concept: the-right-question
  kind: check
  dimension: application
  solved:
  - A vague word hides a decision.
  - Find the words two people could read differently.
  parts:
  - kind: choice
    ask: Pick **two** things to settle first.
    right:
    - What “calm” looks like in numbers
    - Which people
    wrong:
    - t: How many decimals to keep
      note: That won’t change which songs count as calm.
    - t: Which songs play first
      note: You can’t order them before you’ve found them.
    reply: Calm for a toddler isn’t calm for a runner.
  format: steps
  prompt: “Find songs that calm people down.”
  reference_answer: Calm for a toddler isn’t calm for a runner.
  difficulty: 3
  case_of: before-anyone-starts
- key: before-anyone-starts-3
  concept: the-right-question
  kind: check
  dimension: application
  solved:
  - A vague word hides a decision.
  - Find the words two people could read differently.
  parts:
  - kind: choice
    ask: Pick **two** things to settle first.
    right:
    - What makes a good match
    - What the lists leave out
    wrong:
    - t: How to round the scores
      note: Rounding won’t fix a wrong question.
    - t: How to word the invitation
      note: That comes after you know who to invite.
    reply: Two equal lists can hide a 40-year age gap.
  format: steps
  prompt: “Suggest listeners who should be friends.”
  reference_answer: Two equal lists can hide a 40-year age gap.
  difficulty: 3
  case_of: before-anyone-starts
- key: before-anyone-starts-4
  concept: the-right-question
  kind: check
  dimension: application
  solved:
  - A vague word hides a decision.
  - Find the words two people could read differently.
  parts:
  - kind: choice
    ask: Pick **two** things to settle first.
    right:
    - Different from what?
    - How different is too different?
    wrong:
    - t: Which songs to check first
      note: The order won’t change the verdict.
    - t: How fast it should run
      note: Fast and wrong is still wrong.
    reply: Without both, nobody can say which songs go.
  format: steps
  prompt: “Remove any song that’s too different.”
  reference_answer: Without both, nobody can say which songs go.
  difficulty: 3
  case_of: before-anyone-starts
- key: order-then-break
  concept: cosine-similarity
  kind: check
  dimension: application
  solved:
  - Do the steps on a tiny example.
  - Then try the emptiest input you can think of.
  parts:
  - kind: order
    ask: Put the steps in order. The dot product comes first.
    right:
    - Multiply places and add
    - Find both lengths
    - Divide by both lengths
    - Sort, best first
    reply: That’s the order.
  - kind: choice
    ask: Now one song is [0, 0]. Which step breaks?
    right:
    - Divide by both lengths
    wrong:
    - t: Find both lengths
      note: A length of 0 is a fine answer. Using it is the trouble.
    - t: Sort, best first
      note: It never gets that far with an answer.
    reply: The silent song has length 0.
  format: steps
  prompt: Rank songs by similarity.
  reference_answer: The silent song has length 0.
  difficulty: 4
- key: order-then-break-2
  concept: cosine-similarity
  kind: check
  dimension: application
  solved:
  - Do the steps on a tiny example.
  - Then try the emptiest input you can think of.
  parts:
  - kind: order
    ask: Put the steps in order.
    right:
    - Pick a preset
    - Try mixing it from the others
    - If you can, drop it
    - Repeat with what’s left
    reply: That’s the order.
  - kind: choice
    ask: Now you own just one. Which step has nothing to use?
    right:
    - Try mixing it from the others
    wrong:
    - t: If you can, drop it
      note: You never get that far with an answer.
    - t: Pick a preset
      note: There’s one to pick.
    reply: With no others, there’s nothing to mix.
  format: steps
  prompt: Clear out spare presets.
  reference_answer: With no others, there’s nothing to mix.
  difficulty: 4
  case_of: order-then-break
- key: order-then-break-3
  concept: cosine-similarity
  kind: check
  dimension: application
  solved:
  - Do the steps on a tiny example.
  - Then try the emptiest input you can think of.
  parts:
  - kind: order
    ask: Put the steps in order.
    right:
    - Write one equation per place
    - Cancel one letter
    - Solve for the other
    - Put it back and check
    reply: That’s the order.
  - kind: choice
    ask: Now the presets share a line. Which step gets stuck?
    right:
    - Solve for the other
    wrong:
    - t: Put it back and check
      note: You’d need an answer to put back.
    - t: Write one equation per place
      note: The equations are easy to write. They just don’t settle it.
    reply: Cancelling one letter cancels both, so nothing’s left to solve.
  format: steps
  prompt: Find a recipe for a mood.
  reference_answer: Cancelling one letter cancels both, so nothing’s left to solve.
  difficulty: 4
  case_of: order-then-break
- key: order-then-break-4
  concept: cosine-similarity
  kind: check
  dimension: application
  solved:
  - Do the steps on a tiny example.
  - Then try the emptiest input you can think of.
  parts:
  - kind: order
    ask: Put the steps in order.
    right:
    - Subtract the lists
    - Square both gaps
    - Add them
    - Take the square root
    reply: That’s the order.
  - kind: choice
    ask: Now one song has no joy score. Which step fails first?
    right:
    - Subtract the lists
    wrong:
    - t: Add them
      note: It would, but subtracting fails before that.
    - t: Take the square root
      note: It would, but subtracting fails before that.
    reply: There’s nothing to subtract from.
  format: steps
  prompt: Measure a distance.
  reference_answer: There’s nothing to subtract from.
  difficulty: 4
  case_of: order-then-break
- key: ninety-eight-percent
  concept: what-a-measure-misses
  kind: check
  dimension: application
  solved:
  - A score says how well two lists match.
  - It doesn’t say how much is behind them.
  parts:
  - kind: choice
    ask: What would you ask before believing it?
    right:
    - How many plays is that based on?
    wrong:
    - t: How was the 98 rounded?
      note: 97.6 or 98.4 would mean the same thing.
    - t: How long is the song?
      note: That isn’t part of the match.
    reply: Two plays and two thousand can give the same 98.
  format: steps
  prompt: “This song is a 98% match for you.”
  reference_answer: Two plays and two thousand can give the same 98.
  difficulty: 3
- key: ninety-eight-percent-2
  concept: what-a-measure-misses
  kind: check
  dimension: application
  solved:
  - A score says how well two lists match.
  - It doesn’t say how much is behind them.
  parts:
  - kind: choice
    ask: What would you ask before believing it?
    right:
    - How spread out are they?
    wrong:
    - t: Can I see more decimals?
      note: More decimals on an average don’t show who’s in it.
    - t: Which one listens most?
      note: One person can’t tell you about the group.
    reply: Half at [5, 1] and half at [1, 5] also average [3, 3], and nobody’s there.
  format: steps
  prompt: “Listeners like you average [3, 3].”
  reference_answer: Half at [5, 1] and half at [1, 5] also average [3, 3], and nobody’s there.
  difficulty: 3
  case_of: ninety-eight-percent
- key: ninety-eight-percent-3
  concept: what-a-measure-misses
  kind: check
  dimension: application
  solved:
  - A score says how well two lists match.
  - It doesn’t say how much is behind them.
  parts:
  - kind: choice
    ask: What would you ask before believing it?
    right:
    - Would five others show the same?
    wrong:
    - t: Did it rise by 1.2 or 1.3?
      note: That’s a detail of a number you can’t trust yet.
    - t: Who built the update?
      note: That doesn’t change the evidence.
    reply: Five people can drift up by luck.
  format: steps
  prompt: “Joy went up after the update.” It’s from five listeners.
  reference_answer: Five people can drift up by luck.
  difficulty: 3
  case_of: ninety-eight-percent
- key: ninety-eight-percent-4
  concept: what-a-measure-misses
  kind: check
  dimension: application
  solved:
  - A score says how well two lists match.
  - It doesn’t say how much is behind them.
  parts:
  - kind: choice
    ask: What would you ask before believing it?
    right:
    - Did past fans really like both?
    wrong:
    - t: Is the angle exactly 0?
      note: Say it is. The claim about fans is still untested.
    - t: Which song came out first?
      note: That doesn’t test the claim.
    reply: The match is about the lists. The claim is about people.
  format: steps
  prompt: “These two songs match perfectly, so fans of one will love the other.”
  reference_answer: The match is about the lists. The claim is about people.
  difficulty: 3
  case_of: ninety-eight-percent
- key: hand-it-over
  concept: the-right-question
  kind: check
  dimension: application
  groups:
    Hand to AI:
    - Score 5,000 songs
    - List songs missing a score
    - Tidy the file names
    Keep:
    - Define “similar”
    - Delete a listener’s history
  replies:
  - piece: Define “similar”
    note: AI can suggest. Someone has to own the choice.
  - piece: Tidy the file names
    note: Easy to check, easy to undo.
  format: sort
  prompt: AI, or a person? Hand over what is easy to check and cheap to undo.
  reference_answer: Scores can be spot-checked. A deleted history is gone.
  difficulty: 3
- key: hand-it-over-2
  concept: the-right-question
  kind: check
  dimension: application
  groups:
    Hand to AI:
    - Draft ten playlist titles
    - Find duplicate songs
    - Turn minutes into seconds
    Keep:
    - Approve songs for a funeral
    - Choose what data to collect
  replies:
  - piece: Approve songs for a funeral
    note: You can’t take it back afterward.
  - piece: Find duplicate songs
    note: You can check a pair in seconds.
  format: sort
  prompt: AI, or a person? Hand over what is easy to check and cheap to undo.
  reference_answer: A bad title costs nothing. A wrong song at a funeral can’t be undone.
  difficulty: 3
  case_of: hand-it-over
- key: hand-it-over-3
  concept: the-right-question
  kind: check
  dimension: application
  groups:
    Hand to AI:
    - Group songs by angle
    - Check each list has two numbers
    - Draft a first test
    Keep:
    - Tell an artist they’re dropped
    - Allow using private plays
  replies:
  - piece: Allow using private plays
    note: That’s a promise to people. A person has to answer for it.
  - piece: Draft a first test
    note: It’s a draft. You read it before it runs.
  format: sort
  prompt: AI, or a person? Hand over what is easy to check and cheap to undo.
  reference_answer: The two you keep affect people who didn’t agree to it.
  difficulty: 3
  case_of: hand-it-over
- key: hand-it-over-4
  concept: the-right-question
  kind: check
  dimension: application
  groups:
    Hand to AI:
    - Chart last month’s plays
    - Spot lists in the wrong order
    - Suggest three measures
    Keep:
    - Pick the measure to launch
    - Email every listener
  replies:
  - piece: Pick the measure to launch
    note: Suggesting is safe to hand over. Choosing isn’t.
  - piece: Suggest three measures
    note: Suggestions are free to reject.
  format: sort
  prompt: AI, or a person? Hand over what is easy to check and cheap to undo.
  reference_answer: You can ignore a suggestion. You can’t unsend an email.
  difficulty: 3
  case_of: hand-it-over
- key: question-recall-1
  concept: the-right-question
  kind: end_check
  stage: recall
  dimension: recall
  text: Hand work over when checking it is {{easier}} than doing it, and a mistake is {{cheap}} to undo.
  decoys:
  - harder
  - impossible
  format: blanks
  prompt: Finish the sentence.
  reference_answer: If either part fails, keep the work.
  difficulty: 1
- key: question-apply-1
  concept: the-right-question
  kind: end_check
  stage: apply
  dimension: application
  groups:
    Settle first:
    - Best by plays, or by ratings?
    - Songs released this year, or played this year?
    Can wait:
    - What color is the page?
    - How many decimals to show?
  format: sort
  prompt: “Show me the best songs of the year.” Sort the questions.
  reference_answer: The first two change which songs win. The others change how the list looks.
  difficulty: 2
- key: question-distinguish-1
  concept: the-right-question
  kind: end_check
  stage: distinguish
  dimension: analysis
  groups:
    Keep:
    - Decide who gets a refund
    - Send the news to every customer
    Hand over:
    - Count the refunds by month
    - Suggest five subject lines
  replies:
  - piece: Suggest five subject lines
    note: You read them before anyone else does.
  format: sort
  prompt: Which of these would you keep instead of handing them to an AI?
  reference_answer: Keep what affects people and can’t be taken back.
  difficulty: 2
- key: question-transfer-1
  concept: the-right-question
  kind: end_check
  stage: transfer
  dimension: application
  options:
  - text: A shop with no ratings yet
    correct: true
  - text: A shop with one bad rating
    note: The average of one number is that number.
  - text: A shop with thousands of ratings
    note: Slower, and still an average.
  format: choice
  prompt: A script averages the ratings of a shop. Which input breaks it?
  reference_answer: The average divides by the number of ratings, and that is 0.
  difficulty: 3
- key: question-connect-1
  concept: the-right-question
  kind: end_check
  stage: connect
  dimension: synthesis
  items:
  - Settle what “similar” means
  - Choose angle or distance
  - Try it on an empty list and a tiny one
  - Let the AI score 5,000 songs
  - Spot-check twenty of them yourself
  format: order
  prompt: Put the work in order.
  reference_answer: Meaning first, then the tool, then the odd cases. Only then is it worth running at scale.
  difficulty: 3
---
## Ten songs, no labels {#songs}
<!-- locator: Idea 1 -->
<!-- concept: the-right-question -->
<!-- short -->

Every song is a list: [energy, joy]. Sad songs go below zero on joy.

Ten questions, mixed up. Miss one and it comes back as a new version. Try as often as you like.

<!-- task: the-remix -->

<!-- task: what-the-score-says -->

<!-- task: two-presets -->

<!-- task: before-anyone-starts -->

<!-- task: score-the-song -->

<!-- task: clear-out -->

<!-- task: pick-the-next-track -->

<!-- task: order-then-break -->

<!-- task: ninety-eight-percent -->

<!-- task: hand-it-over -->

### Unit done
You can mix arrows, drop spares, compare two, and say what the comparison misses.

Next puzzle: you’ve moved one arrow at a time. What if a machine moved **every** arrow at once?

## The unit on one page {#full-unit}
<!-- locator: Full text -->

- **An arrow is an ordered list.** Add and stretch it place by place. Matching places must mean the same thing.
- **A mix** stretches arrows and adds them. Two arrows reach the whole flat map unless they share a line. Check whether negative amounts are allowed.
- **A spare** can be mixed from the others. No spares and everything in reach is a basis: one recipe for every spot.
- **The dot product** multiplies matching places and adds. Divide by both lengths and only direction is left: 1 the same way, 0 a right angle, −1 opposite.
- **Angle or distance?** Angle compares the mix, distance the mix and the amount. The job decides.
- **What’s missing?** A score speaks about what’s in the lists, and says nothing about how much is behind them.

## Before you hand it over {#full-question}
<!-- locator: Full text -->

Most trouble starts before the first number. “Make me a playlist of similar songs” hides two decisions: what similar means, and which features count. Find the words that two people could read differently, and settle those first. Names, colors and decimals can wait.

Then try to break your own plan. Take the emptiest input you can think of: a song that is [0, 0], a shop with a single preset, a list with a number missing. See which step gives up.

And decide who does what. Hand work to an AI when checking it is easier than doing it **and** a mistake is cheap to undo: scoring songs, finding duplicates, drafting titles. If either part fails, keep it. An AI can suggest what “similar” should mean. Someone has to own the choice.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Interactive Linear Algebra](https://textbooks.math.gatech.edu/ila/) by Dan Margalit and Joseph Rabinoff, an open textbook. Its next chapters move every arrow at once.
