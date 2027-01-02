---
slug: do-they-like-the-same-things
title: Do they like the same things?
objectives:
- Score two lists with the dot product, and say what the number means
- Divide out length, so that only direction counts
- Tell when a score can’t be right
concepts:
- dot-product
- cosine-similarity
exercises:
- key: back-to-stretching
  concept: vector-arithmetic
  kind: check
  dimension: application
  plane:
    x: [-3, 7]
    y: [-1, 7]
    names:
    - action
    - romance
    arrows:
    - at: [0, 3]
      t: Theo
      tone: active
  solved:
  - Do the adding first, place by place.
  - Then stretch every place by the same number.
  - 'Check: did both places change?'
  parts:
  - kind: choice
    ask: The new taste?
    right:
    - '[2, 1.5]'
    wrong:
    - t: '[2, 3]'
      note: Only action got halved.
    - t: '[4, 1.5]'
      note: This halves first and adds after.
    reply: Adding gives [4, 3]. Half of both places is [2, 1.5].
  format: steps
  prompt: Theo’s taste is [0, 3]. Two action films each add [2, 0]. Then the app halves everything.
  reference_answer: Adding gives [4, 3]. Half of both places is [2, 1.5].
  difficulty: 2
- key: back-to-reading
  concept: vector-arithmetic
  kind: check
  dimension: application
  plane:
    x: [-4, 4]
    y: [-4, 4]
    names:
    - action
    - romance
    arrows:
    - at: [4, -1]
      t: A
    - at: [-1, 4]
      t: B
    - at: [-4, -1]
      t: C
    - at: [1, 3]
      t: D
  solved:
  - 'Read the first number: right if positive, left if negative.'
  - 'Read the second: up if positive, down if negative.'
  - Put your finger on the tip. Does it match?
  parts:
  - kind: choice
    ask: Which arrow is [−1, 4]?
    right:
    - B
    wrong:
    - t: A
      note: A is [4, −1]. Across comes first.
    - t: C
      note: 'Count the steps again: across first, then up.'
    - t: D
      note: 'Count the steps again: across first, then up.'
    reply: '[−1, 4] is arrow B.'
    inOrder:
    - A
    - B
    - C
    - D
  - kind: choice
    ask: Which arrow is [−4, −1]?
    right:
    - C
    wrong:
    - t: A
      note: A goes right. −4 goes left.
    - t: B
      note: 'Count the steps again: across first, then up.'
    - t: D
      note: 'Count the steps again: across first, then up.'
    reply: '[−4, −1] is arrow C.'
    inOrder:
    - A
    - B
    - C
    - D
  format: steps
  prompt: Match each list to its arrow. Two arrows are left over.
  reference_answer: Across first, then up. A minus sign flips one direction.
  difficulty: 2
- key: back-to-spares
  concept: linear-independence
  kind: check
  dimension: application
  plane:
    x: [-1, 5]
    y: [-1, 4]
    arrows:
    - at: [1, 2]
      t: '[1, 2]'
    - at: [3, 1]
      t: '[3, 1]'
    - at: [4, 3]
      t: '[4, 3]'
  solved:
  - For two arrows, run the same-line test.
  - For three, try to mix one from the others.
  - If you can, there’s a spare.
  parts:
  - kind: choice
    ask: Are they independent, so that none is a mix of the others?
    right:
    - 'No: [4, 3] is the first two added'
    wrong:
    - t: 'Yes: they all point differently'
      note: Three arrows on a flat map always hide a spare.
    - t: 'No: one of them is longer'
      note: Length never makes an arrow spare.
    reply: It’s a mix of the others, so it’s a spare.
  format: steps
  prompt: '[1, 2], [3, 1] and [4, 3]. No two share a line.'
  reference_answer: It’s a mix of the others, so it’s a spare.
  difficulty: 2
- key: back-to-stretching-2
  concept: vector-arithmetic
  kind: check
  dimension: application
  plane:
    x: [-3, 7]
    y: [-1, 7]
    names:
    - action
    - romance
    arrows:
    - at: [3, 0]
      t: Ivo
      tone: active
  solved:
  - Do the adding first, place by place.
  - Then stretch every place by the same number.
  - 'Check: did both places change?'
  parts:
  - kind: choice
    ask: The new taste?
    right:
    - '[6, 8]'
    wrong:
    - t: '[3, 8]'
      note: Only romance got doubled.
    - t: '[6, 4]'
      note: This doubles first and adds after.
    reply: Adding gives [3, 4]. Doubling both places gives [6, 8].
  format: steps
  prompt: Ivo’s taste is [3, 0]. Two romances each add [0, 2]. Then the app doubles everything.
  reference_answer: Adding gives [3, 4]. Doubling both places gives [6, 8].
  difficulty: 2
  case_of: back-to-stretching
