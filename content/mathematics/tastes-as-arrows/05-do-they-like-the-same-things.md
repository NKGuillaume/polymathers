---
slug: do-they-like-the-same-things
title: Do they like the same things?
objectives:
- Score two lists with the dot product
- Say what a score above, at or below zero means
- Predict which change moves a score most
concepts:
- dot-product
retired:
- from-two-lists
- that-cant-be-right
- the-new-customer
- cosine-recall-1
- cosine-apply-1
- cosine-distinguish-1
- cosine-transfer-1
- cosine-connect-1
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
    - t: The second place was skipped
      note: Both places were multiplied. Look at what happened after that.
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
    - t: The second place was skipped
      note: '`@` always uses both places.'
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
- key: what-would-raise-it
  concept: dot-product
  kind: check
  dimension: analysis
  solved:
  - Which of their numbers is the largest? It counts the most.
  - 'A dislike counts too: less of it helps.'
  - Work out the change, then add it to the old score.
  parts:
  - kind: choice
    ask: You may change one thing. Which change helps most?
    right:
    - One more action
    wrong:
    - t: One less romance
      note: That adds 2. Another change adds more.
    - t: One more romance
      note: Rosa avoids romance, so that takes 2 away.
    reply: Her action counts 3 times, so the score goes up by 3.
  - kind: number
    ask: What is the new score?
    right: 0
    reply: '[2, 3] gives 3 × 2 − 2 × 3 = 0.'
    slips:
    - t: -6
      note: The change helps, so add 3.
  format: steps
  prompt: Rosa’s taste is [3, −2] in [action, romance]. June is [1, 3] and scores −3 for her. The studio wants to change
    that.
  reference_answer: Each step of action adds 3, and each step less of romance adds 2.
  difficulty: 3
- key: what-would-raise-it-2
  concept: dot-product
  kind: check
  dimension: analysis
  solved:
  - Which of their numbers is the largest? It counts the most.
  - 'A dislike counts too: less of it helps.'
  - Work out the change, then add it to the old score.
  parts:
  - kind: choice
    ask: You may change one thing. Which change helps most?
    right:
    - One more romance
    wrong:
    - t: One more action
      note: That adds 1. Action counts only once for him.
    - t: One less action
      note: He likes action a little, so that takes 1 away.
    reply: His romance counts 4 times, so the score goes up by 4.
  - kind: number
    ask: What is the new score?
    right: 13
    reply: '[5, 2] gives 1 × 5 + 4 × 2 = 13.'
    slips:
    - t: 10
      note: That adds 1. One step of romance is worth 4 to him.
  format: steps
  prompt: Leo’s taste is [1, 4] in [action, romance]. Night Chase is [5, 1] and scores 9 for him. The studio wants more.
  reference_answer: Each step of romance adds 4, and each step of action adds 1.
  difficulty: 3
  case_of: what-would-raise-it
- key: what-would-raise-it-3
  concept: dot-product
  kind: check
  dimension: analysis
  solved:
  - Which of their numbers is the largest? It counts the most.
  - 'A dislike counts too: less of it helps.'
  - Work out the change, then add it to the old score.
  parts:
  - kind: choice
    ask: You may change one thing. Which change helps most?
    right:
    - One less action
    wrong:
    - t: One more romance
      note: That adds 2. Another change adds more.
    - t: One more action
      note: He avoids action, so that takes 3 away.
    reply: Taking away what he avoids adds 3.
  - kind: number
    ask: What is the new score?
    right: -7
    reply: '[3, 1] gives −3 × 3 + 2 × 1 = −7.'
    slips:
    - t: -13
      note: Less of a dislike helps, so the score goes up.
  format: steps
  prompt: Omar’s taste is [−3, 2] in [action, romance]. This film is [4, 1] and scores −10 for him. The studio wants
    to change that.
  reference_answer: Each step less of action adds 3, and each step of romance adds 2.
  difficulty: 3
  case_of: what-would-raise-it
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

## Put it together {#together}
<!-- locator: Idea 3 -->
<!-- concept: dot-product -->
<!-- short -->

<!-- task: below-zero -->

<!-- task: what-would-raise-it -->

### Tell a friend
Multiply matching places, then add. The sign says whether two arrows lean together or pull apart.

Next puzzle: Night Chase is exactly Maya’s taste and scores 26. Mega Mix is half romance, and scores **120**. What is it winning on?

## One score for two lists {#full-dot}
<!-- locator: Full text -->

Maya is [5, 1] and Slow Dance is [0, 4]. To score the film for her, multiply matching places and add: 5 × 0 + 1 × 4 = 4. That’s the **dot product**. With NumPy arrays in Python, write `maya @ film`.

Every place adds its own bit. A like meets a lot of something: plus. A dislike meets a lot of it: minus. For two arrows with nonzero lengths, the sign tells you how they meet.

- **Positive:** they lean the same way, less than a right angle apart.
- **Zero:** a right angle. Either nothing overlaps, as with [0, 3] and [4, 0], or a like and a dislike cancel out, as with [2, −1] and [1, 2].
- **Negative:** they pull apart. That’s a normal answer, not an error.

One slip is common in code. `maya * film` stops after multiplying and gives a list, [25, 1]. The dot product still has to add those two up.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Dot products and orthogonality](https://textbooks.math.gatech.edu/ila/dot-product.html) in Interactive Linear Algebra by Dan Margalit and Joseph Rabinoff, an open textbook.
- [The dot product](https://understandinglinearalgebra.org/sec-dot-product.html) in Understanding Linear Algebra by David Austin, an open textbook.
