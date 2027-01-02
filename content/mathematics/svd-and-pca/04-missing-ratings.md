---
slug: missing-ratings
title: 'Low-rank prediction: fill gaps'
objectives:
- Work out a person’s hidden number from the ratings you have
- Predict a rating that nobody gave
- Keep a gap from counting as a bad rating
concepts:
- low-rank-prediction
exercises:
- key: back-to-one-piece
  concept: singular-value-decomposition
  kind: check
  dimension: application
  solved:
  - Multiply all three.
  parts:
  - kind: number
    ask: How many stars?
    right: -1.5
    reply: 6 × 0.5 × −0.5 = −1.5.
    slips:
    - t: 1.5
      note: Two minus signs make a plus, one makes a minus.
  format: steps
  prompt: A piece has the size 6. A person has 0.5 in it, and a film has −0.5. What does it add to their spot?
  reference_answer: 6 × 0.5 × −0.5 = −1.5.
  difficulty: 2
- key: back-to-one-piece-2
  concept: singular-value-decomposition
  kind: check
  dimension: application
  solved:
  - Multiply all three.
  parts:
  - kind: number
    ask: How many stars?
    right: 2
    reply: 10 × −0.4 × −0.5 = 2.
    slips:
    - t: -2
      note: Two minus signs make a plus, one makes a minus.
  format: steps
  prompt: A piece has the size 10. A person has −0.4 in it, and a film has −0.5. What does it add to their spot?
  reference_answer: 10 × −0.4 × −0.5 = 2.
  difficulty: 2
  case_of: back-to-one-piece
- key: back-to-one-piece-3
  concept: singular-value-decomposition
  kind: check
  dimension: application
  solved:
  - Multiply all three.
  parts:
  - kind: number
    ask: How many stars?
    right: 1
    reply: 8 × 0.25 × 0.5 = 1.
    slips:
    - t: -1
      note: Two minus signs make a plus, one makes a minus.
  format: steps
  prompt: A piece has the size 8. A person has 0.25 in it, and a film has 0.5. What does it add to their spot?
  reference_answer: 8 × 0.25 × 0.5 = 1.
  difficulty: 2
  case_of: back-to-one-piece
- key: back-to-the-best-k
  concept: least-squares-fit
  kind: check
  dimension: application
  solved:
  - Dot a with b.
  - Divide by a dotted with itself.
  parts:
  - kind: number
    ask: The best k?
    right: 2
    reply: 12 / 6 = 2.
    slips:
    - t: 12
      note: Divide that by 6.
  format: steps
  prompt: Fit b = k × a, with a = [1, 2, 1] and b = [2, 4, 2]. Which k misses least?
  reference_answer: 12 / 6 = 2.
  difficulty: 2
- key: back-to-the-best-k-2
  concept: least-squares-fit
  kind: check
  dimension: application
  solved:
  - Dot a with b.
  - Divide by a dotted with itself.
  parts:
  - kind: number
    ask: The best k?
    right: 1
    reply: 10 / 10 = 1.
    slips:
    - t: 10
      note: Divide that by 10.
  format: steps
  prompt: Fit b = k × a, with a = [3, 1] and b = [2, 4]. Which k misses least?
  reference_answer: 10 / 10 = 1.
  difficulty: 2
  case_of: back-to-the-best-k
- key: back-to-the-best-k-3
  concept: least-squares-fit
  kind: check
  dimension: application
  solved:
  - Dot a with b.
  - Divide by a dotted with itself.
  parts:
  - kind: number
    ask: The best k?
    right: 2
    reply: 4 / 2 = 2.
    slips:
    - t: 4
      note: Divide that by 2.
  format: steps
  prompt: Fit b = k × a, with a = [1, −1] and b = [5, 1]. Which k misses least?
  reference_answer: 4 / 2 = 2.
  difficulty: 2
  case_of: back-to-the-best-k
- key: fill-the-gap
  concept: low-rank-prediction
  kind: check
  dimension: application
  confidence: true
  solved:
  - Measure every rating from the average, 3.
  - 'The person’s number is the best k: film numbers dotted with ratings, divided by film numbers dotted with themselves.'
  - 'Prediction: average + person’s number × film number.'
  parts:
  - kind: number
    ask: What is Omar’s hidden number?
    right: 1
    reply: From the average, the ratings are 1, 2. 5 / 5 = 1.
    slips:
    - t: 2.8
      note: 'Take the average away from the stars first: 1, 2.'
  - kind: number
    ask: A new film has the number −2. How many stars do you predict?
    right: 1
    reply: 3 + 1 × −2 = 1.
    slips:
    - t: -2
      note: That’s measured from the average. Add the 3 again.
  format: steps
  prompt: The films Omar rated have the numbers 1, 2. Omar gave them 4, 5 stars. The average is 3.
  reference_answer: Omar’s number is 1, so the prediction is 3 + 1 × −2 = 1.
  difficulty: 2
