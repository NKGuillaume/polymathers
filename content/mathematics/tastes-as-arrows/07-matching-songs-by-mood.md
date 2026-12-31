---
slug: matching-songs-by-mood
title: 'Checkpoint: matching songs by mood'
objectives:
- Use every idea of the unit in a new setting
- Pick the right idea when nobody tells you which one it is
- Find the mistake in a program or a claim
concepts:
- vector-arithmetic
- vector-span
- basis-and-dimension
- cosine-similarity
- distance-or-angle
retired:
- before-anyone-starts
- ninety-eight-percent
- hand-it-over
- question-recall-1
- question-apply-1
- question-distinguish-1
- question-transfer-1
- question-connect-1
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
- key: the-borrowed-list
  concept: shared-order
  kind: check
  dimension: application
  solved:
  - What does each place stand for, in both lists?
  - Put them in one order first, then add.
  parts:
  - kind: choice
    ask: What’s the new total?
    right:
    - '[3, 7]'
    wrong:
    - t: '[7, 3]'
      note: That adds their joy to our energy.
    - t: '[2, 2, 1, 5]'
      note: That glues the lists together. Adding goes place by place.
    reply: In our order it’s [1, 5]. Then add.
  format: steps
  prompt: 'Our songs are [energy, joy]. A partner sends **[joy, energy]**: [5, 1]. Our total so far is [2, 2].'
  reference_answer: In our order it’s [1, 5]. Then add.
  difficulty: 3
- key: the-borrowed-list-2
  concept: shared-order
  kind: check
  dimension: application
  solved:
  - What does each place stand for, in both lists?
  - Put them in one order first, then add.
  parts:
  - kind: choice
    ask: What’s the new total?
    right:
    - '[5, 1]'
    wrong:
    - t: '[−1, 7]'
      note: That adds their joy to our energy.
    - t: '[1, 3, 4, −2]'
      note: That glues the lists together. Adding goes place by place.
    reply: In our order it’s [4, −2]. Then add.
  format: steps
  prompt: 'Our songs are [energy, joy]. A partner sends **[joy, energy]**: [−2, 4]. Our total so far is [1, 3].'
  reference_answer: In our order it’s [4, −2]. Then add.
  difficulty: 3
  case_of: the-borrowed-list
- key: the-borrowed-list-3
  concept: shared-order
  kind: check
  dimension: application
  solved:
  - What does each place stand for, in both lists?
  - Put them in one order first, then add.
  parts:
  - kind: choice
    ask: What’s the new total?
    right:
    - '[4, 6]'
    wrong:
    - t: '[3, 7]'
      note: That swaps a list that was already in our order.
    - t: '[1, 4, 3, 2]'
      note: That glues the lists together. Adding goes place by place.
    reply: Both lists use the same order, so just add.
  format: steps
  prompt: 'Our songs are [energy, joy]. A partner sends **[energy, joy]**: [3, 2]. Our total so far is [1, 4].'
  reference_answer: Both lists use the same order, so just add.
  difficulty: 3
  case_of: the-borrowed-list
- key: the-borrowed-list-4
  concept: shared-order
  kind: check
  dimension: application
  solved:
  - What does each place stand for, in both lists?
  - Put them in one order first, then add.
  parts:
  - kind: choice
    ask: What’s the new total?
    right:
    - '[10, 1]'
    wrong:
    - t: '[4, 7]'
      note: That adds their energy to our joy.
    - t: '[4, 1, 6, 0]'
      note: That glues the lists together. Adding goes place by place.
    reply: In our order it’s [6, 0]. Then add.
  format: steps
  prompt: Our songs are [energy, joy]. An old file says **[joy, energy]** and holds [0, 6]. Our total so far is
    [4, 1].
  reference_answer: In our order it’s [6, 0]. Then add.
  difficulty: 3
  case_of: the-borrowed-list