- key: back-to-reading-2
  concept: vector-arithmetic
  kind: check
  dimension: application
  plane:
    x: [-4, 4]
    y: [-4, 4]
    names:
    - action
    - romance
    arrows:
    - at: [2, -3]
      t: A
    - at: [-3, 2]
      t: B
    - at: [-2, -3]
      t: C
    - at: [3, 2]
      t: D
  solved:
  - 'Read the first number: right if positive, left if negative.'
  - 'Read the second: up if positive, down if negative.'
  - Put your finger on the tip. Does it match?
  parts:
  - kind: choice
    ask: Which arrow is [−3, 2]?
    right:
    - B
    wrong:
    - t: A
      note: A is [2, −3]. Across comes first.
    - t: C
      note: 'Count the steps again: across first, then up.'
    - t: D
      note: 'Count the steps again: across first, then up.'
    reply: '[−3, 2] is arrow B.'
    inOrder:
    - A
    - B
    - C
    - D
  - kind: choice
    ask: Which arrow is [−2, −3]?
    right:
    - C
    wrong:
    - t: A
      note: A goes right. −2 goes left.
    - t: B
      note: 'Count the steps again: across first, then up.'
    - t: D
      note: 'Count the steps again: across first, then up.'
    reply: '[−2, −3] is arrow C.'
    inOrder:
    - A
    - B
    - C
    - D
  format: steps
  prompt: Match each list to its arrow. Two arrows are left over.
  reference_answer: Across first, then up. A minus sign flips one direction.
  difficulty: 2
  case_of: back-to-reading
- key: back-to-spares-2
  concept: linear-independence
  kind: check
  dimension: application
  plane:
    x: [-4, 4]
    y: [-7, 3]
    arrows:
    - at: [1, 2]
      t: '[1, 2]'
    - at: [-3, -6]
      t: '[−3, −6]'
  solved:
  - For two arrows, run the same-line test.
  - For three, try to mix one from the others.
  - If you can, there’s a spare.
  parts:
  - kind: choice
    ask: Are they independent, so that none is a mix of the others?
    right:
    - 'No: the second is −3 of the first'
    wrong:
    - t: 'Yes: they point opposite ways'
      note: Opposite ways, one line.
    - t: 'Yes: two arrows for two numbers'
      note: The count is right and the directions repeat.
    reply: Backward along the same line is still the same line.
  format: steps
  prompt: '[1, 2] and [−3, −6].'
  reference_answer: Backward along the same line is still the same line.
  difficulty: 2
  case_of: back-to-spares
- key: theo-gets-a-zero
  concept: dot-product
  kind: check
  dimension: application
  plane:
    x: [-1, 5]
    y: [-1, 4]
    names:
    - action
    - romance
    arrows:
    - at: [0, 3]
      t: Theo
    - at: [4, 0]
      t: film
  confidence: true
  solved:
  - Multiply each pair of places first, and look at both results.
  - Then add them.
  - Zero can mean “nothing there” or “it cancels out”.
  parts:
  - kind: choice
    ask: What does that tell you?
    right:
    - The film has nothing he cares about
    wrong:
    - t: He’d hate it
      note: Hating it would be below zero.
    - t: The app has no data on him
      note: It has [0, 3]. That’s data.
    reply: He’s about romance, the film is all action. Nothing overlaps.
  format: steps
  prompt: Theo’s taste is [0, 3]. The film is [4, 0]. The score is 0.
  reference_answer: He’s about romance, the film is all action. Nothing overlaps.
  difficulty: 2
- key: theo-gets-a-zero-2
  concept: dot-product
  kind: check
  dimension: application
  plane:
    x: [-1, 4]
    y: [-2, 3]
    names:
    - action
    - romance
    arrows:
    - at: [2, -1]
      t: Kai
    - at: [1, 2]
      t: film
  confidence: true
  solved:
  - Multiply each pair of places first, and look at both results.
  - Then add them.
  - Zero can mean “nothing there” or “it cancels out”.
  parts:
  - kind: choice
    ask: What does that tell you?
    right:
    - A like and a dislike cancel out
    wrong:
    - t: Nothing in it matters to Kai
      note: Both places matter. They just add to zero.
    - t: The app has no data on Kai
      note: It has [2, −1]. That’s data.
    reply: Action gives 2 and romance gives −2. Kai will feel both.
  format: steps
  prompt: Kai’s taste is [2, −1]. The film is [1, 2]. The score is 0.
  reference_answer: Action gives 2 and romance gives −2. Kai will feel both.
  difficulty: 2
  case_of: theo-gets-a-zero
- key: theo-gets-a-zero-3
  concept: dot-product
  kind: check
  dimension: application
  plane:
    x: [-1, 4]
    y: [-3, 5]
    names:
    - action
    - romance
    arrows:
    - at: [3, -2]
      t: Rosa
    - at: [0, 4]
      t: film
  confidence: true
  solved:
  - Multiply each pair of places first, and look at both results.
  - Then add them.
  - Zero can mean “nothing there” or “it cancels out”.
  parts:
  - kind: choice
    ask: What does that tell you?
    right:
    - It’s full of what she avoids
    wrong:
    - t: 'It’s an error: no score is negative'
      note: Below zero means they pull apart.
    - t: It’s only 8 away from a match
      note: A match would be a big positive number.
    reply: She dislikes romance, and the film is all romance.
  format: steps
  prompt: Rosa’s taste is [3, −2]. The film is [0, 4]. The score is −8.
  reference_answer: She dislikes romance, and the film is all romance.
  difficulty: 2
  case_of: theo-gets-a-zero
- key: theo-gets-a-zero-4
  concept: dot-product
  kind: check
  dimension: application
  plane:
    x: [-1, 5]
    y: [-1, 5]
    names:
    - action
    - romance
    arrows:
    - at: [4, 4]
      t: Jun
    - at: [1, 1]
      t: film
  confidence: true
  solved:
  - Multiply each pair of places first, and look at both results.
  - Then add them.
  - Zero can mean “nothing there” or “it cancels out”.
  parts:
  - kind: choice
    ask: What does that tell you?
    right:
    - It’s his mix, in a smaller dose
    wrong:
    - t: The two lists are identical
      note: '[4, 4] and [1, 1] aren’t the same list.'
    - t: Half of it cancels out
      note: Both products are 4. Nothing cancels.
    reply: Same direction, shorter arrow. Both places add to the score.
  format: steps
  prompt: Jun’s taste is [4, 4]. The film is [1, 1]. Both places add 4, so the score is 8.
  reference_answer: Same direction, shorter arrow. Both places add to the score.
  difficulty: 2
  case_of: theo-gets-a-zero