- key: fill-the-gap-2
  concept: low-rank-prediction
  kind: check
  dimension: application
  confidence: true
  solved:
  - Measure every rating from the average, 3.
  - 'The person’s number is the best k: film numbers dotted with ratings, divided by film numbers dotted with themselves.'
  - 'Prediction: average + person’s number × film number.'
  parts:
  - kind: number
    ask: What is Lena’s hidden number?
    right: 1
    reply: From the average, the ratings are 2, 0. 2 / 2 = 1.
    slips:
    - t: 4
      note: 'Take the average away from the stars first: 2, 0.'
  - kind: number
    ask: A new film has the number −1. How many stars do you predict?
    right: 2
    reply: 3 + 1 × −1 = 2.
    slips:
    - t: -1
      note: That’s measured from the average. Add the 3 again.
  format: steps
  prompt: The films Lena rated have the numbers 1, 1. Lena gave them 5, 3 stars. The average is 3.
  reference_answer: Lena’s number is 1, so the prediction is 3 + 1 × −1 = 2.
  difficulty: 2
  case_of: fill-the-gap
- key: fill-the-gap-3
  concept: low-rank-prediction
  kind: check
  dimension: application
  confidence: true
  solved:
  - Measure every rating from the average, 3.
  - 'The person’s number is the best k: film numbers dotted with ratings, divided by film numbers dotted with themselves.'
  - 'Prediction: average + person’s number × film number.'
  parts:
  - kind: number
    ask: What is Kai’s hidden number?
    right: -1
    reply: From the average, the ratings are −2, 0. −2 / 2 = −1.
  - kind: number
    ask: A new film has the number −2. How many stars do you predict?
    right: 5
    reply: 3 + −1 × −2 = 5.
    slips:
    - t: 2
      note: That’s measured from the average. Add the 3 again.
  format: steps
  prompt: The films Kai rated have the numbers 1, −1. Kai gave them 1, 3 stars. The average is 3.
  reference_answer: Kai’s number is −1, so the prediction is 3 + −1 × −2 = 5.
  difficulty: 2
  case_of: fill-the-gap
- key: fill-the-gap-4
  concept: low-rank-prediction
  kind: check
  dimension: application
  confidence: true
  solved:
  - Measure every rating from the average, 3.
  - 'The person’s number is the best k: film numbers dotted with ratings, divided by film numbers dotted with themselves.'
  - 'Prediction: average + person’s number × film number.'
  parts:
  - kind: number
    ask: What is Nia’s hidden number?
    right: 0.5
    reply: From the average, the ratings are 1, −1. 4 / 8 = 0.5.
  - kind: number
    ask: A new film has the number 2. How many stars do you predict?
    right: 4
    reply: 3 + 0.5 × 2 = 4.
    slips:
    - t: 1
      note: That’s measured from the average. Add the 3 again.
  format: steps
  prompt: The films Nia rated have the numbers 2, −2. Nia gave them 4, 2 stars. The average is 3.
  reference_answer: Nia’s number is 0.5, so the prediction is 3 + 0.5 × 2 = 4.
  difficulty: 2
  case_of: fill-the-gap
- key: a-gap-is-not-zero
  concept: low-rank-prediction
  kind: check
  dimension: application
  solved:
  - Average only what’s there.
  - Then see what the zeros do.
  parts:
  - kind: number
    ask: What is Omar’s real average?
    right: 4
    reply: 12 / 3 = 4.
    slips:
    - t: 2.4
      note: That counts the films nobody saw. Divide by the number of ratings.
  - kind: number
    ask: And what does a program say that averages all the numbers?
    right: 2.4
    reply: 12 / 5 = 2.4.
  - kind: choice
    ask: What would the model believe?
    right:
    - Omar hated the films they haven’t seen
    wrong:
    - t: Omar hasn’t seen them
      note: A 0 looks like any other number. Nobody told the model.
    - t: Nothing, zeros don’t count
      note: In a sum they add nothing. In an average they pull it down.
    reply: 0 is lower than the worst rating there is.
  format: steps
  prompt: Omar’s ratings are stored as 5, 0, 4, 3, 0. A 0 stands for “not seen yet”.
  reference_answer: The real average is 4. With the zeros it’s 2.4, as if Omar hated everything they haven’t seen.
  difficulty: 2
