---
slug: one-recipe-for-every-spot
title: 'Basis: one recipe for every spot'
objectives:
- Check that a set of features has no spare and no gap
- Find the one recipe for a spot
- Say what goes wrong with one feature too many or too few
concepts:
- basis-and-dimension
exercises:
- key: find-the-recipe
  concept: basis-and-dimension
  kind: check
  dimension: application
  plane:
    x:
    - -1
    - 7
    y:
    - -2
    - 7
    names:
    - action
    - romance
    arrows:
    - at:
      - 2
      - 1
      t: '[2, 1]'
    - at:
      - 0
      - 1
      t: '[0, 1]'
    stars:
    - at:
      - 4
      - 5
      t: film
  solved:
  - One of the arrows can’t help across. Which one does?
  - Use it first, until across is right.
  - Then see how far up you still have to go.
  parts:
  - kind: number
    ask: How many of [2, 1]?
    right: 2
    reply: Only [2, 1] goes across, 2 at a time. Two of them reach 4.
    slips:
    - t: 4
      note: That’s how far across the film is. Each arrow covers 2 of it.
  - kind: number
    ask: How many of [0, 1]?
    right: 3
    reply: Two of [2, 1] are already 2 up. 3 more make 5.
    slips:
    - t: 5
      note: The other arrow already goes up too. Count what’s left.
  format: steps
  prompt: Your basis is [2, 1] and [0, 1]. A film stands at [4, 5]. Find its one recipe.
  reference_answer: Two of [2, 1] are already 2 up. 3 more make 5.
  difficulty: 2
- key: find-the-recipe-2
  concept: basis-and-dimension
  kind: check
  dimension: application
  plane:
    x:
    - -1
    - 7
    y:
    - -2
    - 7
    names:
    - action
    - romance
    arrows:
    - at:
      - 3
      - 1
      t: '[3, 1]'
    - at:
      - 0
      - 1
      t: '[0, 1]'
    stars:
    - at:
      - 6
      - 1
      t: film
  solved:
  - One of the arrows can’t help across. Which one does?
  - Use it first, until across is right.
  - Then see how far up you still have to go.
  parts:
  - kind: number
    ask: How many of [3, 1]?
    right: 2
    reply: Only [3, 1] goes across, 3 at a time. Two of them reach 6.
    slips:
    - t: 6
      note: That’s how far across the film is. Each arrow covers 3 of it.
  - kind: number
    ask: How many of [0, 1]?
    right: -1
    reply: Two of [3, 1] are 2 up. That’s 1 too many, so go back 1.
    slips:
    - t: 1
      note: You’re at 2 up already, and the film is at 1. Which way is that?
  format: steps
  prompt: Your basis is [3, 1] and [0, 1]. A film stands at [6, 1]. Find its one recipe.
  reference_answer: Two of [3, 1] are 2 up. That’s 1 too many, so go back 1.
  difficulty: 2
  case_of: find-the-recipe
- key: find-the-recipe-3
  concept: basis-and-dimension
  kind: check
  dimension: application
  plane:
    x:
    - -1
    - 7
    y:
    - -2
    - 7
    names:
    - action
    - romance
    arrows:
    - at:
      - 1
      - 0
      t: '[1, 0]'
    - at:
      - 1
      - 2
      t: '[1, 2]'
    stars:
    - at:
      - 5
      - 4
      t: film
  solved:
  - One of the arrows can’t help up. Which one does?
  - Use it first, until up is right.
  - Then see how far across you still have to go.
  parts:
  - kind: number
    ask: How many of [1, 2]?
    right: 2
    reply: Only [1, 2] goes up, 2 at a time. Two of them reach 4.
    slips:
    - t: 4
      note: That’s how far up the film is. Each arrow covers 2 of it.
  - kind: number
    ask: How many of [1, 0]?
    right: 3
    reply: Two of [1, 2] are already 2 across. 3 more make 5.
    slips:
    - t: 5
      note: The other arrow already goes across too. Count what’s left.
  format: steps
  prompt: Your basis is [1, 0] and [1, 2]. A film stands at [5, 4]. Find its one recipe. Here it helps to start with
    up.
  reference_answer: Two of [1, 2] are already 2 across. 3 more make 5.
  difficulty: 2
  case_of: find-the-recipe
