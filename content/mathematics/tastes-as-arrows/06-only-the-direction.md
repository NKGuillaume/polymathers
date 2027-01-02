---
slug: only-the-direction
title: 'Cosine similarity: only direction'
objectives:
- Divide out length, so that only direction counts
- Tell when a similarity can’t be right
- Choose between a raw score and a similarity
concepts:
- cosine-similarity
exercises:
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
- key: same-mix-or-long-list
  concept: cosine-similarity
  kind: check
  dimension: analysis
  solved:
  - For the mix, compare how many times one number fits in the other.
  - For the dot product, multiply matching places and add.
  - A long list piles up points, whatever its mix.
  parts:
  - kind: choice
    ask: Whose mix is most like it?
    right:
    - '[4, 1]'
    wrong:
    - t: '[40, 40]'
      note: Long list, other mix.
    - t: '[10, 40]'
      note: That one leans the other way.
    reply: '[4, 1] mixes pop and jazz in the same way, so the similarity is 1.'
    inOrder:
    - '[4, 1]'
    - '[40, 40]'
    - '[10, 40]'
  - kind: choice
    ask: Who gets the largest dot product?
    right:
    - '[40, 40]'
    wrong:
    - t: '[4, 1]'
      note: That one gives 170. Work out the longest list too.
    - t: '[10, 40]'
      note: That one gives 800. Work out the longest list too.
    reply: It gives 2,000, and only because the list is so long.
    inOrder:
    - '[4, 1]'
    - '[40, 40]'
    - '[10, 40]'
  format: steps
  prompt: 'Ana played 40 pop songs and 10 jazz songs. Three other listeners: [4, 1], [40, 40] and [10, 40].'
  reference_answer: The dot product rewards length. Similarity divides it out.
  difficulty: 3
- key: same-mix-or-long-list-2
  concept: cosine-similarity
  kind: check
  dimension: analysis
  solved:
  - For the mix, compare how many times one number fits in the other.
  - For the dot product, multiply matching places and add.
  - A long list piles up points, whatever its mix.
  parts:
  - kind: choice
    ask: Whose mix is most like it?
    right:
    - '[1, 3]'
    wrong:
    - t: '[30, 10]'
      note: That one leans the other way.
    - t: '[30, 30]'
      note: Long list, other mix.
    reply: '[1, 3] mixes pop and jazz in the same way, so the similarity is 1.'
    inOrder:
    - '[30, 10]'
    - '[30, 30]'
    - '[1, 3]'
  - kind: choice
    ask: Who gets the largest dot product?
    right:
    - '[30, 30]'
    wrong:
    - t: '[30, 10]'
      note: That one gives 600. Work out the longest list too.
    - t: '[1, 3]'
      note: That one gives 100. Work out the longest list too.
    reply: It gives 1,200, and only because the list is so long.
    inOrder:
    - '[30, 10]'
    - '[30, 30]'
    - '[1, 3]'
  format: steps
  prompt: 'Ben played 10 pop songs and 30 jazz songs. Three other listeners: [30, 10], [30, 30] and [1, 3].'
  reference_answer: The dot product rewards length. Similarity divides it out.
  difficulty: 3
  case_of: same-mix-or-long-list
- key: same-mix-or-long-list-3
  concept: cosine-similarity
  kind: check
  dimension: analysis
  solved:
  - For the mix, compare how many times one number fits in the other.
  - For the dot product, multiply matching places and add.
  - A long list piles up points, whatever its mix.
  parts:
  - kind: choice
    ask: Whose mix is most like it?
    right:
    - '[2, 1]'
    wrong:
    - t: '[50, 50]'
      note: Long list, other mix.
    - t: '[10, 20]'
      note: That one leans the other way.
    reply: '[2, 1] mixes pop and jazz in the same way, so the similarity is 1.'
    inOrder:
    - '[50, 50]'
    - '[2, 1]'
    - '[10, 20]'
  - kind: choice
    ask: Who gets the largest dot product?
    right:
    - '[50, 50]'
    wrong:
    - t: '[2, 1]'
      note: That one gives 50. Work out the longest list too.
    - t: '[10, 20]'
      note: That one gives 400. Work out the longest list too.
    reply: It gives 1,500, and only because the list is so long.
    inOrder:
    - '[50, 50]'
    - '[2, 1]'
    - '[10, 20]'
  format: steps
  prompt: 'Mia played 20 pop songs and 10 jazz songs. Three other listeners: [50, 50], [2, 1] and [10, 20].'
  reference_answer: The dot product rewards length. Similarity divides it out.
  difficulty: 3
  case_of: same-mix-or-long-list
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
- key: back-to-the-score
  concept: dot-product
  kind: check
  dimension: application
  solved:
  - Multiply matching places first.
  - Then add, and watch the signs.
  - Above zero they lean together, below zero they pull apart.
  parts:
  - kind: number
    ask: What is the dot product?
    right: 9
    reply: 12 − 3 = 9.
    slips:
    - t: 15
      note: The second product is 3 × −1, so take 3 away.
  - kind: choice
    ask: What does the sign say?
    right:
    - They lean the same way
    wrong:
    - t: They pull apart
      note: Then the score would be below zero.
    - t: They share nothing
      note: Then it would be 0.
    reply: 'Above zero: less than a right angle between them.'
  format: steps
  prompt: Tess is [3, 3]. Heist is [4, −1].
  reference_answer: 3 × 4 + 3 × −1 = 9.
  difficulty: 2
- key: back-to-the-score-2
  concept: dot-product
  kind: check
  dimension: application
  solved:
  - Multiply matching places first.
  - Then add, and watch the signs.
  - Above zero they lean together, below zero they pull apart.
  parts:
  - kind: number
    ask: What is the dot product?
    right: -10
    reply: 2 − 12 = −10.
    slips:
    - t: 14
      note: The second product is −3 × 4, so take 12 away.
  - kind: choice
    ask: What does the sign say?
    right:
    - They pull apart
    wrong:
    - t: They lean the same way
      note: Then the score would be above zero.
    - t: Something broke
      note: Below zero is a normal answer.
    reply: 'Below zero: more than a right angle between them.'
  format: steps
  prompt: Kai is [2, −3]. June is [1, 4].
  reference_answer: 2 × 1 + −3 × 4 = −10.
  difficulty: 2
  case_of: back-to-the-score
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
## Only the direction {#direction}
<!-- locator: Idea 1 -->
<!-- concept: cosine-similarity -->
<!-- short -->

Maya is [5, 1]. Night Chase is [5, 1] too, an exact match. Mega Mix is [20, 20], and the app puts it first.

<!-- figure: 1 -->

### Stretch it and see
Here is a film on the diagonal. Drag it and compare the two numbers.

<!-- figure: 2 -->

### How long is an arrow?
Square both numbers, add them, and take the root. [3, 4] is √(9 + 16) = √25 = 5 long.

Similarity is the dot product divided by both lengths.

<!-- task: from-two-lists -->

<!-- task: same-mix-or-long-list -->

<!-- task: that-cant-be-right -->

## Earlier ideas, mixed in {#warm-up}
<!-- locator: Idea 2 -->
<!-- concept: dot-product -->
<!-- short -->

<!-- task: back-to-the-score -->

## Try to break it {#together}
<!-- locator: Idea 3 -->
<!-- concept: cosine-similarity -->
<!-- short -->

<!-- task: the-new-customer -->

### Two friends, two rulers
The dot product adds up where two arrows agree. Divide out the lengths and only direction is left.

Ana is [1, 1], Ben [5, 5]. Similarity says a perfect 1. A ruler says far apart. Who’s right?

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