- key: one-number
  concept: dot-product
  kind: check
  dimension: application
  solved:
  - Multiply each pair of places first, and look at both results.
  - Then add them.
  - Zero can mean “nothing there” or “it cancels out”.
  parts:
  - kind: number
    ask: What does action give?
    right: 10
    reply: 5 × 2 = 10.
    slips:
    - t: 7
      note: That’s 5 + 2. Matching places get multiplied.
  - kind: number
    ask: What does romance give?
    right: -3
    reply: 1 × −3 = −3.
    slips:
    - t: 3
      note: 'Watch the sign: 1 × −3.'
  - kind: number
    ask: And the score?
    right: 7
    reply: 10 − 3 = 7. She’d still enjoy it.
    slips:
    - t: 13
      note: The second product is −3, so take 3 away.
    - t: -30
      note: Add the two products. Don’t multiply them.
  format: steps
  prompt: 'Maya is [5, 1]. Here’s a film: [2, −3].'
  reference_answer: 5 × 2 + 1 × −3 = 10 − 3 = 7.
  difficulty: 2
- key: one-number-2
  concept: dot-product
  kind: check
  dimension: application
  solved:
  - Multiply each pair of places first, and look at both results.
  - Then add them.
  - Zero can mean “nothing there” or “it cancels out”.
  parts:
  - kind: number
    ask: What does action give?
    right: 3
    reply: 1 × 3 = 3.
    slips:
    - t: 4
      note: That’s 1 + 3. Matching places get multiplied.
  - kind: number
    ask: What does romance give?
    right: 8
    reply: 4 × 2 = 8.
    slips:
    - t: 6
      note: That’s 4 + 2. Matching places get multiplied.
  - kind: number
    ask: And the score?
    right: 11
    reply: 3 + 8 = 11.
    slips:
    - t: 24
      note: Add the two products. Don’t multiply them.
  format: steps
  prompt: 'Leo is [1, 4]. Here’s a film: [3, 2].'
  reference_answer: 1 × 3 + 4 × 2 = 3 + 8 = 11.
  difficulty: 2
  case_of: one-number
- key: one-number-3
  concept: dot-product
  kind: check
  dimension: application
  solved:
  - Multiply each pair of places first, and look at both results.
  - Then add them.
  - Zero can mean “nothing there” or “it cancels out”.
  parts:
  - kind: number
    ask: What does action give?
    right: -6
    reply: −1 × 6 = −6.
    slips:
    - t: 6
      note: 'Watch the sign: −1 × 6.'
  - kind: number
    ask: What does romance give?
    right: 6
    reply: 3 × 2 = 6.
    slips:
    - t: 5
      note: That’s 3 + 2. Matching places get multiplied.
  - kind: number
    ask: And the score?
    right: 0
    reply: −6 + 6 = 0. A dislike and a like cancel out.
    slips:
    - t: 12
      note: The first product is −6.
  format: steps
  prompt: 'Omar is [−1, 3]. Here’s a film: [6, 2].'
  reference_answer: −1 × 6 + 3 × 2 = −6 + 6 = 0.
  difficulty: 2
  case_of: one-number
- key: from-two-lists
  concept: cosine-similarity
  kind: check
  dimension: application
  solved:
  - Multiply matching places and add.
  - 'Find each length: square, add, take the root.'
  - Divide the first number by both lengths.
  parts:
  - kind: order
    ask: Put the steps in order. The dot product comes first.
    right:
    - 'Multiply places: 12 and 12'
    - 'Add: 24'
    - 'Lengths: 5 and 5'
    - 'Divide: 24 / 25'
    - '0.96'
    reply: 'Nearly 1: the two arrows are close to the same direction.'
    slips:
    - t: 'Divide: 24 / 25'
      before: 'Lengths: 5 and 5'
      note: You need both lengths before you can divide by them.
  format: steps
  prompt: How similar are [3, 4] and [4, 3]?
  reference_answer: 24 / 25 = 0.96. The two arrows are close to the same direction.
  difficulty: 2
- key: from-two-lists-2
  concept: cosine-similarity
  kind: check
  dimension: application
  solved:
  - Multiply matching places and add.
  - 'Find each length: square, add, take the root.'
  - Divide the first number by both lengths.
  parts:
  - kind: order
    ask: One piece is wrong. Leave it out and order the rest, dot product first.
    right:
    - 'Multiply places: 60 and 60'
    - 'Add: 120'
    - 'Lengths: 13 and 13'
    - 'Divide: 120 / 169'
    reply: About 0.71. Dividing by both lengths means dividing by 13 × 13.
    wrong:
    - t: 'Divide: 120 / 26'
      note: 26 is the lengths added. Divide by each of them, which is 13 × 13.
    slips:
    - t: 'Divide: 120 / 169'
      before: 'Lengths: 13 and 13'
      note: You need both lengths before you can divide by them.
  format: steps
  prompt: How similar are [5, 12] and [12, 5]?
  reference_answer: 120 / 169 is about 0.71.
  difficulty: 2
  case_of: from-two-lists