- key: fine-on-paper
  concept: basis-and-dimension
  kind: check
  dimension: application
  solved:
  - Try the friendly example first.
  - Then try arrows that are almost the same.
  - Look for one that quietly repeats the others.
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Not always
    wrong:
    - t: Yes, always
      note: Look for one case that breaks it.
    reply: Passing the test isn’t the same as being safe.
    inOrder:
    - Yes, always
    - Not always
  - kind: choice
    ask: A taste moves from [3, 0] to [3, 0.1]. Which pair’s recipe jumps wildly?
    right:
    - '[1, 0] and [1, 0.01]'
    wrong:
    - t: '[1, 0] and [0, 1]'
      note: It moves from 3 and 0 to 3 and 0.1.
    - t: '[1, 1] and [1, −1]'
      note: Both amounts move by only 0.05.
    reply: The recipe leaps from 3 and 0 to −7 and 10.
  format: steps
  prompt: '**Claim:** independent arrows give steady recipes.'
  reference_answer: Two arrows that almost share a line pass the test, and their recipes swing at every tiny change.
  difficulty: 2
- key: fine-on-paper-2
  concept: basis-and-dimension
  kind: check
  dimension: application
  solved:
  - Try the friendly example first.
  - Then try arrows that are almost the same.
  - Look for one that quietly repeats the others.
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Not always
    wrong:
    - t: Yes, always
      note: Look for one case that breaks it.
    reply: Comparing pairs can miss it.
    inOrder:
    - Yes, always
    - Not always
  - kind: choice
    ask: Which three break it?
    right:
    - '[1, 0, 1], [0, 1, 0], [1, 1, 1]'
    wrong:
    - t: '[1, 0, 0], [0, 1, 0], [0, 0, 1]'
      note: Each has a direction the others lack.
    - t: '[1, 1, 0], [0, 1, 1], [0, 0, 1]'
      note: They overlap, but none is a mix of the others.
    reply: The third is the first two added.
  format: steps
  prompt: '**Claim:** if no two arrows share a line, there’s no spare.'
  reference_answer: A spare can be a mix of two others without being a stretch of either.
  difficulty: 2
  case_of: fine-on-paper
- key: fine-on-paper-3
  concept: basis-and-dimension
  kind: check
  dimension: application
  solved:
  - Try the friendly example first.
  - Then try arrows that are almost the same.
  - Look for one that quietly repeats the others.
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Yes, always
    wrong:
    - t: Not always
      note: Try to break it. You can’t.
    reply: The map is full after two.
    inOrder:
    - Yes, always
    - Not always
  - kind: choice
    ask: What makes it true?
    right:
    - A flat map only has two directions
    wrong:
    - t: Three arrows must share a line
      note: '[1, 0], [0, 1] and [1, 1] don’t.'
    - t: The longest one is extra
      note: Length never decides it.
    reply: Once two arrows cover the map, a third is always a mix of them.
  format: steps
  prompt: '**Claim:** three arrows on a flat map include a spare.'
  reference_answer: A flat map has two directions, so it has room for two independent arrows.
  difficulty: 2
  case_of: fine-on-paper