- key: a-gap-is-not-zero-2
  concept: low-rank-prediction
  kind: check
  dimension: application
  solved:
  - Average only what’s there.
  - Then see what the zeros do.
  parts:
  - kind: number
    ask: What is Lena’s real average?
    right: 3
    reply: 6 / 2 = 3.
    slips:
    - t: 1.5
      note: That counts the films nobody saw. Divide by the number of ratings.
  - kind: number
    ask: And what does a program say that averages all the numbers?
    right: 1.5
    reply: 6 / 4 = 1.5.
  - kind: choice
    ask: What would the model believe?
    right:
    - Lena hated the films they haven’t seen
    wrong:
    - t: Lena hasn’t seen them
      note: A 0 looks like any other number. Nobody told the model.
    - t: Nothing, zeros don’t count
      note: In a sum they add nothing. In an average they pull it down.
    reply: 0 is lower than the worst rating there is.
  format: steps
  prompt: Lena’s ratings are stored as 0, 4, 2, 0. A 0 stands for “not seen yet”.
  reference_answer: The real average is 3. With the zeros it’s 1.5, as if Lena hated everything they haven’t seen.
  difficulty: 2
  case_of: a-gap-is-not-zero
- key: a-gap-is-not-zero-3
  concept: low-rank-prediction
  kind: check
  dimension: application
  solved:
  - Average only what’s there.
  - Then see what the zeros do.
  parts:
  - kind: number
    ask: What is Kai’s real average?
    right: 4
    reply: 12 / 3 = 4.
    slips:
    - t: 2
      note: That counts the films nobody saw. Divide by the number of ratings.
  - kind: number
    ask: And what does a program say that averages all the numbers?
    right: 2
    reply: 12 / 6 = 2.
  - kind: choice
    ask: What would the model believe?
    right:
    - Kai hated the films they haven’t seen
    wrong:
    - t: Kai hasn’t seen them
      note: A 0 looks like any other number. Nobody told the model.
    - t: Nothing, zeros don’t count
      note: In a sum they add nothing. In an average they pull it down.
    reply: 0 is lower than the worst rating there is.
  format: steps
  prompt: Kai’s ratings are stored as 5, 5, 0, 2, 0, 0. A 0 stands for “not seen yet”.
  reference_answer: The real average is 4. With the zeros it’s 2, as if Kai hated everything they haven’t seen.
  difficulty: 2
  case_of: a-gap-is-not-zero
- key: who-can-be-filled
  concept: low-rank-prediction
  kind: check
  dimension: application
  groups:
    It can predict:
    - Rated 6 films, asks about a known film
    - Rated 2 films, asks about a known film
    It only knows the average:
    - Rated nothing yet
    - Asks about a film nobody rated
  replies:
  - piece: Asks about a film nobody rated
    note: The film has no number yet. All that’s left is the average.
  format: sort
  prompt: The model gives each person and each film one hidden number. What can it do here?
  reference_answer: 'Both numbers are needed: the person’s and the film’s. Each comes from ratings.'
  difficulty: 2
- key: who-can-be-filled-2
  concept: low-rank-prediction
  kind: check
  dimension: application
  groups:
    It can predict:
    - Old customer, old product
    It only knows the average:
    - Old customer, product added today
    - Customer who joined a minute ago
  replies:
  - piece: Old customer, product added today
    note: Nobody has bought it yet, so it has no number.
  format: sort
  prompt: A shop fills in its table of customers and products the same way. What can it do here?
  reference_answer: New customers and new products have no numbers yet. This is known as a cold start.
  difficulty: 2
  case_of: who-can-be-filled
- key: who-can-be-filled-3
  concept: low-rank-prediction
  kind: check
  dimension: application
  groups:
    Well:
    - From 40 ratings of all kinds
    Badly:
    - From 1 rating
    - From 40 ratings of the same film series
  replies:
  - piece: From 40 ratings of the same film series
    note: They all ask the same question, like dots bunched in one place.
  format: sort
  prompt: The model gives each person **two** hidden numbers. How well can it find them?
  reference_answer: Two unknowns need at least two ratings, and ratings that differ.
  difficulty: 2
  case_of: who-can-be-filled