- key: from-two-lists-3
  concept: cosine-similarity
  kind: check
  dimension: application
  solved:
  - Multiply matching places and add.
  - 'Find each length: square, add, take the root.'
  - Divide the first number by both lengths.
  parts:
  - kind: number
    ask: What is the dot product?
    right: 20
    reply: 3 × 0 + 4 × 5 = 20.
    slips:
    - t: 12
      note: That adds everything up. Multiply matching places first.
  - kind: number
    ask: Both are 5 long. What is the similarity?
    right: 0.8
    reply: 20 / 25 = 0.8.
    tolerance: 0.005
    slips:
    - t: 4
      note: 'That divides by one length. Divide by both: 20 / 25.'
    - t: 2
      note: That divides by 5 + 5. Divide by 5 × 5.
  format: steps
  prompt: How similar are [3, 4] and [0, 5]?
  reference_answer: 20 / (5 × 5) = 0.8.
  difficulty: 2
  case_of: from-two-lists
- key: from-two-lists-4
  concept: cosine-similarity
  kind: check
  dimension: application
  solved:
  - Multiply matching places and add.
  - 'Find each length: square, add, take the root.'
  - Divide the first number by both lengths.
  parts:
  - kind: number
    ask: What is the dot product?
    right: 0
    reply: 24 − 24 = 0.
    slips:
    - t: 48
      note: The second product is 8 × −3, so it’s −24.
  - kind: number
    ask: They are 10 and 5 long. What is the similarity?
    right: 0
    reply: 0 / 50 = 0. They’re at right angles.
    slips:
    - t: 0.96
      note: The second product is 8 × −3, so it’s −24.
  format: steps
  prompt: How similar are [6, 8] and [4, −3]?
  reference_answer: The dot product is 24 − 24 = 0, and 0 divided by anything is 0.
  difficulty: 2
  case_of: from-two-lists
- key: the-new-customer
  concept: cosine-similarity
  kind: check
  dimension: application
  solved:
  - Try the emptiest input you can think of.
  - Then the tiniest one.
  - Then turn an arrow around.
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Not always
    wrong:
    - t: Yes, always
      note: Look for one case that breaks it.
    reply: Someone has to have a direction first.
    inOrder:
    - Yes, always
    - Not always
  - kind: choice
    ask: Which taste breaks it?
    right:
    - '[0, 0]'
    wrong:
    - t: '[−3, 0]'
      note: Its length is 3. Dislikes work fine.
    - t: '[100, 1]'
      note: Long arrows are exactly what dividing fixes.
    reply: Its length is 0, and you can’t divide by 0. A new customer has no direction yet.
  format: steps
  prompt: '**Claim:** every pair of lists gets a similarity.'
  reference_answer: Similarity divides by both lengths, and nobody can divide by 0.
  difficulty: 2
- key: the-new-customer-2
  concept: cosine-similarity
  kind: check
  dimension: application
  solved:
  - Try the emptiest input you can think of.
  - Then the tiniest one.
  - Then turn an arrow around.
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Not always
    wrong:
    - t: Yes, always
      note: Look for one case that breaks it.
    reply: The score can’t tell you how much it’s based on.
    inOrder:
    - Yes, always
    - Not always
  - kind: choice
    ask: The film is all action, [5, 0]. Whose 1 would you trust least?
    right:
    - '[1, 0], from one click'
    wrong:
    - t: '[40, 0], from 40 films'
      note: Forty films all say the same thing.
    - t: '[25, 0], from 30 films'
      note: Thirty films is a lot more than one.
    reply: One click points somewhere, but it’s thin evidence of a taste.
  format: steps
  prompt: '**Claim:** a similarity of 1 means a sure thing.'
  reference_answer: Dividing out length also throws away how much evidence there was.
  difficulty: 2
  case_of: the-new-customer
- key: the-new-customer-3
  concept: cosine-similarity
  kind: check
  dimension: application
  solved:
  - Try the emptiest input you can think of.
  - Then the tiniest one.
  - Then turn an arrow around.
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Yes, always
    wrong:
    - t: Not always
      note: Try to break it. You can’t.
    reply: So a similarity above 1 means something broke.
    inOrder:
    - Yes, always
    - Not always
  - kind: choice
    ask: What makes it true?
    right:
    - Both lengths are divided out
    wrong:
    - t: Tastes are never above 1
      note: Maya’s is [5, 1].
    - t: The app rounds it down
      note: It lands there without rounding.
    reply: The most two arrows can score is length times length, and that divides to 1.
  format: steps
  prompt: '**Claim:** when there’s a similarity, it’s never above 1.'
  reference_answer: Two arrows score most when they point the same way, and that score is exactly length times length.
  difficulty: 2
  case_of: the-new-customer
- key: the-new-customer-4
  concept: cosine-similarity
  kind: check
  dimension: application
  solved:
  - Try the emptiest input you can think of.
  - Then the tiniest one.
  - Then turn an arrow around.
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Not always
    wrong:
    - t: Yes, always
      note: Look for one case that breaks it.
    reply: Turning around isn’t just a stretch.
    inOrder:
    - Yes, always
    - Not always
  - kind: choice
    ask: Which number breaks it?
    right:
    - −1
    wrong:
    - t: '10'
      note: Ten times as long, same direction, same similarity.
    - t: '0.1'
      note: A tenth as long, same direction, same similarity.
    reply: It turns the arrow around, so 0.8 becomes −0.8.
  format: steps
  prompt: '**Claim:** multiplying a taste by a number leaves its similarity to a film alone.'
  reference_answer: A positive stretch changes only length. A negative one flips the direction.
  difficulty: 2
  case_of: the-new-customer