- key: fine-on-paper-4
  concept: basis-and-dimension
  kind: check
  dimension: application
  solved:
  - Try the friendly example first.
  - Then try arrows that are almost the same.
  - Look for one that quietly repeats the others.
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Not always
    wrong:
    - t: Yes, always
      note: Look for one case that breaks it.
    reply: The spare is in one particular group.
    inOrder:
    - Yes, always
    - Not always
  - kind: choice
    ask: From [1, 2], [2, 4] and [1, 0], which one must stay?
    right:
    - '[1, 0]'
    wrong:
    - t: '[1, 2]'
      note: '[2, 4] still covers its line.'
    - t: '[2, 4]'
      note: '[1, 2] still covers its line.'
    reply: Without it, the other two share one line.
  format: steps
  prompt: '**Claim:** if there’s a spare, you can drop any arrow and still reach everything.'
  reference_answer: Drop an arrow only if the rest can still make it.
  difficulty: 2
  case_of: fine-on-paper
- key: back-to-more-reach
  concept: vector-span
  kind: check
  dimension: application
  solved:
  - Ask where the new arrow goes that the others can’t.
  - Any amount is allowed, so length doesn’t matter.
  - 'Try the simplest arrows: [1, 0] and [0, 1].'
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Not always
    wrong:
    - t: Yes, always
      note: Look for one case that breaks it.
    reply: It only helps if it leaves the first arrow’s line.
    inOrder:
    - Yes, always
    - Not always
  - kind: choice
    ask: You have [1, 2]. Which second arrow breaks the claim?
    right:
    - '[−2, −4]'
    wrong:
    - t: '[2, 1]'
      note: Same numbers, other places. That’s a different line.
    - t: '[0, 1]'
      note: Straight up is off the line of [1, 2].
    reply: '[−2, −4] is −2 of [1, 2], so you stay on one line.'
  format: steps
  prompt: '**Claim:** a second arrow always adds reach.'
  reference_answer: A second arrow on the same line reaches nothing new.
  difficulty: 2
- key: back-to-more-reach-2
  concept: vector-span
  kind: check
  dimension: application
  solved:
  - Ask where the new arrow goes that the others can’t.
  - Any amount is allowed, so length doesn’t matter.
  - 'Try the simplest arrows: [1, 0] and [0, 1].'
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Yes, always
    wrong:
    - t: Not always
      note: Try to break it. You can’t.
    reply: Length never limits reach here.
    inOrder:
    - Yes, always
    - Not always
  - kind: choice
    ask: What makes it true?
    right:
    - Nine of one make the other
    wrong:
    - t: Both are short
      note: '[9, 0] is nine times as long.'
    - t: Both stay above zero
      note: Any amount is allowed, below zero too.
    reply: Each one is a stretch of the other, so they cover the same line.
  format: steps
  prompt: '**Claim:** if any amount is allowed, [1, 0] reaches as far as [9, 0].'
  reference_answer: Two arrows on one line cover the same spots.
  difficulty: 2
  case_of: back-to-more-reach
- key: one-too-many
  concept: linear-independence
  kind: check
  dimension: application
  code:
  - v, w = [1, 2], [2, 4]
  - basis = len([v, w]) == 2
  - 'print(basis)         # True'
  solved:
  - List the arrows the code keeps.
  - Can one be mixed from the rest?
  - Did it throw away a direction nothing else has?
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 2
    miss: The arrows are given. Which line decides they’re good enough?
    reply: Line 2 only counts them.
  - kind: fix
    ask: Fix it.
    text: basis = v[0]*w[1] != {{v[1]*w[0]}}
    tiles:
    - t: v[0]*w[0]
      note: That multiplies the two first numbers. Cross over instead.
    - t: '2'
      note: That’s still counting.
    reply: Now it compares directions instead of counting.
    typed:
    - basis = v[1]*w[0] != v[0]*w[1]
    - basis = v[0]*w[1] - v[1]*w[0] != 0
    - basis = not (v[0]*w[1] == v[1]*w[0])
    - basis = v[0]*w[1] != w[0]*v[1]
    slips:
    - t: basis = v != w
      note: Different lists can still share a line.
    - t: basis = 0 not in v + w
      note: Neither has a zero, and they still share a line.
  - kind: choice
    ask: Why did the check say yes?
    right:
    - Counting can’t see a shared line
    wrong:
    - t: The dropped feature had no backup
      note: Nothing was dropped here.
    - t: The model can’t pick one recipe
      note: No recipe is being picked here.
    - t: Slanted arrows aren’t spare arrows
      note: The slant plays no part here.
    - t: The arrows have different lengths
      note: Length never makes an arrow spare.
    reply: Two is the right number of arrows. These two only cover one line.
  format: steps
  prompt: The app says these two arrows are a basis. Most of the map can’t be reached.
  reference_answer: Two arrows are enough only if they lie on two lines.
  difficulty: 2