- key: the-search-that-stopped
  concept: search-limits
  kind: check
  dimension: application
  code:
  - a, b, goal = [1, 0], [1, 2], [-1, 4]
  - amounts = range(0, 6)
  - 'print(search(a, b, goal, amounts))  # False'
  solved:
  - Work out the amounts by hand first.
  - Does the code ever try those amounts?
  - '`range` stops one before its last number.'
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 2
    miss: The presets and the goal are given. Which line decides what gets tried?
    reply: It takes 2 of [1, 2] and −3 of [1, 0]. Line 2 never goes below zero.
  - kind: fix
    ask: Fix it.
    text: amounts = range({{-3}}, 6)
    tiles:
    - t: '1'
      note: That tries even fewer amounts.
    - t: '-2'
      note: Close. It takes −3 of [1, 0].
    reply: Now −3 of [1, 0] gets tried.
    typed:
    - amounts = range(-3, 3)
    - amounts = range(-3, 4)
    - amounts = range(-3, 5)
    - amounts = range(-3, 6)
    - amounts = range(-3, 7)
    - amounts = range(-3, 8)
    - amounts = range(-3, 9)
    - amounts = range(-3, 10)
    - amounts = range(-3, 11)
    - amounts = range(-3, 20)
    - amounts = range(-3, 21)
    - amounts = range(-3, 50)
    - amounts = range(-3, 51)
    - amounts = range(-3, 100)
    - amounts = range(-3, 101)
    - amounts = range(-4, 3)
    - amounts = range(-4, 4)
    - amounts = range(-4, 5)
    - amounts = range(-4, 6)
    - amounts = range(-4, 7)
    - amounts = range(-4, 8)
    - amounts = range(-4, 9)
    - amounts = range(-4, 10)
    - amounts = range(-4, 11)
    - amounts = range(-4, 20)
    - amounts = range(-4, 21)
    - amounts = range(-4, 50)
    - amounts = range(-4, 51)
    - amounts = range(-4, 100)
    - amounts = range(-4, 101)
    - amounts = range(-5, 3)
    - amounts = range(-5, 4)
    - amounts = range(-5, 5)
    - amounts = range(-5, 6)
    - amounts = range(-5, 7)
    - amounts = range(-5, 8)
    - amounts = range(-5, 9)
    - amounts = range(-5, 10)
    - amounts = range(-5, 11)
    - amounts = range(-5, 20)
    - amounts = range(-5, 21)
    - amounts = range(-5, 50)
    - amounts = range(-5, 51)
    - amounts = range(-5, 100)
    - amounts = range(-5, 101)
    - amounts = range(-6, 3)
    - amounts = range(-6, 4)
    - amounts = range(-6, 5)
    - amounts = range(-6, 6)
    - amounts = range(-6, 7)
    - amounts = range(-6, 8)
    - amounts = range(-6, 9)
    - amounts = range(-6, 10)
    - amounts = range(-6, 11)
    - amounts = range(-6, 20)
    - amounts = range(-6, 21)
    - amounts = range(-6, 50)
    - amounts = range(-6, 51)
    - amounts = range(-6, 100)
    - amounts = range(-6, 101)
    - amounts = range(-8, 3)
    - amounts = range(-8, 4)
    - amounts = range(-8, 5)
    - amounts = range(-8, 6)
    - amounts = range(-8, 7)
    - amounts = range(-8, 8)
    - amounts = range(-8, 9)
    - amounts = range(-8, 10)
    - amounts = range(-8, 11)
    - amounts = range(-8, 20)
    - amounts = range(-8, 21)
    - amounts = range(-8, 50)
    - amounts = range(-8, 51)
    - amounts = range(-8, 100)
    - amounts = range(-8, 101)
    - amounts = range(-9, 3)
    - amounts = range(-9, 4)
    - amounts = range(-9, 5)
    - amounts = range(-9, 6)
    - amounts = range(-9, 7)
    - amounts = range(-9, 8)
    - amounts = range(-9, 9)
    - amounts = range(-9, 10)
    - amounts = range(-9, 11)
    - amounts = range(-9, 20)
    - amounts = range(-9, 21)
    - amounts = range(-9, 50)
    - amounts = range(-9, 51)
    - amounts = range(-9, 100)
    - amounts = range(-9, 101)
    - amounts = range(-10, 3)
    - amounts = range(-10, 4)
    - amounts = range(-10, 5)
    - amounts = range(-10, 6)
    - amounts = range(-10, 7)
    - amounts = range(-10, 8)
    - amounts = range(-10, 9)
    - amounts = range(-10, 10)
    - amounts = range(-10, 11)
    - amounts = range(-10, 20)
    - amounts = range(-10, 21)
    - amounts = range(-10, 50)
    - amounts = range(-10, 51)
    - amounts = range(-10, 100)
    - amounts = range(-10, 101)
    - amounts = range(-20, 3)
    - amounts = range(-20, 4)
    - amounts = range(-20, 5)
    - amounts = range(-20, 6)
    - amounts = range(-20, 7)
    - amounts = range(-20, 8)
    - amounts = range(-20, 9)
    - amounts = range(-20, 10)
    - amounts = range(-20, 11)
    - amounts = range(-20, 20)
    - amounts = range(-20, 21)
    - amounts = range(-20, 50)
    - amounts = range(-20, 51)
    - amounts = range(-20, 100)
    - amounts = range(-20, 101)
    - amounts = range(-50, 3)
    - amounts = range(-50, 4)
    - amounts = range(-50, 5)
    - amounts = range(-50, 6)
    - amounts = range(-50, 7)
    - amounts = range(-50, 8)
    - amounts = range(-50, 9)
    - amounts = range(-50, 10)
    - amounts = range(-50, 11)
    - amounts = range(-50, 20)
    - amounts = range(-50, 21)
    - amounts = range(-50, 50)
    - amounts = range(-50, 51)
    - amounts = range(-50, 100)
    - amounts = range(-50, 101)
    - amounts = range(-100, 3)
    - amounts = range(-100, 4)
    - amounts = range(-100, 5)
    - amounts = range(-100, 6)
    - amounts = range(-100, 7)
    - amounts = range(-100, 8)
    - amounts = range(-100, 9)
    - amounts = range(-100, 10)
    - amounts = range(-100, 11)
    - amounts = range(-100, 20)
    - amounts = range(-100, 21)
    - amounts = range(-100, 50)
    - amounts = range(-100, 51)
    - amounts = range(-100, 100)
    - amounts = range(-100, 101)
    slips:
    - t: amounts = range(0, 100)
      note: Bigger amounts, and still none below zero.
  format: steps
  prompt: The search says no mix of these presets makes [−1, 4].
  reference_answer: It takes 2 of [1, 2] and −3 of [1, 0]. Line 2 never goes below zero.
  difficulty: 4