- key: never-added
  concept: dot-product
  kind: check
  dimension: application
  code:
  - maya, night_chase = np.array([5, 1]), np.array([5, 1])
  - score = maya * night_chase
  - 'print(score)         # [25  1]'
  solved:
  - What’s the biggest and smallest this number can be?
  - Work one line out by hand.
  - Where does your number stop matching the code?
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 2
    miss: Line 1 holds the two lists and line 3 only prints. What did line 2 leave undone?
    reply: Line 2 multiplies and stops there.
  - kind: fix
    ask: Fix it.
    text: score = maya {{@}} night_chase
    tiles:
    - t: +
      note: Adding tastes gives another arrow, not a score.
    - t: '-'
      note: Subtracting gives another arrow, not a score.
    reply: '`@` multiplies matching places and adds them up.'
    typed:
    - score = np.dot(maya, night_chase)
    - score = np.dot(night_chase, maya)
    - score = sum(maya * night_chase)
    - score = (maya * night_chase).sum()
    - score = night_chase @ maya
    - score = maya.dot(night_chase)
    slips:
    - t: score = max(maya * night_chase)
      note: That throws romance away.
  - kind: choice
    ask: What does [25, 1] show?
    right:
    - Matching places were never added
    wrong:
    - t: A length was multiplied, not divided
      note: No length is multiplied here.
    - t: Long arrows win the raw score
      note: Two numbers came out. That’s a bigger clue than how long the arrows are.
    - t: The lists use different orders
      note: Both lists put action first here.
    - t: The angle should be in degrees
      note: Nothing here is measured in degrees.
    reply: '`*` stops after multiplying. The dot product still has to add 25 and 1.'
  format: steps
  prompt: Night Chase is [5, 1], just like Maya. A score should be one number, and this prints two.
  reference_answer: '`*` gives one product for each place. `@` also adds them: 26.'
  difficulty: 2
- key: never-added-2
  concept: dot-product
  kind: check
  dimension: application
  code:
  - 'june = np.array([3, 1])  # partner sends [romance, action]'
  - 'print(maya @ june)       # 16'
  - 'print(maya @ [1, 3])     # 8, from our own list'
  solved:
  - What’s the biggest and smallest this number can be?
  - Work one line out by hand.
  - Where does your number stop matching the code?
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 1
    miss: Both scores are computed correctly. Which line fed one of them something odd?
    reply: Line 1 keeps the partner’s order.
  - kind: fix
    ask: Fix it.
    text: june = np.array([{{1}}, 3])
    tiles:
    - t: '3'
      note: That’s [3, 3]. June has 1 action.
    - t: '-3'
      note: Now it looks like a film that avoids action.
    reply: Now action stands first, as in our own list.
    typed:
    - june = np.array([3, 1])[::-1]
    slips:
    - t: june = np.array([2, 2])
      note: That gives 12. Splitting the difference isn’t a reason.
    - t: june = np.array([-3, 1])
      note: Now it looks like a film without action. It has some.
  - kind: choice
    ask: What does 16 prove?
    right:
    - The lists use different orders
    wrong:
    - t: A length was multiplied, not divided
      note: No length is multiplied here.
    - t: Long arrows win the raw score
      note: Length isn’t what broke this one.
    - t: Matching places were never added
      note: '`@` already adds them for you.'
    - t: The angle should be in degrees
      note: Nothing here is measured in degrees.
    reply: The partner puts romance first, so a love story got counted as action.
  format: steps
  prompt: Lines 2 and 3 score the same love story for Maya, who is [5, 1]. Only one can be right.
  reference_answer: The score is right for the list it was given. The list was in the wrong order.
  difficulty: 2
  case_of: never-added
- key: that-cant-be-right
  concept: cosine-similarity
  kind: check
  dimension: application
  code:
  - maya, film = np.array([5, 1]), np.array([5, 1])
  - sim = maya @ film / length(maya) * length(film)
  - 'print(sim)           # 26.0'
  solved:
  - What’s the biggest and smallest this number can be?
  - Work one line out by hand.
  - Where does your number stop matching the code?
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 2
    miss: Both lists are right. Which line turned a perfect match into 26?
    reply: Line 2 divides once, then multiplies back.
  - kind: fix
    ask: Fix it.
    text: sim = maya @ film / (length(maya) {{*}} length(film))
    tiles:
    - t: +
      note: That adds the lengths. Divide by each of them.
    - t: '-'
      note: Two equal lengths leave 0, and you can’t divide by 0.
    reply: The brackets make Python divide by both lengths together.
    typed:
    - sim = maya @ film / (length(maya) * length(film))
    - sim = maya @ film / length(maya) / length(film)
    - sim = (maya @ film) / (length(maya) * length(film))
    - sim = maya @ film / (length(film) * length(maya))
    - sim = film @ maya / (length(maya) * length(film))
    - sim = np.dot(maya, film) / (length(maya) * length(film))
    slips:
    - t: sim = maya @ film * length(maya) * length(film)
      note: That gives 676. We need smaller, not bigger.
    - t: sim = min(maya @ film, 1)
      note: Now every decent film scores 1.
  - kind: choice
    ask: What does 26 prove?
    right:
    - A length was multiplied, not divided
    wrong:
    - t: Long arrows win the raw score
      note: This code tries to remove length. Look at how it does it.
    - t: Matching places were never added
      note: '`@` already adds them for you.'
    - t: The lists use different orders
      note: Both lists put action first here.
    - t: The angle should be in degrees
      note: Nothing here is measured in degrees.
    reply: 'Python works left to right: divide by one length, then multiply by the other.'
  format: steps
  prompt: Night Chase matches Maya exactly, so its similarity should be 1.
  reference_answer: A similarity above 1 is impossible, so 26 points at the division.
  difficulty: 2