- key: one-too-many-2
  concept: linear-independence
  kind: check
  dimension: application
  code:
  - v, w = [1, 1], [1, 3]
  - 'basis = v[1] == 0 and w[0] == 0  # only flat and upright'
  - 'print(basis)         # False'
  solved:
  - List the arrows the code keeps.
  - Can one be mixed from the rest?
  - Did it throw away a direction nothing else has?
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 2
    miss: Can v and w reach everything? Then which line is too strict?
    reply: Line 2 only takes one flat arrow and one upright arrow.
  - kind: fix
    ask: Fix it.
    text: basis = {{v[0]*w[1]}} != v[1]*w[0]
    tiles:
    - t: v[0]*w[0]
      note: That multiplies the two first numbers. Cross over instead.
    - t: v[1]*w[0]
      note: That compares a number with itself.
    reply: 1 × 3 and 1 × 1 differ, so the pair passes.
    typed:
    - basis = v[1]*w[0] != v[0]*w[1]
    - basis = v[0]*w[1] - v[1]*w[0] != 0
    - basis = not (v[0]*w[1] == v[1]*w[0])
    - basis = v[0]*w[1] != w[0]*v[1]
    slips:
    - t: basis = v[0]*w[1] == v[1]*w[0]
      note: That says True for arrows on one line.
    - t: basis = v[1] == 0 or w[0] == 0
      note: Still asking for a flat or an upright arrow, a bit more politely.
  - kind: choice
    ask: Why is “False” wrong here?
    right:
    - Slanted arrows aren’t spare arrows
    wrong:
    - t: Counting can’t see a shared line
      note: Nothing here was decided by counting.
    - t: The dropped feature had no backup
      note: Nothing was dropped here.
    - t: The model can’t pick one recipe
      note: No recipe is being picked here.
    - t: The arrows have different lengths
      note: Length never makes an arrow spare.
    reply: '[1, 1] and [1, 3] sit on different lines, so they reach everything with one recipe each.'
  format: steps
  prompt: The app rejects this pair, so it asks for new features it doesn’t need.
  reference_answer: A basis doesn’t need right angles. It needs no spare and full reach.
  difficulty: 2
  case_of: one-too-many
- key: one-too-few
  concept: basis-and-dimension
  kind: check
  dimension: application
  code:
  - 'film = {"action": 0, "romance": 0, "comedy": 5}'
  - 'features = ["action", "romance"]  # few comedies'
  - stored = [film[f] for f in features]
  - 'print(stored)        # [0, 0]'
  solved:
  - List the arrows the code keeps.
  - Can one be mixed from the rest?
  - Did it throw away a direction nothing else has?
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 2
    miss: Line 1 still knows it’s a comedy. Which line made the app forget?
    reply: Line 2 left comedy out.
  - kind: fix
    ask: Fix it.
    text: features = ["action", "romance", {{"comedy"}}]
    tiles:
    - t: '"action"'
      note: Three slots, two directions.
    - t: '"romance"'
      note: Three slots, two directions.
    reply: Comedy is back, and Laugh Riot has a place to go.
    typed:
    - features = ["comedy", "action", "romance"]
    - features = ["action", "comedy", "romance"]
    - features = ["romance", "action", "comedy"]
    - features = ["romance", "comedy", "action"]
    - features = ["comedy", "romance", "action"]
    - features = list(film)
    slips:
    - t: features = ["action"]
      note: That drops a second direction.
  - kind: choice
    ask: Why did Laugh Riot vanish?
    right:
    - The dropped feature had no backup
    wrong:
    - t: Counting can’t see a shared line
      note: Nothing here was decided by counting.
    - t: The model can’t pick one recipe
      note: No recipe is being picked here.
    - t: Slanted arrows aren’t spare arrows
      note: The slant plays no part here.
    - t: The arrows have different lengths
      note: Length never makes an arrow spare.
    reply: Rare isn’t spare. No mix of action and romance makes comedy.
  format: steps
  prompt: Laugh Riot is a pure comedy, [0, 0, 5]. After a cleanup, no search finds it.
  reference_answer: Drop a feature only if the others can rebuild it. Nothing here rebuilds comedy.
  difficulty: 2