- key: the-search-that-stopped-2
  concept: search-limits
  kind: check
  dimension: application
  code:
  - a, b, goal = [1, 1], [1, -1], [8, 6]
  - amounts = range(0, 6)
  - 'print(search(a, b, goal, amounts))  # False'
  solved:
  - Work out the amounts by hand first.
  - Does the code ever try those amounts?
  - '`range` stops one before its last number.'
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 2
    miss: The presets and the goal are given. Which line decides what gets tried?
    reply: It takes 7 of [1, 1] and 1 of [1, −1]. Line 2 stops at 5.
  - kind: fix
    ask: Fix it.
    text: amounts = range(0, {{8}})
    tiles:
    - t: '7'
      note: '`range` stops one before its last number, so 7 is never tried.'
    - t: '5'
      note: That tries even fewer amounts.
    reply: Now 7 gets tried.
    typed:
    - amounts = range(0, 8)
    - amounts = range(0, 9)
    - amounts = range(0, 10)
    - amounts = range(0, 11)
    - amounts = range(0, 12)
    - amounts = range(0, 15)
    - amounts = range(0, 20)
    - amounts = range(0, 21)
    - amounts = range(0, 50)
    - amounts = range(0, 51)
    - amounts = range(0, 100)
    - amounts = range(0, 101)
    - amounts = range(1, 8)
    - amounts = range(1, 9)
    - amounts = range(1, 10)
    - amounts = range(1, 11)
    - amounts = range(1, 12)
    - amounts = range(1, 15)
    - amounts = range(1, 20)
    - amounts = range(1, 21)
    - amounts = range(1, 50)
    - amounts = range(1, 51)
    - amounts = range(1, 100)
    - amounts = range(1, 101)
    - amounts = range(-1, 8)
    - amounts = range(-1, 9)
    - amounts = range(-1, 10)
    - amounts = range(-1, 11)
    - amounts = range(-1, 12)
    - amounts = range(-1, 15)
    - amounts = range(-1, 20)
    - amounts = range(-1, 21)
    - amounts = range(-1, 50)
    - amounts = range(-1, 51)
    - amounts = range(-1, 100)
    - amounts = range(-1, 101)
    - amounts = range(-5, 8)
    - amounts = range(-5, 9)
    - amounts = range(-5, 10)
    - amounts = range(-5, 11)
    - amounts = range(-5, 12)
    - amounts = range(-5, 15)
    - amounts = range(-5, 20)
    - amounts = range(-5, 21)
    - amounts = range(-5, 50)
    - amounts = range(-5, 51)
    - amounts = range(-5, 100)
    - amounts = range(-5, 101)
    - amounts = range(-6, 8)
    - amounts = range(-6, 9)
    - amounts = range(-6, 10)
    - amounts = range(-6, 11)
    - amounts = range(-6, 12)
    - amounts = range(-6, 15)
    - amounts = range(-6, 20)
    - amounts = range(-6, 21)
    - amounts = range(-6, 50)
    - amounts = range(-6, 51)
    - amounts = range(-6, 100)
    - amounts = range(-6, 101)
    - amounts = range(-7, 8)
    - amounts = range(-7, 9)
    - amounts = range(-7, 10)
    - amounts = range(-7, 11)
    - amounts = range(-7, 12)
    - amounts = range(-7, 15)
    - amounts = range(-7, 20)
    - amounts = range(-7, 21)
    - amounts = range(-7, 50)
    - amounts = range(-7, 51)
    - amounts = range(-7, 100)
    - amounts = range(-7, 101)
    - amounts = range(-8, 8)
    - amounts = range(-8, 9)
    - amounts = range(-8, 10)
    - amounts = range(-8, 11)
    - amounts = range(-8, 12)
    - amounts = range(-8, 15)
    - amounts = range(-8, 20)
    - amounts = range(-8, 21)
    - amounts = range(-8, 50)
    - amounts = range(-8, 51)
    - amounts = range(-8, 100)
    - amounts = range(-8, 101)
    - amounts = range(-9, 8)
    - amounts = range(-9, 9)
    - amounts = range(-9, 10)
    - amounts = range(-9, 11)
    - amounts = range(-9, 12)
    - amounts = range(-9, 15)
    - amounts = range(-9, 20)
    - amounts = range(-9, 21)
    - amounts = range(-9, 50)
    - amounts = range(-9, 51)
    - amounts = range(-9, 100)
    - amounts = range(-9, 101)
    - amounts = range(-10, 8)
    - amounts = range(-10, 9)
    - amounts = range(-10, 10)
    - amounts = range(-10, 11)
    - amounts = range(-10, 12)
    - amounts = range(-10, 15)
    - amounts = range(-10, 20)
    - amounts = range(-10, 21)
    - amounts = range(-10, 50)
    - amounts = range(-10, 51)
    - amounts = range(-10, 100)
    - amounts = range(-10, 101)
    - amounts = range(-50, 8)
    - amounts = range(-50, 9)
    - amounts = range(-50, 10)
    - amounts = range(-50, 11)
    - amounts = range(-50, 12)
    - amounts = range(-50, 15)
    - amounts = range(-50, 20)
    - amounts = range(-50, 21)
    - amounts = range(-50, 50)
    - amounts = range(-50, 51)
    - amounts = range(-50, 100)
    - amounts = range(-50, 101)
    - amounts = range(-100, 8)
    - amounts = range(-100, 9)
    - amounts = range(-100, 10)
    - amounts = range(-100, 11)
    - amounts = range(-100, 12)
    - amounts = range(-100, 15)
    - amounts = range(-100, 20)
    - amounts = range(-100, 21)
    - amounts = range(-100, 50)
    - amounts = range(-100, 51)
    - amounts = range(-100, 100)
    - amounts = range(-100, 101)
    - amounts = range(8)
    - amounts = range(10)
    - amounts = range(100)
    slips:
    - t: amounts = range(0, 7)
      note: '`range` stops one before its last number, so 7 is never tried.'
    - t: amounts = range(-6, 6)
      note: It needs a bigger amount, not a negative one.
  format: steps
  prompt: The search says no mix of these presets makes [8, 6].
  reference_answer: It takes 7 of [1, 1] and 1 of [1, −1]. Line 2 stops at 5.
  difficulty: 4
  case_of: the-search-that-stopped