- key: that-cant-be-right-2
  concept: cosine-similarity
  kind: check
  dimension: application
  code:
  - 'def score(film):'
  - '    return maya @ film'
  - 'print(score(night_chase))  # 26'
  - 'print(score(mega_mix))     # 120, ranked first'
  solved:
  - What’s the biggest and smallest this number can be?
  - Work one line out by hand.
  - Where does your number stop matching the code?
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 2
    miss: The films are fine. Which line decides what counts as a better score?
    reply: Line 2 lets length count.
  - kind: fix
    ask: Fix it.
    text: return maya @ film / (length(maya) * {{length(film)}})
    tiles:
    - t: length(maya)
      note: That divides every film by the same number, so the order stays.
    - t: '100'
      note: That divides every film by the same number, so the order stays.
    reply: Now only direction counts, and Night Chase wins.
    typed:
    - return maya @ film / (length(maya) * length(film))
    - return maya @ film / length(maya) / length(film)
    - return (maya @ film) / (length(maya) * length(film))
    - return maya @ film / (length(film) * length(maya))
    - return film @ maya / (length(maya) * length(film))
    - return np.dot(maya, film) / (length(maya) * length(film))
    - return maya @ film / length(film)
    slips:
    - t: return min(maya @ film, 100)
      note: Mega Mix still wins, 100 to 26.
    - t: return maya @ film / length(maya)
      note: That divides every film by the same number, so the order stays.
  - kind: choice
    ask: What does 120 prove?
    right:
    - Long arrows win the raw score
    wrong:
    - t: A length was multiplied, not divided
      note: No length is multiplied here.
    - t: Matching places were never added
      note: '`@` already adds them for you.'
    - t: The lists use different orders
      note: Both lists put action first here.
    - t: The angle should be in degrees
      note: Nothing here is measured in degrees.
    reply: It proves Mega Mix is big. It doesn’t prove it’s a match.
  format: steps
  prompt: Night Chase is Maya’s exact taste. The app keeps recommending Mega Mix.
  reference_answer: Divide by the film’s length, and a big film no longer wins by size.
  difficulty: 2
  case_of: that-cant-be-right
- key: below-zero
  concept: dot-product
  kind: check
  dimension: application
  code:
  - rosa, film = np.array([3, -2]), np.array([1, 4])
  - score = rosa @ film
  - 'print(score)         # -5'
  solved:
  - What’s the biggest and smallest this number can be?
  - Work one line out by hand.
  - Where does your number stop matching the code?
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 0
    miss: It’s all in order this time. Check each line against the goal.
    reply: Nothing’s wrong here.
  - kind: choice
    ask: How do you know it’s fine?
    right:
    - Romance costs 8, action gives 3
    wrong:
    - t: Below zero always means a bug
      note: Below zero means the arrows pull apart.
    - t: The code ran without an error
      note: So did every broken one.
    reply: 3 − 8 = −5. She avoids romance, and the film is full of it.
  format: steps
  prompt: Rosa’s taste is [3, −2], and this film scores below zero for her.
  reference_answer: 3 × 1 + −2 × 4 = 3 − 8 = −5, just as printed.
  difficulty: 2
- key: below-zero-2
  concept: dot-product
  kind: check
  dimension: application
  code:
  - rosa, film = np.array([3, -2]), np.array([0, 4])
  - 'score = abs(rosa @ film)  # abs drops the minus'
  - 'print(score)         # 8'
  solved:
  - What’s the biggest and smallest this number can be?
  - Work one line out by hand.
  - Where does your number stop matching the code?
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 2
    miss: 'Both lists are right. Work the score out by hand: 3 × 0 + −2 × 4.'
    reply: Line 2 works out −8, then drops the minus.
  - kind: fix
    ask: Fix it.
    text: score = {{rosa @ film}}
    tiles:
    - t: rosa * film
      note: That gives two numbers, and never adds them.
    - t: rosa + film
      note: That gives another arrow, not a score.
    reply: 3 × 0 + −2 × 4 = −8, minus and all.
    typed:
    - score = film @ rosa
    - score = np.dot(rosa, film)
    - score = np.dot(film, rosa)
    - score = sum(rosa * film)
    - score = (rosa * film).sum()
    - score = rosa.dot(film)
    slips:
    - t: score = -abs(rosa @ film)
      note: Now every film scores below zero, even the ones Rosa would love.
    - t: score = abs(rosa) @ film
      note: That turns the dislike into a like before scoring.
  - kind: choice
    ask: What got lost with the minus?
    right:
    - That Rosa would avoid it
    wrong:
    - t: How long the film’s arrow is
      note: The sign says nothing about length.
    - t: That it’s a romance
      note: 'The list still says so: [0, 4].'
    reply: Below zero means the arrows pull apart. The sign carries the news.
  format: steps
  prompt: Rosa’s taste is [3, −2]. This film is pure romance, so it should score below zero.
  reference_answer: A score below zero is a normal answer. Without its sign, a film to avoid looks like a match.
  difficulty: 2
  case_of: below-zero