- key: filling-claims
  concept: low-rank-prediction
  kind: check
  dimension: application
  solved:
  - 'Write it as: stars = average + person’s number × film’s number.'
  - Try a film with the number 0.
  - One case that breaks it is enough for “not always”.
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Not always
    wrong:
    - t: Yes, always
      note: Look for one case that breaks it.
    reply: It depends on the film.
    inOrder:
    - Yes, always
    - Not always
  - kind: choice
    ask: Which film tells you nothing?
    right:
    - One with the number 0
    wrong:
    - t: One with the number −2
      note: 'It tells you a lot: fans of the other camp will rate it low.'
    - t: One that got 5 stars
      note: The stars are the person’s answer, not the film’s number.
    reply: Whatever the person’s number is, the model says “average”.
  format: steps
  prompt: '**Claim:** one rating is enough to find a person’s hidden number.'
  reference_answer: A film that everybody finds average can’t show how people differ.
  difficulty: 2
- key: filling-claims-2
  concept: low-rank-prediction
  kind: check
  dimension: application
  solved:
  - 'Write it as: stars = average + person’s number × film’s number.'
  - Try a film with the number 0.
  - One case that breaks it is enough for “not always”.
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Not always
    wrong:
    - t: Yes, always
      note: Look for one case that breaks it.
    reply: It misses them a little too.
    inOrder:
    - Yes, always
    - Not always
  - kind: choice
    ask: Why does it miss them?
    right:
    - A few numbers for each person can’t copy every mood
    wrong:
    - t: The known ratings are wrong
      note: They may be fine. People aren’t perfectly regular.
    - t: The computer rounds
      note: Rounding is far smaller than these misses.
    reply: That’s why it’s short, and why it can predict.
  format: steps
  prompt: '**Claim:** the filled-in table repeats the known ratings exactly.'
  reference_answer: 'It’s a least squares fit: more ratings than hidden numbers, so some misses stay.'
  difficulty: 2
  case_of: filling-claims
- key: filling-claims-3
  concept: low-rank-prediction
  kind: check
  dimension: application
  solved:
  - 'Write it as: stars = average + person’s number × film’s number.'
  - Try a film with the number 0.
  - One case that breaks it is enough for “not always”.
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Yes, always
    wrong:
    - t: Not always
      note: Try to break it. You can’t.
    reply: The model sees nothing else of them.
    inOrder:
    - Yes, always
    - Not always
  - kind: choice
    ask: What makes it true?
    right:
    - The person’s number is all that goes in
    wrong:
    - t: They rated the same films
      note: They may have rated completely different ones.
    - t: They have the same average
      note: The average comes from everybody.
    reply: Stars = average + person’s number × film’s number.
  format: steps
  prompt: '**Claim:** two people with the same hidden number get the same predictions.'
  reference_answer: 'That’s the strength and the weakness: people who look alike to the model are treated alike.'
  difficulty: 2
  case_of: filling-claims
- key: the-gap-got-in
  concept: low-rank-prediction
  kind: check
  dimension: application
  code:
  - 'films = np.array([2, -1, 1])      # their hidden numbers'
  - 'stars = np.array([5, 2, 0])       # 0: not seen yet'
  - seen = stars >= 0
  - mine = stars[seen] - 3
  - k = films[seen] @ mine / (films[seen] @ films[seen])
  - 'print((3 + k * films[2]).round(2))   # 3.33'
  solved:
  - Which ratings are real, and which are gaps?
  - Work out the person’s number by hand.
  - Go through the program with the same numbers. Where does it part from yours?
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 3
    miss: The film numbers and the stars are as given. Which line decides what counts as seen?
    reply: 'Line 3 lets the 0 in: 0 >= 0 is true.'
  - kind: fix
    ask: Fix it.
    text: seen = stars {{> 0}}
    tiles:
    - t: '!= 5'
      note: That throws out her best rating and keeps the gap.
    - t: < 6
      note: Every number here is below 6.
    reply: Only the 5 and the 2 are left. k is 1, and the prediction 4.
    typed:
    - seen = stars != 0
    - seen = stars >= 1
    - seen = ~(stars == 0)
    slips:
    - t: seen = stars > 3
      note: That keeps only films she liked.
  - kind: choice
    ask: What did the program believe?
    right:
    - Ana hated the third film
    wrong:
    - t: Ana loved the third film
      note: 0 is as low as it gets.
    - t: The third film doesn’t exist
      note: It does, and it was counted.
    reply: 0 stars is 3 below the average.
  format: steps
  prompt: Ana gave 5 and 2 stars and hasn’t seen the third film. By hand, her number is 1, and the third film should
    get 4. The program says 3.33.
  reference_answer: A gap stored as 0 looks like the worst rating there is. Leave gaps out, or store them as `np.nan`.
  difficulty: 2