- key: the-search-that-stopped-3
  concept: search-limits
  kind: check
  dimension: application
  code:
  - a, b, goal = [1, 2], [2, 4], [3, 1]
  - amounts = range(-9, 10)
  - 'print(search(a, b, goal, amounts))  # False'
  solved:
  - Work out the amounts by hand first.
  - Does the code ever try those amounts?
  - '`range` stops one before its last number.'
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 0
    miss: It’s all in order this time. Check each line against the goal.
    reply: Nothing’s wrong here. The search is right.
  - kind: choice
    ask: Why is there no mix?
    right:
    - The presets share a line
    wrong:
    - t: The amounts stop too early
      note: No amount would do it, however big.
    - t: Halves were never tried
      note: They stay on the same line too.
    reply: '[2, 4] is [1, 2] doubled, and [3, 1] is off that line.'
  format: steps
  prompt: The search says no mix of these presets makes [3, 1].
  reference_answer: Both presets lie on one line, and [3, 1] isn’t on it. This time the search is right.
  difficulty: 4
  case_of: the-search-that-stopped
- key: the-search-that-stopped-4
  concept: search-limits
  kind: check
  dimension: application
  code:
  - a, b, goal = [1, 0], [0, 1], [5, -5]
  - amounts = range(-5, 5)
  - 'print(search(a, b, goal, amounts))  # False'
  solved:
  - Work out the amounts by hand first.
  - Does the code ever try those amounts?
  - '`range` stops one before its last number.'
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 2
    miss: The presets and the goal are given. Which line decides what gets tried?
    reply: It takes 5 of [1, 0] and −5 of [0, 1]. Line 2 stops at 4.
  - kind: fix
    ask: Fix it.
    text: amounts = range(-5, {{6}})
    tiles:
    - t: '5'
      note: '`range` stops one before its last number, so 5 is never tried.'
    - t: '4'
      note: That tries even fewer amounts.
    reply: Now 5 is the last amount tried.
    typed:
    - amounts = range(-5, 6)
    - amounts = range(-5, 7)
    - amounts = range(-5, 8)
    - amounts = range(-5, 9)
    - amounts = range(-5, 10)
    - amounts = range(-5, 11)
    - amounts = range(-5, 20)
    - amounts = range(-5, 21)
    - amounts = range(-5, 50)
    - amounts = range(-5, 51)
    - amounts = range(-5, 100)
    - amounts = range(-5, 101)
    - amounts = range(-6, 6)
    - amounts = range(-6, 7)
    - amounts = range(-6, 8)
    - amounts = range(-6, 9)
    - amounts = range(-6, 10)
    - amounts = range(-6, 11)
    - amounts = range(-6, 20)
    - amounts = range(-6, 21)
    - amounts = range(-6, 50)
    - amounts = range(-6, 51)
    - amounts = range(-6, 100)
    - amounts = range(-6, 101)
    - amounts = range(-7, 6)
    - amounts = range(-7, 7)
    - amounts = range(-7, 8)
    - amounts = range(-7, 9)
    - amounts = range(-7, 10)
    - amounts = range(-7, 11)
    - amounts = range(-7, 20)
    - amounts = range(-7, 21)
    - amounts = range(-7, 50)
    - amounts = range(-7, 51)
    - amounts = range(-7, 100)
    - amounts = range(-7, 101)
    - amounts = range(-8, 6)
    - amounts = range(-8, 7)
    - amounts = range(-8, 8)
    - amounts = range(-8, 9)
    - amounts = range(-8, 10)
    - amounts = range(-8, 11)
    - amounts = range(-8, 20)
    - amounts = range(-8, 21)
    - amounts = range(-8, 50)
    - amounts = range(-8, 51)
    - amounts = range(-8, 100)
    - amounts = range(-8, 101)
    - amounts = range(-9, 6)
    - amounts = range(-9, 7)
    - amounts = range(-9, 8)
    - amounts = range(-9, 9)
    - amounts = range(-9, 10)
    - amounts = range(-9, 11)
    - amounts = range(-9, 20)
    - amounts = range(-9, 21)
    - amounts = range(-9, 50)
    - amounts = range(-9, 51)
    - amounts = range(-9, 100)
    - amounts = range(-9, 101)
    - amounts = range(-10, 6)
    - amounts = range(-10, 7)
    - amounts = range(-10, 8)
    - amounts = range(-10, 9)
    - amounts = range(-10, 10)
    - amounts = range(-10, 11)
    - amounts = range(-10, 20)
    - amounts = range(-10, 21)
    - amounts = range(-10, 50)
    - amounts = range(-10, 51)
    - amounts = range(-10, 100)
    - amounts = range(-10, 101)
    - amounts = range(-20, 6)
    - amounts = range(-20, 7)
    - amounts = range(-20, 8)
    - amounts = range(-20, 9)
    - amounts = range(-20, 10)
    - amounts = range(-20, 11)
    - amounts = range(-20, 20)
    - amounts = range(-20, 21)
    - amounts = range(-20, 50)
    - amounts = range(-20, 51)
    - amounts = range(-20, 100)
    - amounts = range(-20, 101)
    - amounts = range(-50, 6)
    - amounts = range(-50, 7)
    - amounts = range(-50, 8)
    - amounts = range(-50, 9)
    - amounts = range(-50, 10)
    - amounts = range(-50, 11)
    - amounts = range(-50, 20)
    - amounts = range(-50, 21)
    - amounts = range(-50, 50)
    - amounts = range(-50, 51)
    - amounts = range(-50, 100)
    - amounts = range(-50, 101)
    - amounts = range(-100, 6)
    - amounts = range(-100, 7)
    - amounts = range(-100, 8)
    - amounts = range(-100, 9)
    - amounts = range(-100, 10)
    - amounts = range(-100, 11)
    - amounts = range(-100, 20)
    - amounts = range(-100, 21)
    - amounts = range(-100, 50)
    - amounts = range(-100, 51)
    - amounts = range(-100, 100)
    - amounts = range(-100, 101)
    slips:
    - t: amounts = range(-6, 5)
      note: The −5 was fine already. It’s the 5 that is never tried.
  format: steps
  prompt: The search says no mix of these presets makes [5, −5].
  reference_answer: It takes 5 of [1, 0] and −5 of [0, 1]. Line 2 stops at 4.
  difficulty: 4
  case_of: the-search-that-stopped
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
    ask: Now the presets are [1, 2] and [2, 4], on one line. Which step gets stuck?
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
- key: what-both-tools-miss
  concept: what-a-measure-misses
  kind: check
  dimension: application
  solved:
  - What do the lists count, and in which units?
  - Angle and distance read the same lists, so they miss the same things.
  parts:
  - kind: choice
    ask: What could still be wrong with the other?
    right:
    - Its words
    wrong:
    - t: Its energy
      note: That’s in the list, and it matched.
    - t: Its joy
      note: That’s in the list, and it matched.
    reply: The lists hold energy and joy. Nobody wrote down the words.
  format: steps
  prompt: Two songs are both [3, 2]. Angle 0°, distance 0. One is perfect for a party of six-year-olds.
  reference_answer: The lists hold energy and joy. Nobody wrote down the words.
  difficulty: 3