- key: one-too-few-2
  concept: basis-and-dimension
  kind: check
  dimension: application
  code:
  - 'arrows = {"action": [1, 0], "romance": [0, 1], "stunts": [1, 0]}'
  - features = ["action", "romance", "stunts"]
  - '# Monday:  3 action, 2 romance, 0 stunts'
  - '# Tuesday: 1 action, 2 romance, 2 stunts'
  solved:
  - List the arrows the code keeps.
  - Can one be mixed from the rest?
  - Did it throw away a direction nothing else has?
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 2
    miss: Compare the arrows in line 1. Which line lets a copy into the model?
    reply: Line 2 keeps action and its copy.
  - kind: fix
    ask: Fix it.
    text: features = ["action", {{"romance"}}]
    tiles:
    - t: '"stunts"'
      note: Those two are copies. Romance is gone.
    - t: '"action"'
      note: That’s the same arrow twice.
    reply: No copies left, so there’s one recipe for [3, 2].
    typed:
    - features = ["romance", "action"]
    - features = ["stunts", "romance"]
    - features = ["romance", "stunts"]
    slips:
    - t: features = ["action"]
      note: Now nothing can make romance.
  - kind: choice
    ask: Why do the amounts keep changing?
    right:
    - The model can’t pick one recipe
    wrong:
    - t: Counting can’t see a shared line
      note: Nothing here was decided by counting.
    - t: The dropped feature had no backup
      note: Nothing was dropped here.
    - t: Slanted arrows aren’t spare arrows
      note: The slant plays no part here.
    - t: The arrows have different lengths
      note: Length never makes an arrow spare.
    reply: Action and stunts are the same arrow, so the amounts can slide between them.
  format: steps
  prompt: Every night the app learns Nia’s taste, [3, 2]. Every morning the amounts are different.
  reference_answer: A copy lets the amounts slide. Keep one of the two.
  difficulty: 2
  case_of: one-too-few
- key: nothing-is-lost
  concept: basis-and-dimension
  kind: check
  dimension: application
  code:
  - '# romcom = romance + comedy, exactly'
  - features = ["action", "romance", "comedy", "romcom"]
  - features.remove("romcom")
  - 'print(features)      # [''action'', ''romance'', ''comedy'']'
  solved:
  - List the arrows the code keeps.
  - Can one be mixed from the rest?
  - Did it throw away a direction nothing else has?
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 0
    miss: It’s all in order this time. Check each line against the goal.
    reply: Nothing’s wrong here.
  - kind: choice
    ask: How do you know it’s fine?
    right:
    - Romance and comedy can rebuild it
    wrong:
    - t: Few films are romcoms
      note: Rare isn’t spare. Comedy was rare too.
    - t: Three is a good number
      note: The count alone proves nothing.
    reply: It was a spare, so nothing is lost.
  format: steps
  prompt: CineMatch drops “romcom” to save space.
  reference_answer: Romcom is a mix of two features that stay, so every film can still be told apart.
  difficulty: 2