- key: the-gap-got-in-2
  concept: low-rank-prediction
  kind: check
  dimension: application
  code:
  - 'films = np.array([2, -1, 1])      # their hidden numbers'
  - 'stars = np.array([5, 2, 0])       # 0: not seen yet'
  - seen = stars > 0
  - mine = stars[seen] - 3
  - k = films[seen] @ mine / (films @ films)
  - 'print((3 + k * films[2]).round(2))   # 3.83'
  solved:
  - Which ratings are real, and which are gaps?
  - Work out the person’s number by hand.
  - Go through the program with the same numbers. Where does it part from yours?
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 5
    miss: 'Line 3 keeps the 5 and the 2, and line 4 measures them from 3. By hand: 5 / 5 = 1. What does line 5 divide
      by?'
    reply: Line 5 divides by 6. That includes the film she hasn’t seen.
  - kind: fix
    ask: Fix it.
    text: k = films[seen] @ mine / ({{films[seen] @ films[seen]}})
    tiles:
    - t: len(films)
      note: That’s 3. The bottom is a dot product, not a count.
    - t: films[seen].sum()
      note: 2 − 1 = 1. The bottom is a dot product, not a sum.
    reply: 5 / 5 = 1, and 3 + 1 × 1 = 4.
    typed:
    - k = np.linalg.lstsq(films[seen][:, None], mine)[0][0]
    - k = np.dot(films[seen], mine) / np.dot(films[seen], films[seen])
    - k = films[seen] @ mine / np.sum(films[seen] ** 2)
    slips:
    - t: k = films @ stars / (films @ films)
      note: Now the gap is back in, and the average is gone.
  - kind: choice
    ask: When would the wrong line do the most harm?
    right:
    - For people with few ratings
    wrong:
    - t: For people who saw everything
      note: Then both bottoms are the same.
    - t: For people who like everything
      note: What they like doesn’t matter here. How much they saw does.
    reply: Then most of the bottom comes from films they never saw.
  format: steps
  prompt: Gaps are left out now, and still the program says 3.83 in place of 4.
  reference_answer: Top and bottom have to skip the same films.
  difficulty: 2
  case_of: the-gap-got-in
- key: filling-recall-1
  concept: low-rank-prediction
  kind: end_check
  stage: recall
  dimension: application
  answer: 0.5
  tolerance: 0.001
  format: numeric
  prompt: A film’s average is 3, and its number is 2. For Ben, the model predicts 4 stars. What’s Ben’s number?
  reference_answer: 3 + Ben’s number × 2 = 4, so it’s 0.5.
  difficulty: 2
- key: filling-recall-2
  concept: low-rank-prediction
  kind: end_check
  stage: recall
  dimension: application
  answer: 3
  tolerance: 0
  format: numeric
  prompt: Ana gave 2 and 4 stars, and hasn’t seen the third film. A program says that Ana’s average is 2. What should
    it say?
  reference_answer: 'The program counted the gap as 0 stars. Leave it out: (2 + 4) / 2 = 3.'
  difficulty: 2
- key: filling-apply-1
  concept: low-rank-prediction
  kind: end_check
  stage: apply
  dimension: application
  answer: 1
  tolerance: 0
  format: numeric
  prompt: The average is 3. A person’s number is −1, and a film’s number is 2. How many stars do you predict?
  reference_answer: 3 + −1 × 2 = 1.
  difficulty: 2
- key: filling-apply-2
  concept: low-rank-prediction
  kind: end_check
  stage: apply
  dimension: application
  answer: 4.5
  tolerance: 0
  format: numeric
  prompt: The average is 3. A person has the two numbers [1, −1], and a film has [0.5, −1]. How many stars do you
    predict?
  reference_answer: 1 × 0.5 + −1 × −1 = 1.5, and 3 + 1.5 = 4.5.
  difficulty: 2
- key: filling-distinguish-1
  concept: low-rank-prediction
  kind: end_check
  stage: distinguish
  dimension: analysis
  groups:
    About the person:
    - Which camp they’re in
    About the film:
    - Which camp it’s for
    About neither:
    - The average of all ratings
  format: sort
  prompt: What does each number tell you?
  reference_answer: The average is the same for all. The two hidden numbers make the difference.
  difficulty: 2