- key: what-both-tools-miss-2
  concept: what-a-measure-misses
  kind: check
  dimension: application
  solved:
  - What do the lists count, and in which units?
  - Angle and distance read the same lists, so they miss the same things.
  parts:
  - kind: choice
    ask: Why so far?
    right:
    - The units differ
    wrong:
    - t: The moods differ
      note: Both have twice as much energy as joy.
    - t: A ruler can’t compare songs
      note: It can, once both use the same units.
    reply: Out of 10, theirs is [4, 2] as well.
  format: steps
  prompt: Our song is [4, 2], scored out of 10. A partner’s is [40, 20], scored out of 100. The ruler says 40 apart.
  reference_answer: Out of 10, theirs is [4, 2] as well.
  difficulty: 3
  case_of: what-both-tools-miss
- key: what-both-tools-miss-3
  concept: what-a-measure-misses
  kind: check
  dimension: application
  solved:
  - What do the lists count, and in which units?
  - Angle and distance read the same lists, so they miss the same things.
  parts:
  - kind: choice
    ask: What would have caught that?
    right:
    - A number for how steady the beat is
    wrong:
    - t: Distance instead of angle
      note: It reads the same two numbers.
    - t: More decimals
      note: They’d still be about energy and joy.
    reply: Both tools read only energy and joy. Anything else has to be in the list first.
  format: steps
  prompt: A runner needs a steady beat. The best match by angle keeps changing speed.
  reference_answer: Both tools read only energy and joy. Anything else has to be in the list first.
  difficulty: 3
  case_of: what-both-tools-miss