- key: nothing-is-lost-2
  concept: basis-and-dimension
  kind: check
  dimension: application
  code:
  - '# romcom = romance + comedy, exactly'
  - features = ["action", "romance", "comedy", "romcom"]
  - features.remove("action")
  - 'print(features)      # [''romance'', ''comedy'', ''romcom'']'
  solved:
  - List the arrows the code keeps.
  - Can one be mixed from the rest?
  - Did it throw away a direction nothing else has?
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 3
    miss: Line 2 lists what’s there. Which line throws something away?
    reply: Line 3 drops action, and nothing else makes it.
  - kind: fix
    ask: Fix it.
    text: features.remove({{"romcom"}})
    tiles:
    - t: '"action"'
      note: That’s how it was. No mix of the others makes action.
    - t: '"horror"'
      note: There’s no such feature, so Python stops with an error.
    reply: Romance and comedy can rebuild romcom, so nothing is lost.
    typed:
    - features.remove("romance")
    - features.remove("comedy")
    - features.pop()
    - features.pop(3)
    - del features[3]
    - features = ["action", "romance", "comedy"]
    slips:
    - t: features = features[:2]
      note: Comedy and romcom are both gone, and nothing rebuilds comedy.
  - kind: choice
    ask: Why was action the wrong one to drop?
    right:
    - No mix of the rest makes action
    wrong:
    - t: Action films are popular
      note: Popular isn’t the test. Can the others rebuild it?
    - t: Four features were too few
      note: Four was one too many.
    reply: It was the only one going that way.
  format: steps
  prompt: CineMatch drops one feature to save space. Nothing should be lost.
  reference_answer: Drop only what the others can rebuild. That’s romcom, never action.
  difficulty: 2
  case_of: nothing-is-lost
- key: nothing-is-lost-3
  concept: basis-and-dimension
  kind: check
  dimension: application
  code:
  - '# with_tax = price * 1.2, for every product'
  - columns = ["price", "weight", "with_tax"]
  - columns.remove("with_tax")
  - 'print(columns)       # [''price'', ''weight'']'
  solved:
  - List the arrows the code keeps.
  - Can one be mixed from the rest?
  - Did it throw away a direction nothing else has?
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 0
    miss: It’s all in order this time. Check each line against the goal.
    reply: Nothing’s wrong here.
  - kind: choice
    ask: How do you know it’s fine?
    right:
    - It’s always 1.2 times the price
    wrong:
    - t: Nobody looks at it
      note: Rarely used isn’t the same as spare.
    - t: Two columns are enough
      note: The count alone proves nothing.
    reply: One stretch of a column that stays, so it can be worked out again.
  format: steps
  prompt: A shop drops “price with tax” from its table.
  reference_answer: The dropped column is a stretch of one that stays.
  difficulty: 2
  case_of: nothing-is-lost
- key: basis-recall-1
  concept: basis-and-dimension
  kind: end_check
  stage: recall
  dimension: application
  answer: 2
  tolerance: 0
  format: numeric
  prompt: You store films as amounts of [1, 0], [0, 1] and [1, 1]. One program saves [3, 2] as 3, 2 and 0. Another
    one saves it with 1 of the third arrow. How many of the first arrow does it need?
  reference_answer: 2 × [1, 0] + 1 × [0, 1] + 1 × [1, 1] = [3, 2]. With a spare, one film has many recipes. A basis
    leaves one.
  difficulty: 2
- key: basis-apply-1
  concept: basis-and-dimension
  kind: end_check
  stage: apply
  dimension: application
  answer: 4
  tolerance: 0
  format: numeric
  prompt: The basis is [1, 1] and [1, −1]. How much of **[1, 1]** is in the recipe for [7, 1]?
  reference_answer: 4 × [1, 1] + 3 × [1, −1] = [7, 1].
  difficulty: 2