- key: filling-transfer-1
  concept: low-rank-prediction
  kind: end_check
  stage: transfer
  dimension: application
  options:
  - text: Knowledge and attendance, mixed up
    correct: true
  - text: How much the student knows
    note: A good student who was ill twice looks bad.
  - text: How hard the tests were
    note: The zeros have nothing to do with the tests.
  format: choice
  prompt: In a class, some students missed some tests. The teacher fills a missed test with 0 before averaging.
    What does that measure?
  reference_answer: The gaps drown the grades. Leave them out, or estimate them from the other tests.
  difficulty: 3
---
## Warm up {#warm-up}
<!-- locator: Idea 1 -->
<!-- concept: singular-value-decomposition -->
<!-- short -->

<!-- task: back-to-one-piece -->

<!-- task: back-to-the-best-k -->

## What would Ana say? {#fill}
<!-- locator: Idea 2 -->
<!-- concept: low-rank-prediction -->
<!-- short -->

After the average, one piece matters most: action or romance. In it, each film has a number. Crash has 2, June −1 and Chase 1.

Ana gave Crash 5 stars and June 2. The average is 3. **She hasn’t seen Chase.**

<!-- figure: 1 -->

### Find Ana’s number
The model says: stars = 3 + Ana’s number × film’s number. Try a few, and keep the one that misses her two ratings the least.

<!-- figure: 2 -->

### Two ratings, one number
At 1, the model hits both ratings. So Chase gets 3 + 1 × 1 = 4 stars.

Would you promise Ana four stars? Both ratings helped choose the number 1. Neither tests it on a new film. Keep one rating hidden next time and compare your prediction with what she gave.

<!-- figure: 3 -->

<!-- task: fill-the-gap -->

<!-- task: a-gap-is-not-zero -->

### More than one number
One number only tells action fans from romance fans. Give each person two, and each film two. Then multiply the matching ones and add: a dot product.

stars = 3 + [1, −1] · [2, 1] = 3 + 2 − 1 = **4**

<!-- task: who-can-be-filled -->

<!-- task: filling-claims -->

## Put it together {#together}
<!-- locator: Idea 3 -->
<!-- concept: low-rank-prediction -->
<!-- short -->

<!-- task: the-gap-got-in -->

### Tell a friend
A few hidden numbers fill in a whole table, and a gap is unknown, not 0.

Next puzzle: the model predicts a rating that nobody ever gave. **How could you find out whether it’s any good?**

## What would Ana say? {#full-fill}
<!-- locator: Full text -->

Most of a ratings table is empty. The SVD showed that a few pieces can hold most of a full one. A **low-rank** table can be built exactly from a few pieces. A ratings table might only come close. The ratings you see can suggest values for the gaps, but several different tables can fit the same clues.

Say each film has one hidden number, for how much it leans to action, and each person has one too. The model is

stars = average + person’s number × film’s number

Ana’s number comes from her own ratings. Measure them from the average, and it’s the fit with one number that you know: film numbers dotted with her ratings, divided by film numbers dotted with themselves. For Ana that’s 5 / 5 = 1, and Chase gets 3 + 1 × 1 = 4.

But who knows the films’ numbers? The same trick, the other way around. Start with random numbers for the films, fit the people, then fit the films to the people, and go back and forth until nothing changes much. That’s how real recommenders have been built.

**More than one number.** Real models give each person and each film many hidden numbers, not just one. The prediction is the average plus the dot product of the two lists.

**A gap isn’t a 0.** Store “not seen” as 0 stars, and the model believes that everybody hates everything they haven’t seen. Leave gaps out of both sums, top and bottom.

**Check the denominator.** If every film Ana rated has a hidden number of 0, the formula divides by 0. Try Ana’s number as 1 and then 2. Both predict the average on those films, yet Chase would get 4 or 5. Use the average as a fallback until an informative rating arrives.

**No ratings, no number.** For a person or a film without ratings, all you have is the average. This is called a cold start, and it’s why apps ask you for a few favorites first. With one or two ratings, a small pull keeps the number from going wild.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Matrix factorization](https://d2l.ai/chapter_recommender-systems/mf.html) in Dive into Deep Learning by Aston Zhang and others, a free book with code. It builds a movie recommender from the same idea, on real ratings.