- key: what-both-tools-miss-4
  concept: what-a-measure-misses
  kind: check
  dimension: application
  solved:
  - What do the lists count, and in which units?
  - Angle and distance read the same lists, so they miss the same things.
  parts:
  - kind: choice
    ask: Who plays more?
    right:
    - 'Neither: it’s the same'
    wrong:
    - t: Dana
      note: The numbers are bigger because minutes are smaller.
    - t: Lee
      note: Turn Dana’s minutes into hours first.
    reply: 300 minutes is 5 hours, and 60 is 1.
  format: steps
  prompt: Dana plays [300, 60] **minutes** of loud and soft songs a week. Lee plays [5, 1] **hours**.
  reference_answer: 300 minutes is 5 hours, and 60 is 1.
  difficulty: 3
  case_of: what-both-tools-miss
- key: the-playlist-complaint
  concept: claim-and-evidence
  kind: check
  dimension: application
  code:
  - import   30 songs, 0 errors
  - kite     our list [1, 4], partner list [4, 1]
  - 'dana     taste [5, 0], top pick: Paper Kite'
  - server   answered in 40 ms
  solved:
  - Read the claim.
  - Which line would be there only if the claim is true?
  - The complaint itself is not evidence.
  parts:
  - kind: line
    ask: Which line backs it up?
    right: 2
    miss: Line 3 is the complaint. Lines 1 and 4 would look the same either way.
    reply: One song, two lists, places swapped.
    isLog: true
  - kind: choice
    ask: What would prove it wrong?
    right:
    - Swapped back, Dana still gets it
    wrong:
    - t: Dana plays it twice
      note: That says nothing about the order.
    - t: The next import is faster
      note: Speed says nothing about the order.
    reply: Then something else put it there.
  format: steps
  prompt: |-
    Dana loves high energy and got Paper Kite, a calm song.

    **Claim:** the partner’s list came in with joy first. Ours are [energy, joy].
  reference_answer: One song, two lists, places swapped.
  difficulty: 4