- key: below-zero-3
  concept: dot-product
  kind: check
  dimension: application
  code:
  - kai, film = np.array([2, -1]), np.array([3, 6])
  - score = kai @ film
  - 'print(score)         # 0'
  solved:
  - What’s the biggest and smallest this number can be?
  - Work one line out by hand.
  - Where does your number stop matching the code?
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 0
    miss: It’s all in order this time. Check each line against the goal.
    reply: Nothing’s wrong here.
  - kind: choice
    ask: How do you know it’s fine?
    right:
    - 6 from action, −6 from romance
    wrong:
    - t: Zero means there’s no data
      note: Both lists are full. The products cancel.
    - t: The code ran without an error
      note: So did every broken one.
    reply: They cancel exactly, so 0 is the right answer.
  format: steps
  prompt: Kai’s taste is [2, −1]. This film scores exactly 0.
  reference_answer: 2 × 3 + −1 × 6 = 6 − 6 = 0, just as printed.
  difficulty: 2
  case_of: below-zero
- key: dot-recall-1
  concept: dot-product
  kind: end_check
  stage: recall
  dimension: recall
  text: '[3, 2] and [4, −1]: 3 × 4 = {{12}}, 2 × −1 = {{−2}}, and together {{10}}.'
  decoys:
  - '14'
  - '7'
  - '2'
  format: blanks
  prompt: Fill in the products and the total.
  reference_answer: 'Multiply matching places, then add: 12 − 2 = 10.'
  difficulty: 1
- key: dot-recall-2
  concept: dot-product
  kind: end_check
  stage: recall
  dimension: application
  groups:
    The same way:
    - '[3, 1] and [2, 1]'
    At a right angle:
    - '[3, −2] and [2, 3]'
    Apart:
    - '[1, 3] and [2, −2]'
  replies:
  - piece: '[3, −2] and [2, 3]'
    note: 6 and −6 cancel out.
  - piece: '[1, 3] and [2, −2]'
    note: 2 − 6 is below 0.
  format: sort
  prompt: Two people’s tastes as arrows. Which way do they lean?
  reference_answer: The dot products are 7, 0 and −4. Positive leans the same way, 0 is a right angle and negative
    pulls apart.
  difficulty: 2
- key: dot-apply-1
  concept: dot-product
  kind: end_check
  stage: apply
  dimension: application
  answer: -1
  tolerance: 0
  format: numeric
  prompt: A taste is [−2, 5]. A film is [3, 1]. What is the dot product?
  reference_answer: −2 × 3 + 5 × 1 = −6 + 5 = −1.
  difficulty: 2
- key: dot-distinguish-1
  concept: dot-product
  kind: end_check
  stage: distinguish
  dimension: analysis
  groups:
    Nothing overlaps:
    - '[0, 3] and [4, 0]'
    - '[2, 0] and [0, 7]'
    It cancels out:
    - '[2, −1] and [1, 2]'
    - '[3, 3] and [1, −1]'
  replies:
  - piece: '[3, 3] and [1, −1]'
    note: 3 from the first place, −3 from the second.
  format: sort
  prompt: All of these score 0. Why?
  reference_answer: Look at each product before you add. Two zeros and a pair like 2 and −2 give the same total.
  difficulty: 3
- key: dot-transfer-1
  concept: dot-product
  kind: end_check
  stage: transfer
  dimension: application
  answer: 9
  tolerance: 0.001
  format: numeric
  prompt: 'A shopping list is [apples, bread]: [6, 2]. Prices are [0.5, 3]. What is the bill?'
  reference_answer: 6 × 0.5 + 2 × 3 = 3 + 6 = 9. A bill is a dot product.
  difficulty: 2
- key: cosine-recall-1
  concept: cosine-similarity
  kind: end_check
  stage: recall
  dimension: application
  answer: 0.75
  tolerance: 0.001
  format: numeric
  prompt: Two tastes have the dot product 24. Their lengths are 4 and 8. A program says that the cosine similarity
    is 6. What should it say?
  reference_answer: '24 / (4 × 8) = 0.75. The program divided by one length only. 6 can’t be right anyway: it never
    goes above 1.'
  difficulty: 2
- key: cosine-apply-1
  concept: cosine-similarity
  kind: end_check
  stage: apply
  dimension: application
  answer: 1
  tolerance: 0.001
  format: numeric
  prompt: '[3, 4] and [6, 8] have the dot product 50. Their lengths are 5 and 10. What is the similarity?'
  reference_answer: 50 / (5 × 10) = 1. [6, 8] is [3, 4] doubled.
  difficulty: 2
- key: cosine-distinguish-1
  concept: cosine-similarity
  kind: end_check
  stage: distinguish
  dimension: analysis
  groups:
    Can be right:
    - −0.4
    - '0'
    - '1'
    Something broke:
    - '1.7'
    - '26'
    - −3
  replies:
  - piece: −0.4
    note: The arrows pull apart a little. That’s allowed.
  format: sort
  prompt: A program prints cosine similarities. Which ones can be right?
  reference_answer: A cosine similarity always lies from −1 to 1.
  difficulty: 2
- key: cosine-transfer-1
  concept: cosine-similarity
  kind: end_check
  stage: transfer
  dimension: application
  options:
  - text: They mix the two words the same way
    correct: true
  - text: They are equally long
    note: One has ten times as many of each word.
  - text: They are the same article
    note: The lists differ. Only the direction is the same.
  format: choice
  prompt: Two articles count the words [“goal”, “vote”]. One is [40, 10], a short note is [4, 1]. What does a similarity
    of 1 say?
  reference_answer: '[40, 10] is ten times [4, 1]: same direction, other length.'
  difficulty: 3