- key: basis-distinguish-1
  concept: basis-and-dimension
  kind: end_check
  stage: distinguish
  dimension: analysis
  groups:
    Full reach, with a spare:
    - '[1, 0], [0, 1], [1, 1]'
    Not enough reach:
    - '[2, 5]'
    - '[1, 3], [2, 6]'
    'Nothing: it’s a basis':
    - '[2, 1], [1, 1]'
  replies:
  - piece: '[1, 3], [2, 6]'
    note: One is a spare too, but the trouble is that they only cover a line.
  - piece: '[2, 1], [1, 1]'
    note: Slanted is fine. The products 2 and 1 differ.
  format: sort
  prompt: What is wrong with each set as a basis for a flat map?
  reference_answer: 'Check both: no spare, and everything in reach.'
  difficulty: 3
- key: basis-transfer-1
  concept: basis-and-dimension
  kind: end_check
  stage: transfer
  dimension: application
  options:
  - text: Blue
    correct: true
  - text: Orange
    note: More red than green makes orange.
  - text: A yellowish green
    note: Mostly green with a little red gets close.
  format: choice
  prompt: A lamp mixes light from red, green and yellow, where yellow is equal parts red and green. Which color
    can it not make?
  reference_answer: Yellow is a spare. Three lamps give two directions, and blue isn’t in either.
  difficulty: 3
- key: basis-connect-1
  concept: basis-and-dimension
  kind: end_check
  stage: connect
  dimension: synthesis
  items:
  - List every feature you have
  - 'Ask one of them: can the others make you?'
  - If yes, drop that one and ask the rest again
  - Stop when all of them answer no
  - Check that every film still has an address
  format: order
  prompt: Put the steps for choosing features in order.
  reference_answer: Drop one at a time. After each drop, the others may suddenly be needed.
  difficulty: 3
---
## One recipe for every spot {#basis}
<!-- locator: Idea 1 -->
<!-- concept: basis-and-dimension -->
<!-- short -->

CineMatch scores action [1, 0], romance [0, 1] and date night [1, 1]. Each night the app learns what Nia likes. Her taste hasn’t changed.

<!-- figure: 1 -->

### Ask each arrow one question
Can the others make you? If yes, drop it and ask again. Arrows that all answer no are called **independent**.

<!-- figure: 2 -->

### No spare, full reach
Arrows with no spare that reach every spot are a **basis**. Every spot then has exactly one recipe.

<!-- task: find-the-recipe -->

<!-- task: fine-on-paper -->

## Earlier ideas, mixed in {#warm-up}
<!-- locator: Idea 2 -->
<!-- concept: vector-span -->
<!-- short -->

<!-- task: back-to-more-reach -->

<!-- task: one-too-many -->

## Put it together {#together}
<!-- locator: Idea 3 -->
<!-- concept: basis-and-dimension -->
<!-- short -->

<!-- task: nothing-is-lost -->

<!-- task: one-too-few -->

### Every film has one address
No spares, and everything in reach: that’s a basis, and every spot gets one recipe.

Now every film has one address, and Maya has an arrow. How do two lists become one score?

## One recipe for every spot {#full-basis}
<!-- locator: Full text -->

A **basis** is a set of arrows with two properties: no spare, and everything in reach. Then every spot has exactly one recipe. A flat map takes two arrows, a map with three numbers takes three. That count is called the **dimension**.

The count alone proves nothing. [1, 2] and [2, 4] are two arrows and cover one line. The slant proves nothing either: [2, 1] and [1, 1] lean the same way and still make a fine basis.

There are two ways to get it wrong:

1. **One too many.** A copy slips in, and the amounts won’t settle.
2. **One too few.** Someone drops a feature because it’s rare. If the others can’t rebuild it, a whole direction is gone. Without comedy, a pure comedy is stored as [0, 0].

So before you drop a column, ask whether the rest can rebuild it, not how often it’s used.

One caution. Two arrows that almost share a line pass the test and still give nervous recipes. With [1, 0] and [1, 0.01], moving a taste by a tenth swings the amounts by ten.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Basis and dimension](https://textbooks.math.gatech.edu/ila/dimension.html) in Interactive Linear Algebra by Dan Margalit and Joseph Rabinoff, an open textbook.