- key: the-playlist-complaint-2
  concept: claim-and-evidence
  kind: check
  dimension: application
  code:
  - job      same mood as [3, 6], any strength
  - ranking  1. Blaze 1.4 away, 2. Dusk [1, 2] 4.5 away
  - plays    900 last week
  - server   answered in 40 ms
  solved:
  - Read the claim.
  - Which line would be there only if the claim is true?
  - The complaint itself is not evidence.
  parts:
  - kind: line
    ask: Which line backs it up?
    right: 2
    miss: Line 1 is only the job. Which line shows how the app compares songs?
    reply: It ranks by how far away songs are. Dusk is [3, 6] made smaller, and it came second.
    isLog: true
  - kind: choice
    ask: What would prove it wrong?
    right:
    - Switched to angle, it still picks Blaze
    wrong:
    - t: Someone skips Dusk
      note: One skip doesn’t test the measure.
    - t: Blaze gets more plays
      note: Plays don’t say which tool was used.
    reply: Then the ruler wasn’t the cause.
  format: steps
  prompt: |-
    Lee asked for the same mood as [3, 6], at any strength. The app picked Blaze, [4, 5].

    **Claim:** the app measures distance, not angle.
  reference_answer: It ranks by how far away songs are. Dusk is [3, 6] made smaller, and it came second.
  difficulty: 4
  case_of: the-playlist-complaint
- key: the-playlist-complaint-3
  concept: claim-and-evidence
  kind: check
  dimension: application
  code:
  - 'scores   nia: none shown'
  - songs    5,000 in the library
  - nia      taste [0, 0], length 0
  - server   answered in 40 ms
  solved:
  - Read the claim.
  - Which line would be there only if the claim is true?
  - The complaint itself is not evidence.
  parts:
  - kind: line
    ask: Which line backs it up?
    right: 3
    miss: Line 1 is the complaint again. Which line says why?
    reply: Her length is 0, and nobody can divide by 0.
    isLog: true
  - kind: choice
    ask: What would prove it wrong?
    right:
    - Nia rates five songs, still blank
    wrong:
    - t: Nia changes her name
      note: Her list stays [0, 0].
    - t: More songs are added
      note: That doesn’t change her list.
    reply: Then the missing direction wasn’t the cause.
  format: steps
  prompt: |-
    Nia is new. Every song shows a blank where her match should be.

    **Claim:** Nia’s taste has no direction yet, so the app divides by 0.
  reference_answer: Her length is 0, and nobody can divide by 0.
  difficulty: 4
  case_of: the-playlist-complaint
- key: the-playlist-complaint-4
  concept: claim-and-evidence
  kind: check
  dimension: application
  code:
  - 'change   new column last night: tempo'
  - pick     yesterday Low Tide, today Night Bus
  - columns  energy 4 2 0 5, tempo 4 2 0 5
  - server   answered in 40 ms
  solved:
  - Read the claim.
  - Which line would be there only if the claim is true?
  - The complaint itself is not evidence.
  parts:
  - kind: line
    ask: Which line backs it up?
    right: 3
    miss: Line 1 says when it started, and line 2 is the complaint. Which line says why?
    reply: Tempo copies energy, song by song. It’s a spare.
    isLog: true
  - kind: choice
    ask: What would prove it wrong?
    right:
    - Without tempo, Night Bus still wins
    wrong:
    - t: Night Bus gets a new cover
      note: That isn’t in the columns.
    - t: The page loads faster
      note: Nice, but it isn’t evidence.
    reply: Then the copy wasn’t the cause.
  format: steps
  prompt: |-
    Tess got calm songs for weeks. Since last night it’s all car-chase music, and Tess changed nothing.

    **Claim:** energy counts twice since last night.
  reference_answer: Tempo copies energy, song by song. It’s a spare.
  difficulty: 4
  case_of: the-playlist-complaint
- key: song-adding-1
  concept: vector-arithmetic
  kind: end_check
  stage: recall
  dimension: recall
  text: '[{{−1}}, {{3}}]'
  decoys:
  - '5'
  - '1'
  - −6
  format: blanks
  prompt: Start at [2, 1] and add [−3, 2]. Where do you land?
  reference_answer: 2 − 3 = −1 and 1 + 2 = 3.
  difficulty: 1
- key: song-adding-2
  concept: vector-arithmetic
  kind: end_check
  stage: apply
  dimension: application
  answer: -5
  tolerance: 0
  format: numeric
  prompt: 'A song is [energy, joy]: [2, −3]. It’s doubled, and then [1, 1] is added. What is its **joy**?'
  reference_answer: −3 doubled is −6, and −6 + 1 = −5.
  difficulty: 2