- key: cosine-connect-1
  concept: cosine-similarity
  kind: end_check
  stage: connect
  dimension: synthesis
  code: true
  lines:
  - sims = np.array([0.2, 0.6, -0.9])
  - best = np.argmin(sims)
  - print(films[best])
  wrong: 1
  fix: best = np.argmax(sims)
  decoys:
  - best = np.argmax(np.abs(sims))
  - best = np.argmin(np.abs(sims))
  replies:
  - piece: best = np.argmax(np.abs(sims))
    note: −0.9 is far from 0, so it still wins. But it means the opposite taste.
  - piece: best = np.argmin(np.abs(sims))
    note: That picks 0.2, the film with the least in common either way.
  format: fix
  prompt: This should suggest the film that is most like Maya’s taste. It suggests the one that pulls the other
    way.
  reference_answer: 1 is the same direction, 0 is nothing in common and −1 is the opposite. So the largest one wins,
    with its sign.
  difficulty: 3
---
## Warm up {#warm-up}
<!-- locator: Idea 1 -->
<!-- concept: vector-arithmetic -->
<!-- short -->

<!-- task: back-to-stretching -->

<!-- task: back-to-reading -->

<!-- task: back-to-spares -->

## Do they like the same things? {#score}
<!-- locator: Idea 2 -->
<!-- concept: dot-product -->
<!-- short -->

Every film has an address now. Maya’s taste is [5, 1]: mostly action, a little romance. Slow Dance is [0, 4], pure romance.

<!-- figure: 1 -->

### Hunt for zero
Before you call a zero score a right angle, check both lengths. A blank profile [0, 0] scores zero against every film. Which way does it point? It has no direction yet.
The score multiplies matching places and adds them up. Watch both bars while you drag the film.

<!-- figure: 2 -->

### What the number was counting
For Slow Dance: action gives 5 × 0 = 0, romance gives 1 × 4 = 4.

Python writes the whole score as `maya @ slow_dance`.

<!-- figure: 3 -->

<!-- task: one-number -->

<!-- task: theo-gets-a-zero -->

<!-- task: never-added -->

## Only the direction {#direction}
<!-- locator: Idea 3 -->
<!-- concept: cosine-similarity -->
<!-- short -->

### The film that beat her favorite
Night Chase, [5, 1], matches Maya exactly. Mega Mix is [20, 20].

<!-- figure: 1 -->

### Stretch it and see
Here is a film on the diagonal. Drag it and compare the two numbers.

<!-- figure: 2 -->

### How long is an arrow?
Square both numbers, add them, and take the root. [3, 4] is √(9 + 16) = √25 = 5 long.

Similarity is the dot product divided by both lengths.

<!-- task: from-two-lists -->

<!-- task: that-cant-be-right -->

<!-- task: below-zero -->

## Try to break it {#together}
<!-- locator: Idea 4 -->
<!-- concept: cosine-similarity -->
<!-- short -->

<!-- task: the-new-customer -->

### Two friends, two rulers
The dot product adds up where two arrows agree. Divide out the lengths and only direction is left.

Ana is [1, 1], Ben [5, 5]. Similarity says a perfect 1. A ruler says far apart. Who’s right?

## One score for two lists {#full-dot}
<!-- locator: Full text -->

Maya is [5, 1] and Slow Dance is [0, 4]. To score the film for her, multiply matching places and add: 5 × 0 + 1 × 4 = 4. That’s the **dot product**. With NumPy arrays in Python, write `maya @ film`.

Every place adds its own bit. A like meets a lot of something: plus. A dislike meets a lot of it: minus. For two arrows with nonzero lengths, the sign tells you how they meet.

- **Positive:** they lean the same way, less than a right angle apart.
- **Zero:** a right angle. Either nothing overlaps, as with [0, 3] and [4, 0], or a like and a dislike cancel out, as with [2, −1] and [1, 2].
- **Negative:** they pull apart. That’s a normal answer, not an error.

One slip is common in code. `maya * film` stops after multiplying and gives a list, [25, 1]. The dot product still has to add those two up.

## Divide out the length {#full-cosine}
<!-- locator: Full text -->

A long arrow piles up points in any direction. Mega Mix, [20, 20], scores 120 for Maya and beats her own taste, which scores 26.

To compare directions only, divide by both lengths. An arrow’s length is the long side of a right triangle: for [3, 4] it’s 5, because 3 × 3 + 4 × 4 = 25 = 5 × 5. The result is **cosine similarity**:

`maya @ film / (length(maya) * length(film))`

It’s 1 for the same direction, 0 for a right angle and −1 for opposite directions. It never goes above 1, so a similarity of 26 proves that something broke. Often it’s missing brackets: Python works from left to right, so `a / b * c` divides by `b` and then multiplies by `c`.

Two limits to know:

1. **No direction, no similarity.** A new customer is [0, 0]. The length is 0, and nobody can divide by 0.
2. **A perfect 1 can rest on one click.** Dividing out length also throws away how much evidence there was.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Dot products and orthogonality](https://textbooks.math.gatech.edu/ila/dot-product.html) in Interactive Linear Algebra by Dan Margalit and Joseph Rabinoff, an open textbook.
- [The dot product](https://understandinglinearalgebra.org/sec-dot-product.html) in Understanding Linear Algebra by David Austin, an open textbook.