- key: preset-reach-1
  concept: vector-span
  kind: end_check
  stage: recall
  dimension: recall
  groups:
    Every mood:
    - '[1, 0] and [2, 1]'
    - '[1, 1] and [1, −1]'
    One line only:
    - '[1, 3] and [2, 6]'
    - '[−1, 1] and [2, −2]'
  replies:
  - piece: '[−1, 1] and [2, −2]'
    note: The second is −2 of the first. Backward is still the same line.
  format: sort
  prompt: You may use any amount, even below zero. Which pairs of presets reach every mood?
  reference_answer: Two presets reach everything unless one is a stretch of the other.
  difficulty: 1
- key: preset-reach-2
  concept: vector-span
  kind: end_check
  stage: apply
  dimension: application
  answer: 3
  tolerance: 0
  format: numeric
  prompt: a × [1, 2] + b × [1, 0] = [5, 4]. What is **b**?
  reference_answer: Joy gives 2a = 4, so a = 2. Energy gives a + b = 5, so b = 3.
  difficulty: 2
- key: preset-basis-1
  concept: basis-and-dimension
  kind: end_check
  stage: recall
  dimension: recall
  text: A basis has no {{spare}}, and every spot is {{in reach}}.
  decoys:
  - zero
  - in order
  format: blanks
  prompt: Finish the sentence.
  reference_answer: 'No spare and full reach: that gives every spot exactly one recipe.'
  difficulty: 1
- key: preset-basis-2
  concept: basis-and-dimension
  kind: end_check
  stage: apply
  dimension: application
  answer: 2
  tolerance: 0
  format: numeric
  prompt: The basis is [2, 0] and [1, 1]. How much of **[2, 0]** is in the recipe for [7, 3]?
  reference_answer: Joy needs 3 of [1, 1]. That leaves 4 energy, which is 2 of [2, 0].
  difficulty: 2
- key: song-direction-1
  concept: cosine-similarity
  kind: end_check
  stage: recall
  dimension: recall
  groups:
    Same direction:
    - '1'
    Right angle:
    - '0'
    Opposite:
    - −1
  format: sort
  prompt: What does each similarity say?
  reference_answer: Only direction is left once both lengths are divided out.
  difficulty: 1
- key: song-direction-2
  concept: cosine-similarity
  kind: end_check
  stage: apply
  dimension: application
  answer: 0.6
  tolerance: 0.001
  format: numeric
  prompt: '[0, 3] and [4, 3] have the dot product 9. Their lengths are 3 and 5. What is the similarity?'
  reference_answer: 9 / (3 × 5) = 9 / 15 = 0.6.
  difficulty: 2
- key: song-tool-1
  concept: distance-or-angle
  kind: end_check
  stage: recall
  dimension: recall
  groups:
    Angle:
    - Same mood, loud or soft
    Distance:
    - Same mood and same strength
  replies:
  - piece: Same mood, loud or soft
    note: Strength doesn’t matter here, so only the mix counts.
  format: sort
  prompt: Pick a tool for each job.
  reference_answer: Angle compares the mix. Distance compares the mix and the amount.
  difficulty: 1
- key: song-tool-2
  concept: distance-or-angle
  kind: end_check
  stage: apply
  dimension: application
  answer: 5
  tolerance: 0.001
  format: numeric
  prompt: What is the distance between [6, 1] and [3, −3]?
  reference_answer: 'The gaps are 3 and 4: √(9 + 16) = 5.'
  difficulty: 2
---
## New songs, no labels {#songs}
<!-- locator: Idea 1 -->
<!-- concept: vector-arithmetic -->
<!-- short -->

Every song is a list: [energy, joy]. Sad songs go below zero on joy.

Eleven questions from the whole unit, mixed up. Miss one and it comes back as a new version. Try as often as you like.

<!-- task: the-remix -->

<!-- task: what-the-score-says -->

<!-- task: two-presets -->

<!-- task: the-borrowed-list -->

<!-- task: score-the-song -->

<!-- task: clear-out -->

<!-- task: pick-the-next-track -->

<!-- task: the-search-that-stopped -->

<!-- task: order-then-break -->

<!-- task: what-both-tools-miss -->

<!-- task: the-playlist-complaint -->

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
- **What’s missing?** A score speaks about what’s in the lists, in the units they use. Language, age and words count only if someone wrote them down.
- **Not found isn’t impossible.** A search speaks for the amounts it tried. Work them out by hand before you believe a “no”.
- **Claim, evidence, fix, test.** Point to the line that would be there only if you’re right, then say what would prove you wrong.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Interactive Linear Algebra](https://textbooks.math.gatech.edu/ila/) by Dan Margalit and Joseph Rabinoff, an open textbook. Its next chapters move every arrow at once.
