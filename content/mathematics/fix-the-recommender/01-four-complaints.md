---
slug: four-complaints
title: Four complaints before lunch
objectives:
- Find the first wrong step in a program
- Fix four faults that every recommender can have
- Match a complaint to its cause
concepts:
- first-wrong-step
exercises:
- key: back-to-the-average
  concept: principal-components
  kind: check
  dimension: application
  solved:
  - Add them up and divide by 4.
  - Take that away from the one you need.
  parts:
  - kind: number
    ask: What’s the average?
    right: 3
    reply: 12 / 4 = 3.
    slips:
    - t: 12
      note: That’s the sum. Divide by 4.
  - kind: number
    ask: How far from the average is Ben?
    right: -1
    reply: 2 − 3 = −1.
    slips:
    - t: 2
      note: Those are the stars. Take the average away.
    - t: 1
      note: 'Right size, wrong sign: stars minus average.'
  format: steps
  prompt: One film got the stars 5, 2, 4, 1 from Ana, Ben, Cleo and Dev.
  reference_answer: The average is 3, and Ben is −1 from it.
  difficulty: 2
- key: back-to-the-average-2
  concept: principal-components
  kind: check
  dimension: application
  solved:
  - Add them up and divide by 4.
  - Take that away from the one you need.
  parts:
  - kind: number
    ask: What’s the average?
    right: 4
    reply: 16 / 4 = 4.
    slips:
    - t: 16
      note: That’s the sum. Divide by 4.
  - kind: number
    ask: How far from the average is Ana?
    right: -1
    reply: 3 − 4 = −1.
    slips:
    - t: 3
      note: Those are the stars. Take the average away.
    - t: 1
      note: 'Right size, wrong sign: stars minus average.'
  format: steps
  prompt: One film got the stars 3, 5, 4, 4 from Ana, Ben, Cleo and Dev.
  reference_answer: The average is 4, and Ana is −1 from it.
  difficulty: 2
  case_of: back-to-the-average
- key: back-to-the-average-3
  concept: principal-components
  kind: check
  dimension: application
  solved:
  - Add them up and divide by 4.
  - Take that away from the one you need.
  parts:
  - kind: number
    ask: What’s the average?
    right: 2
    reply: 8 / 4 = 2.
    slips:
    - t: 8
      note: That’s the sum. Divide by 4.
  - kind: number
    ask: How far from the average is Cleo?
    right: 2
    reply: 4 − 2 = 2.
    slips:
    - t: 4
      note: Those are the stars. Take the average away.
    - t: -2
      note: 'Right size, wrong sign: stars minus average.'
  format: steps
  prompt: One film got the stars 1, 2, 4, 1 from Ana, Ben, Cleo and Dev.
  reference_answer: The average is 2, and Cleo is 2 from it.
  difficulty: 2
  case_of: back-to-the-average
- key: back-to-hidden-numbers
  concept: low-rank-prediction
  kind: check
  dimension: application
  solved:
  - Multiply the two hidden numbers.
  - Then add the average.
  parts:
  - kind: number
    ask: What do you multiply out to?
    right: -1
    reply: −2 × 0.5 = −1.
  - kind: number
    ask: How many stars is that?
    right: 2
    reply: 3 − 1 = 2.
    slips:
    - t: -1
      note: That’s how far from the average it is. Add the 3.
  format: steps
  prompt: In a small model, stars = 3 + person × film. This person’s number is −2, and the film’s number is 0.5.
  reference_answer: 3 + −2 × 0.5 = 2.
  difficulty: 2
- key: back-to-hidden-numbers-2
  concept: low-rank-prediction
  kind: check
  dimension: application
  solved:
  - Multiply the two hidden numbers.
  - Then add the average.
  parts:
  - kind: number
    ask: What do you multiply out to?
    right: 1.5
    reply: 3 × 0.5 = 1.5.
  - kind: number
    ask: How many stars is that?
    right: 4.5
    reply: 3 + 1.5 = 4.5.
    slips:
    - t: 1.5
      note: That’s how far from the average it is. Add the 3.
  format: steps
  prompt: In a small model, stars = 3 + person × film. This person’s number is 3, and the film’s number is 0.5.
  reference_answer: 3 + 3 × 0.5 = 4.5.
  difficulty: 2
  case_of: back-to-hidden-numbers
- key: back-to-hidden-numbers-3
  concept: low-rank-prediction
  kind: check
  dimension: application
  solved:
  - Multiply the two hidden numbers.
  - Then add the average.
  parts:
  - kind: number
    ask: What do you multiply out to?
    right: 1.5
    reply: −1.5 × −1 = 1.5.
  - kind: number
    ask: How many stars is that?
    right: 4.5
    reply: 3 + 1.5 = 4.5.
    slips:
    - t: 1.5
      note: That’s how far from the average it is. Add the 3.
  format: steps
  prompt: In a small model, stars = 3 + person × film. This person’s number is −1.5, and the film’s number is −1.
  reference_answer: 3 + −1.5 × −1 = 4.5.
  difficulty: 2
  case_of: back-to-hidden-numbers
- key: back-to-stretched-arrows
  concept: eigenvectors-and-eigenvalues
  kind: check
  dimension: application
  solved:
  - Send the arrow through M.
  - Is the result the same arrow, stretched?
  parts:
  - kind: number
    ask: How far across does it land?
    right: 5
    reply: The top row gives 5.
  - kind: choice
    ask: So, is it an eigenvector?
    right:
    - Yes, stretched 5 times
    wrong:
    - t: No, it turned
      note: '[5, 5] lies on the same line.'
    - t: Yes, stretched 6 times
      note: Compare the two arrows, place by place.
    reply: '[1, 1] lands on [5, 5].'
  format: steps
  prompt: '`M = np.array([[4, 1], [2, 3]])`. Is [1, 1] one of its eigenvectors?'
  reference_answer: '[1, 1] lands on [5, 5].'
  difficulty: 2
- key: back-to-stretched-arrows-2
  concept: eigenvectors-and-eigenvalues
  kind: check
  dimension: application
  solved:
  - Send the arrow through M.
  - Is the result the same arrow, stretched?
  parts:
  - kind: number
    ask: How far across does it land?
    right: 4
    reply: The top row gives 4.
  - kind: choice
    ask: So, is it an eigenvector?
    right:
    - No, it turned
    wrong:
    - t: Yes, stretched twice
      note: It lands on [4, 2]. That’s another direction.
    - t: Yes, it stayed put
      note: It lands on [4, 2].
    reply: '[1, 1] lands on [4, 2].'
  format: steps
  prompt: '`M = np.array([[3, 1], [0, 2]])`. Is [1, 1] one of its eigenvectors?'
  reference_answer: '[1, 1] lands on [4, 2].'
  difficulty: 2
  case_of: back-to-stretched-arrows
- key: back-to-stretched-arrows-3
  concept: eigenvectors-and-eigenvalues
  kind: check
  dimension: application
  solved:
  - Send the arrow through M.
  - Is the result the same arrow, stretched?
  parts:
  - kind: number
    ask: How far across does it land?
    right: 3
    reply: The top row gives 3.
  - kind: choice
    ask: So, is it an eigenvector?
    right:
    - Yes, stretched 3 times
    wrong:
    - t: No, it turned
      note: '[3, 3] lies on the same line.'
    - t: Yes, stretched 4 times
      note: Compare the two arrows, place by place.
    reply: '[1, 1] lands on [3, 3].'
  format: steps
  prompt: '`M = np.array([[1, 2], [2, 1]])`. Is [1, 1] one of its eigenvectors?'
  reference_answer: '[1, 1] lands on [3, 3].'
  difficulty: 2
  case_of: back-to-stretched-arrows
- key: one-row-by-hand
  concept: first-wrong-step
  kind: check
  dimension: application
  solved:
  - 'Averages: one for each film.'
  - Take them away.
  - 'Person’s number: what’s left, dotted with the direction.'
  - 'Prediction: the film’s average, plus person × film.'
  parts:
  - kind: number
    ask: What’s the average of Robots?
    right: 3
    reply: (2 + 4 + 3) / 3 = 3.
    slips:
    - t: 9
      note: That’s the sum. Divide by 3 people.
  - kind: number
    ask: How far from it is Ana?
    right: -1
    reply: 2 − 3 = −1. Ana’s whole row is [1, −1, 1, −1].
    slips:
    - t: 1
      note: 'Right size, wrong sign: stars minus average.'
  - kind: number
    ask: What’s Ana’s number?
    right: 2
    reply: '[1, −1, 1, −1] dotted with [0.5, −0.5, 0.5, −0.5] is 2.'
    slips:
    - t: -2
      note: Watch the signs. Minus times minus gives plus.
  - kind: number
    ask: Now work out what the model says for Ana and Drones. Does it match the table?
    right: 1
    reply: 2 − 1 = 1, just like in the table. So every step is right.
    slips:
    - t: -1
      note: That’s how far from the average it is. Add the average.
  format: steps
  prompt: |-
    Stars for Heist, Robots, Chase, Drones:

    - Ana: 5, 2, 4, 1
    - Ben: 3, 4, 2, 3
    - Cleo: 4, 3, 3, 2

    The strongest direction is [0.5, −0.5, 0.5, −0.5].
  reference_answer: 'Ana’s number is 2, and the model gives back what the table says: 1.'
  difficulty: 2
- key: one-row-by-hand-2
  concept: first-wrong-step
  kind: check
  dimension: application
  solved:
  - 'Averages: one for each film.'
  - Take them away.
  - 'Person’s number: what’s left, dotted with the direction.'
  - 'Prediction: the film’s average, plus person × film.'
  parts:
  - kind: number
    ask: What’s the average of Chase?
    right: 2
    reply: (3 + 2 + 1) / 3 = 2.
    slips:
    - t: 6
      note: That’s the sum. Divide by 3 people.
  - kind: number
    ask: How far from it is Cleo?
    right: -1
    reply: 1 − 2 = −1. Cleo’s whole row is [1, 1, −1, −1].
    slips:
    - t: 1
      note: 'Right size, wrong sign: stars minus average.'
  - kind: number
    ask: What’s Cleo’s number?
    right: 2
    reply: '[1, 1, −1, −1] dotted with [0.5, 0.5, −0.5, −0.5] is 2.'
    slips:
    - t: -2
      note: Watch the signs. Minus times minus gives plus.
  - kind: number
    ask: Now work out what the model says for Cleo and Robots. Does it match the table?
    right: 5
    reply: 4 + 1 = 5, just like in the table. So every step is right.
    slips:
    - t: 1
      note: That’s how far from the average it is. Add the average.
  format: steps
  prompt: |-
    Stars for Heist, Robots, Chase, Drones:

    - Ana: 2, 3, 3, 4
    - Ben: 3, 4, 2, 3
    - Cleo: 4, 5, 1, 2

    The strongest direction is [0.5, 0.5, −0.5, −0.5].
  reference_answer: 'Cleo’s number is 2, and the model gives back what the table says: 5.'
  difficulty: 2
  case_of: one-row-by-hand
- key: one-row-by-hand-3
  concept: first-wrong-step
  kind: check
  dimension: application
  solved:
  - 'Averages: one for each film.'
  - Take them away.
  - 'Person’s number: what’s left, dotted with the direction.'
  - 'Prediction: the film’s average, plus person × film.'
  parts:
  - kind: number
    ask: What’s the average of Heist?
    right: 2
    reply: (2 + 3 + 1) / 3 = 2.
    slips:
    - t: 6
      note: That’s the sum. Divide by 3 people.
  - kind: number
    ask: How far from it is Ben?
    right: 1
    reply: 3 − 2 = 1. Ben’s whole row is [1, −1, −1, 1].
    slips:
    - t: -1
      note: 'Right size, wrong sign: stars minus average.'
  - kind: number
    ask: What’s Ben’s number?
    right: -2
    reply: '[1, −1, −1, 1] dotted with [−0.5, 0.5, 0.5, −0.5] is −2.'
    slips:
    - t: 2
      note: Watch the signs. Minus times minus gives plus.
  - kind: number
    ask: Now work out what the model says for Ben and Drones. Does it match the table?
    right: 4
    reply: 3 + 1 = 4, just like in the table. So every step is right.
    slips:
    - t: 1
      note: That’s how far from the average it is. Add the average.
  format: steps
  prompt: |-
    Stars for Heist, Robots, Chase, Drones:

    - Ana: 2, 3, 4, 3
    - Ben: 3, 2, 3, 4
    - Cleo: 1, 4, 5, 2

    The strongest direction is [−0.5, 0.5, 0.5, −0.5].
  reference_answer: 'Ben’s number is −2, and the model gives back what the table says: 4.'
  difficulty: 2
  case_of: one-row-by-hand
- key: popular-is-not-a-taste
  concept: first-wrong-step
  kind: check
  dimension: application
  code:
  - stars = np.array([[5, 2, 4, 1], [3, 4, 2, 3], [4, 3, 3, 2]])
  - 'averages = stars.mean(axis=0)     # [4. 3. 3. 2.]'
  - left = stars - 3
  - U, size, Vt = np.linalg.svd(left)
  - film = Vt[0]
  - 'print(left[2])                    # [ 1  0  0 -1]'
  solved:
  - Work out one number by hand.
  - Follow the program until a line disagrees.
  - Fix that line, and leave the rest alone.
  parts:
  - kind: number
    ask: 'By hand: Cleo gave Heist 4 stars. How far from its average is that?'
    right: 0
    reply: The average of Heist is 4, so Cleo is right on it.
    slips:
    - t: 1
      note: That’s what the program says. What’s the average of Heist alone?
    - t: 4
      note: Those are the stars. Take the average away.
  - kind: line
    ask: Which line is the first wrong step?
    right: 3
    miss: Compare each printed line with your own numbers. Which one treats Cleo as a fan of Heist?
    reply: Heist is popular, and taking 3 from every film leaves that in. Lines 4 and 5 then find it again as a
      taste.
  - kind: fix
    ask: Fix it.
    text: left = stars - {{averages}}
    tiles:
    - t: stars[0]
      note: That compares everybody with Ana.
    - t: stars.mean()
      note: That’s 3 again, one average for the whole table.
    reply: 'Now Cleo’s row is all zeros: no special taste. What’s left shows how people differ.'
    typed:
    - left = stars - stars.mean(axis=0)
    - left = stars - stars.mean(0)
    - left = stars - np.mean(stars, axis=0)
    - left = -averages + stars
    slips:
    - t: left = stars - 4
      note: Right for Heist. Drones has an average of its own.
    - t: left = averages - stars
      note: Right sizes, wrong signs. Liking looks like hating now.
  format: steps
  prompt: |-
    Cleo writes: “I gave Heist the same 4 stars that it gets on average. Why does the app call me a fan of Heist?”

    The rows are Ana, Ben and Cleo. The columns are Heist, Robots, Chase and Drones.
  reference_answer: Every film has its own average. Take that one away, not one number for all.
  difficulty: 3
- key: popular-is-not-a-taste-2
  concept: first-wrong-step
  kind: check
  dimension: application
  code:
  - stars = np.array([[5, 2, 4, 1], [3, 4, 2, 3], [4, 3, 3, 2]])
  - 'averages = stars.max(axis=0)      # [5 4 4 3]'
  - left = stars - averages
  - U, size, Vt = np.linalg.svd(left)
  - film = Vt[0]
  - 'print(left[0])                    # [ 0 -2  0 -2]'
  solved:
  - Work out one number by hand.
  - Follow the program until a line disagrees.
  - Fix that line, and leave the rest alone.
  parts:
  - kind: number
    ask: 'By hand: how far from its average is Ana’s Heist?'
    right: 1
    reply: Ana gave 5, the average is 4, and 5 − 4 = 1.
    slips:
    - t: 0
      note: That’s what the program says. Work the average out yourself.
    - t: 5
      note: Those are the stars. Take the average away.
  - kind: line
    ask: Which line is the first wrong step?
    right: 2
    miss: Line 3 takes away what it gets. Where does the wrong number come from?
    reply: '`max` gives the best rating of each film. Nobody can be above that.'
  - kind: fix
    ask: Fix it.
    text: averages = {{stars.mean(axis=0)}}
    tiles:
    - t: stars.min(axis=0)
      note: Now nobody can be below, and everyone likes everything.
    - t: stars.sum(axis=0)
      note: The totals. Divide by the 3 people.
    reply: '[4, 3, 3, 2]. Now some people are above, and some below.'
    typed:
    - averages = np.mean(stars, axis=0)
    - averages = stars.mean(0)
    - averages = stars.sum(axis=0) / 3
    - averages = stars.sum(axis=0) / len(stars)
    - averages = np.average(stars, axis=0)
    slips:
    - t: averages = stars.mean(axis=1)
      note: 'That’s one average for each person: three numbers for four films.'
    - t: averages = stars.mean()
      note: One average for the whole table. Popular films still stand out.
  format: steps
  prompt: |-
    “The app says that nobody likes anything. Every number is 0 or less!”

    The rows are Ana, Ben and Cleo. The columns are Heist, Robots, Chase and Drones.
  reference_answer: Around an average, some numbers are above and some below. If all have one sign, look there first.
  difficulty: 3
  case_of: popular-is-not-a-taste
- key: popular-is-not-a-taste-3
  concept: first-wrong-step
  kind: check
  dimension: application
  code:
  - stars = np.array([[5, 2, 4, 1], [3, 4, 2, 3], [4, 3, 3, 2]])
  - 'averages = stars.mean(axis=1)     # [3. 3. 3.]'
  - 'left = stars - averages           # stops here'
  - U, size, Vt = np.linalg.svd(left)
  - film = Vt[0]
  solved:
  - Work out one number by hand.
  - Follow the program until a line disagrees.
  - Fix that line, and leave the rest alone.
  parts:
  - kind: number
    ask: 'By hand: how many averages does line 3 need?'
    right: 4
    reply: One for each film, and there are 4 films.
    slips:
    - t: 3
      note: That’s how many people there are. What do you want the average of?
  - kind: line
    ask: Which line is the first wrong step?
    right: 2
    miss: Line 3 is where it stops. Is that where the wrong thing was made?
    reply: It gave one average for each person. Line 3 only noticed.
  - kind: fix
    ask: Fix it.
    text: averages = stars.mean(axis={{0}})
    tiles:
    - t: None
      note: One number for the whole table. It runs, and popular films still stand out.
    - t: '-1'
      note: The last direction, and that’s along the rows again.
    reply: 'Down the columns: [4, 3, 3, 2], one for each film.'
    typed:
    - averages = np.mean(stars, axis=0)
    - averages = stars.mean(0)
    - averages = stars.T.mean(axis=1)
    - averages = stars.sum(axis=0) / 3
    slips:
    - t: averages = stars.mean()
      note: One number for the whole table. It runs, and popular films still stand out.
  format: steps
  prompt: |-
    “The page won’t load!” The program stops in line 3: it can’t take 3 numbers away from rows of 4.

    The rows are Ana, Ben and Cleo. The columns are Heist, Robots, Chase and Drones.
  reference_answer: A program often stops later than the line that’s wrong. Go back to where the number was made.
  difficulty: 3
  case_of: popular-is-not-a-taste
- key: cleo-has-no-special-taste
  concept: first-wrong-step
  kind: check
  dimension: application
  code:
  - stars = np.array([[5, 2, 4, 1], [3, 4, 2, 3], [4, 3, 3, 2]])
  - 'averages = stars.mean(axis=0)     # [4. 3. 3. 2.]'
  - 'left = stars - averages           # Cleo: [0. 0. 0. 0.]'
  - film = np.array([0.5, -0.5, 0.5, -0.5])
  - person = stars @ film
  - 'print(person)                     # [ 3. -1.  1.]'
  solved:
  - Work out one number by hand.
  - Follow the program until a line disagrees.
  - Fix that line, and leave the rest alone.
  parts:
  - kind: number
    ask: 'By hand: what should Cleo’s number be?'
    right: 0
    reply: Nothing is left in Cleo’s row, and zeros dotted with anything give 0.
    slips:
    - t: 1
      note: That’s what the program says. Use what’s left after the averages.
  - kind: line
    ask: Which line is the first wrong step?
    right: 5
    miss: 'Line 3 is right about Cleo: all zeros. Where do the averages come in again?'
    reply: It uses the raw stars, so each film’s average gets counted as taste.
  - kind: fix
    ask: Fix it.
    text: person = {{left}} @ film
    tiles:
    - t: averages
      note: One number for everybody, and it’s about the films.
    - t: left.T
      note: 'The table is on its side now: rows of 3, and `film` has 4 numbers.'
    reply: '[2, −2, 0]: Ana and Ben are opposites, and Cleo is in the middle.'
    typed:
    - person = np.dot(left, film)
    - person = (stars - averages) @ film
    - person = left.dot(film)
    - person = film @ left.T
    slips:
    - t: person = left * film
      note: That only multiplies place by place. Add them up too, with `@`.
  format: steps
  prompt: |-
    Cleo writes: “My stars are exactly the average, for every film. So why does the app say that I have a taste of my own?”

    The rows are Ana, Ben and Cleo. The columns are Heist, Robots, Chase and Drones.
  reference_answer: Once the averages are away, every later step has to use what’s left.
  difficulty: 3
- key: cleo-has-no-special-taste-2
  concept: first-wrong-step
  kind: check
  dimension: application
  code:
  - stars = np.array([[5, 2, 4, 1], [3, 4, 2, 3], [4, 3, 3, 2]])
  - averages = stars.mean(axis=0)
  - left = stars - averages
  - U, size, Vt = np.linalg.svd(left)
  - film = U[:, 0]
  - 'person = left @ film              # stops here'
  solved:
  - Work out one number by hand.
  - Follow the program until a line disagrees.
  - Fix that line, and leave the rest alone.
  parts:
  - kind: number
    ask: 'By hand: how many numbers should `film` have?'
    right: 4
    reply: One for each film.
    slips:
    - t: 3
      note: That’s how many people there are.
  - kind: line
    ask: Which line is the first wrong step?
    right: 5
    miss: Line 6 is where it stops. Which line made a `film` with 3 numbers?
    reply: '`U` is about the 3 people. The films are in `Vt`.'
  - kind: fix
    ask: Fix it.
    text: film = {{Vt[0]}}
    tiles:
    - t: U[0]
      note: Still about the people, and still 3 numbers.
    - t: size
      note: How strong each piece is. That’s 3 numbers too.
    reply: 'The first row of `Vt`: four numbers, one for each film.'
    typed:
    - film = Vt[0, :]
    - film = Vt.T[:, 0]
    slips:
    - t: film = Vt[:, 0]
      note: Four numbers, so it runs. But that’s a column, with one number from each direction.
  format: steps
  prompt: |-
    “The page won’t load!” The program stops in line 6: rows of 4 can’t be dotted with 3 numbers.

    The rows are Ana, Ben and Cleo. The columns are Heist, Robots, Chase and Drones.
  reference_answer: 'Count what you need first: one number for each film, or one for each person?'
  difficulty: 3
  case_of: cleo-has-no-special-taste
- key: cleo-has-no-special-taste-3
  concept: first-wrong-step
  kind: check
  dimension: application
  code:
  - stars = np.array([[5, 2, 4, 1], [3, 4, 2, 3], [4, 3, 3, 2]])
  - 'averages = stars.mean(axis=0)     # [4. 3. 3. 2.]'
  - film = np.array([0.5, -0.5, 0.5, -0.5])
  - 'person = (stars - averages) @ film   # [ 2. -2.  0.]'
  - ana = averages + person[1] * film
  - 'print(ana)                        # [3. 4. 2. 3.]'
  solved:
  - Work out one number by hand.
  - Follow the program until a line disagrees.
  - Fix that line, and leave the rest alone.
  parts:
  - kind: number
    ask: 'By hand: what should the model say for Ana and Heist?'
    right: 5
    reply: 4 + 2 × 0.5 = 5.
    slips:
    - t: 3
      note: That’s what the program says. Which of the three numbers is Ana’s?
  - kind: line
    ask: Which line is the first wrong step?
    right: 5
    miss: 'Line 4 is right: Ana 2, Ben −2, Cleo 0. Which line picks the wrong one?'
    reply: Python counts from 0, so `person[1]` is Ben.
  - kind: fix
    ask: Fix it.
    text: ana = averages + person[{{0}}] * film
    tiles:
    - t: '-1'
      note: That’s the last one, Cleo.
    - t: ':'
      note: All three people at once, against four films.
    reply: '[5, 2, 4, 1]: Ana’s own stars.'
    typed:
    - ana = averages + film * person[0]
    - ana = person[0] * film + averages
    - ana = film * person[0] + averages
    slips:
    - t: ana = averages - person[1] * film
      note: It gives the right stars today, only because Ben is Ana’s exact opposite.
  format: steps
  prompt: |-
    Ana writes: “I love Heist. The app shows me what Ben would like!”

    The rows are Ana, Ben and Cleo. The columns are Heist, Robots, Chase and Drones.
  reference_answer: Check with somebody whose stars you know. A list that’s right for Ben is still wrong for Ana.
  difficulty: 3
  case_of: cleo-has-no-special-taste
- key: watching-together
  concept: first-wrong-step
  kind: check
  dimension: application
  code:
  - 'ana = np.array([5, 2, 4, 1])      # number 2'
  - 'cleo = np.array([4, 3, 3, 2])     # number 0'
  - averages = np.array([4, 3, 3, 2])
  - film = np.array([0.5, -0.5, 0.5, -0.5])
  - pair = ana + cleo
  - 'print((pair - averages) @ film)   # 3.0'
  solved:
  - Work out one number by hand.
  - Follow the program until a line disagrees.
  - Fix that line, and leave the rest alone.
  parts:
  - kind: number
    ask: 'By hand: Ana’s number is 2 and Cleo’s is 0. What’s the number of the two together?'
    right: 1
    reply: 'Halfway between the two: (2 + 0) / 2 = 1.'
    slips:
    - t: 2
      note: That’s the sum. The two together lie halfway.
    - t: 3
      note: That’s what the program says. Can the middle of 2 and 0 be larger than both?
  - kind: line
    ask: Which line is the first wrong step?
    right: 5
    miss: Lines 1 to 4 are right. Which line should give the middle of two people?
    reply: 'It gives the total: 9 stars for Heist. The averages then get taken away only once.'
  - kind: fix
    ask: Fix it.
    text: pair = {{(ana + cleo) / 2}}
    tiles:
    - t: ana + cleo / 2
      note: Only Cleo gets halved. Python divides first.
    - t: (ana + cleo) / 4
      note: There are 4 films, but 2 people.
    reply: '[4.5, 2.5, 3.5, 1.5], and their number is 1.'
    typed:
    - pair = (cleo + ana) / 2
    - pair = 0.5 * (ana + cleo)
    - pair = (ana + cleo) * 0.5
    - pair = ana / 2 + cleo / 2
    - pair = np.mean([ana, cleo], axis=0)
    - pair = np.array([ana, cleo]).mean(axis=0)
    slips:
    - t: pair = np.mean([ana, cleo])
      note: That’s one number for all films. Add `axis=0`.
  format: steps
  prompt: 'Ana and Cleo watch together: “The app says that the two of us have a stronger taste than Ana alone!”'
  reference_answer: The middle of two people can’t lie outside both. If it does, look for a total.
  difficulty: 3
- key: watching-together-2
  concept: first-wrong-step
  kind: check
  dimension: application
  code:
  - ana = np.array([5, 2, 4, 1])
  - cleo = np.array([4, 3, 3, 2])
  - total = np.zeros(4)
  - 'for stars in [ana, cleo]:'
  - '    total = stars'
  - pair = total / 2
  - 'print(pair)                       # [2.  1.5 1.5 1. ]'
  solved:
  - Work out one number by hand.
  - Follow the program until a line disagrees.
  - Fix that line, and leave the rest alone.
  parts:
  - kind: number
    ask: 'By hand: how many stars do the two give Heist, on average?'
    right: 4.5
    reply: (5 + 4) / 2 = 4.5.
    slips:
    - t: 9
      note: That’s the sum. Take half.
    - t: 2
      note: That’s what the program says, and it’s only half of Cleo’s 4.
  - kind: line
    ask: Which line is the first wrong step?
    right: 5
    miss: After the loop, `total` should hold 9 for Heist. It holds 4. Which line loses Ana?
    reply: Each time around, it throws away what was there. Only the last person stays.
  - kind: fix
    ask: Fix it.
    text: '    total = {{total + stars}}'
    tiles:
    - t: stars + stars
      note: Only the last person, twice.
    - t: total * stars
      note: It starts at 0, and 0 times anything stays 0.
    reply: 'First Ana, then Cleo on top: [9, 5, 7, 3].'
    typed:
    - '    total = stars + total'
    - '    total += stars'
    - total = stars + total
    - total += stars
    - total = total + stars
  format: steps
  prompt: 'Ana and Cleo watch together: “The app only listens to one of us!”'
  reference_answer: A running total has to use its old value. Print it after each time around.
  difficulty: 3
  case_of: watching-together
- key: watching-together-3
  concept: first-wrong-step
  kind: check
  dimension: application
  code:
  - ana, ben = np.array([5, 2, 4, 1]), np.array([3, 4, 2, 3])
  - cleo = np.array([4, 3, 3, 2])
  - averages = np.array([4, 3, 3, 2])
  - film = np.array([0.5, -0.5, 0.5, -0.5])
  - club = (ana + ben + cleo) / 2
  - 'print((club - averages) @ film)   # 0.5'
  solved:
  - Work out one number by hand.
  - Follow the program until a line disagrees.
  - Fix that line, and leave the rest alone.
  parts:
  - kind: number
    ask: 'By hand: their numbers are 2, −2 and 0. What’s the number of the club?'
    right: 0
    reply: (2 − 2 + 0) / 3 = 0.
    slips:
    - t: 0.5
      note: That’s what the program says. Take the average of the three numbers.
  - kind: line
    ask: Which line is the first wrong step?
    right: 5
    miss: Lines 1 to 4 are right. Which line should give the middle of three people?
    reply: It worked for two people. Now there are three, and it still divides by 2.
  - kind: fix
    ask: Fix it.
    text: club = (ana + ben + cleo) / {{3}}
    tiles:
    - t: '4'
      note: That’s how many films there are.
    - t: '6'
      note: Then everything comes out too small, and the number isn’t 0 either.
    reply: '[4, 3, 3, 2], the averages exactly. So their number is 0.'
    typed:
    - club = np.mean([ana, ben, cleo], axis=0)
    - club = np.array([ana, ben, cleo]).mean(axis=0)
    - club = sum([ana, ben, cleo]) / 3
    slips:
    - t: club = averages
      note: That’s what comes out today. Another club will have other stars.
  format: steps
  prompt: 'Ben (number −2) joins Ana and Cleo. The three of them write: “We’re right in the middle of all tastes,
    and the app sees a taste in us!”'
  reference_answer: A number that somebody typed in was right once. `np.mean` counts by itself.
  difficulty: 3
  case_of: watching-together
- key: endless-best-answers
  concept: first-wrong-step
  kind: check
  dimension: application
  code:
  - ones = np.array([1, 1, 1, 1])
  - 'action = np.array([60, 30, 45, 10])   # percent of the film'
  - rest = 100 - action
  - A = np.column_stack([ones, action, rest])
  - 'print(np.linalg.matrix_rank(A))   # 2'
  solved:
  - Work out one number by hand.
  - Follow the program until a line disagrees.
  - Fix that line, and leave the rest alone.
  parts:
  - kind: number
    ask: 'By hand: 35 percent of a film is action. What does its `rest` column say?'
    right: 65
    reply: 100 − 35 = 65. You didn’t have to watch the film.
  - kind: choice
    ask: So why are there endless best answers?
    right:
    - One column can be worked out from the others
    wrong:
    - t: There are fewer films than columns
      note: There are 4 films and 3 columns.
    - t: All of these films are the same length
      note: Length isn’t even in the table.
    reply: Action and rest always add up to 100. Make both worth 1 star more, take 100 stars off for every film,
      and nothing changes.
  - kind: fix
    ask: Fix it.
    text: A = np.column_stack([ones, {{action}}])
    tiles:
    - t: action, 2 * rest
      note: Stretching a column doesn’t make it say something new.
    - t: action, action
      note: The same column twice. The second one says nothing new.
    reply: Two columns, and both say something new.
    typed:
    - A = np.column_stack([ones, rest])
    - A = np.column_stack([action, ones])
    - A = np.column_stack([rest, ones])
    - A = np.column_stack([action, rest])
    - A = np.column_stack([rest, action])
    slips:
    - t: A = np.column_stack([ones, action, rest, rest])
      note: One more column that says nothing new.
  format: steps
  prompt: |-
    New films have no stars yet, so the app guesses from facts about old films. It needs **one** best answer, and finds endless ones: the rank of `A` is 2, with 3 columns.

    What’s the cause here?
  reference_answer: Drop a column that the others already say.
  difficulty: 3
- key: endless-best-answers-2
  concept: first-wrong-step
  kind: check
  dimension: application
  code:
  - table = np.array([[1, 90, 5], [1, 120, 2],
  - '                  [1, 100, 1], [1, 150, 3]])'
  - A = table[:2]
  - 'print(np.linalg.matrix_rank(A))   # 2'
  solved:
  - Work out one number by hand.
  - Follow the program until a line disagrees.
  - Fix that line, and leave the rest alone.
  parts:
  - kind: number
    ask: 'By hand: how many films end up in `A`?'
    right: 2
    reply: '`[:2]` takes the first two rows.'
    slips:
    - t: 4
      note: That’s how many there are in the table. What does `[:2]` keep?
  - kind: choice
    ask: So why are there endless best answers?
    right:
    - There are fewer films than columns
    wrong:
    - t: Two films are the same
      note: One has 90 minutes and action 5, the other 120 and 2.
    - t: All of these films are the same length
      note: One is 90 minutes long, the other 120.
    reply: Two films give two equations, for three unknowns.
  - kind: fix
    ask: Fix it.
    text: A = {{table}}
    tiles:
    - t: table[:, :2]
      note: It runs, and it threw away action. That column was fine.
    - t: table[:1]
      note: One film is even less.
    reply: All four films, and the rank is 3.
    typed:
    - A = table[:]
    - A = table[:4]
    - A = table[:3]
    - A = table[0:4]
    slips:
    - t: A = table[2:]
      note: The other two films. That’s still two.
  format: steps
  prompt: |-
    New films have no stars yet, so the app guesses from facts about old films. It needs **one** best answer, and finds endless ones: the rank of `A` is 2, with 3 columns.

    The columns are ones, minutes and action. What’s the cause here?
  reference_answer: Here every column is honest. There are just too few films to tell them apart.
  difficulty: 3
  case_of: endless-best-answers
- key: endless-best-answers-3
  concept: first-wrong-step
  kind: check
  dimension: application
  code:
  - table = np.array([[1, 90, 5], [1, 90, 2],
  - '                  [1, 90, 1], [1, 150, 3]])'
  - A = table[:3]
  - 'print(np.linalg.matrix_rank(A))   # 2'
  solved:
  - Work out one number by hand.
  - Follow the program until a line disagrees.
  - Fix that line, and leave the rest alone.
  parts:
  - kind: number
    ask: 'By hand: 90 times which number in the first column gives the minutes, for the films in `A`?'
    right: 1
    reply: Every film in `A` has 90 minutes, so the minutes are 90 × the ones.
  - kind: choice
    ask: So why are there endless best answers?
    right:
    - All of these films are the same length
    wrong:
    - t: There are fewer films than columns
      note: There are 3 films and 3 columns.
    - t: Two films are the same
      note: 'Look at the action: 5, 2 and 1.'
    reply: Is a film good because it’s 90 minutes long, or are all films a bit good? These three can’t tell.
  - kind: fix
    ask: Fix it.
    text: A = {{table}}
    tiles:
    - t: table[:2]
      note: Fewer films, and all of them still 90 minutes long.
    - t: 3 * table[:3]
      note: Larger numbers, but the minutes are still 90 × the first column.
    reply: Now one film has 150 minutes, and the rank is 3.
    typed:
    - A = table[:]
    - A = table[:4]
    - A = table[1:]
    - A = table[0:4]
    slips:
    - t: A = table[:, [0, 2]]
      note: That gives one best answer too, without the minutes. But a film with another length is right there.
  format: steps
  prompt: |-
    New films have no stars yet, so the app guesses from facts about old films. It needs **one** best answer, and finds endless ones: the rank of `A` is 2, with 3 columns.

    The columns are ones, minutes and action. What’s the cause here?
  reference_answer: A column that never changes says no more than the ones do.
  difficulty: 3
  case_of: endless-best-answers
- key: which-sign-which-cause
  concept: first-wrong-step
  kind: check
  dimension: application
  groups:
    The averages are still in:
    - Fans and haters of action get the same list
    - All four numbers of the strongest direction are 0.5
    There are endless best answers:
    - 'The program stops: “Singular matrix”'
    - Each visit gives another reason for the same film
    A total was used as an average:
    - Two people together get a stronger taste than either of them
  replies:
  - piece: Each visit gives another reason for the same film
    note: With endless best answers, a tiny change moves you from one to the next.
  - piece: All four numbers of the strongest direction are 0.5
    note: 'It treats all films the same: everybody watches films.'
  format: sort
  prompt: Match each sign to its cause.
  reference_answer: 'One list for all: averages. No single best answer: a column too many, or a film too few. Outside
    of both: a total.'
  difficulty: 2
- key: which-sign-which-cause-2
  concept: first-wrong-step
  kind: check
  dimension: application
  groups:
    The averages are still in:
    - Somebody who rates like everyone else gets a taste of their own
    The averages never came back:
    - All predictions lie between −2 and 2
    - The best film for Ana gets 1 star
    The wrong row was read:
    - Ana gets Ben’s list, and Ben gets Cleo’s
  replies:
  - piece: The best film for Ana gets 1 star
    note: It’s 1 above its average. Add the average, and it makes sense.
  - piece: Ana gets Ben’s list, and Ben gets Cleo’s
    note: Everyone is off by one place.
  format: sort
  prompt: Match each sign to its cause.
  reference_answer: 'Ask what the number should look like: how large, which sign, whose.'
  difficulty: 2
  case_of: which-sign-which-cause
- key: which-sign-which-cause-3
  concept: first-wrong-step
  kind: check
  dimension: application
  groups:
    Counted from people, not films:
    - '`film` has 3 numbers, for 3 people and 4 films'
    - There are as many averages as people
    A total was used as an average:
    - Three friends give a film 12 stars
    There are endless best answers:
    - Minutes count for a film, and hours against it
    - The rank is 2, with 3 columns
  replies:
  - piece: Minutes count for a film, and hours against it
    note: They say the same thing, so the two can cancel in endless ways.
  - piece: There are as many averages as people
    note: You need one for each film.
  format: sort
  prompt: Match each sign to its cause.
  reference_answer: 'Count first: how many numbers should there be?'
  difficulty: 2
  case_of: which-sign-which-cause
- key: what-has-to-run-again
  concept: first-wrong-step
  kind: check
  dimension: application
  groups:
    Keep it:
    - The loaded stars
    Work it out again:
    - The table without averages
    - The directions
    - The predictions
  replies:
  - piece: The directions
    note: They came from the wrong table, even though step 3 has no mistake.
  format: sort
  prompt: Every step works with what the steps before it hand on. Step 1 loads the stars. Step 2 takes the averages
    away. Step 3 finds the directions. Step 4 predicts. The fault was in step 2, and it’s fixed. What can you keep?
  reference_answer: Everything after the fault came from wrong numbers. What came before it is fine.
  difficulty: 2
- key: what-has-to-run-again-2
  concept: first-wrong-step
  kind: check
  dimension: application
  groups:
    Keep it:
    - The loaded tastes
    - The pair’s taste
    Work it out again:
    - The scores
    - The sorted list
  replies:
  - piece: The sorted list
    note: It was sorted correctly, by wrong scores.
  format: sort
  prompt: Every step works with what the steps before it hand on. Step 1 loads tastes and films. Step 2 finds the
    middle of a pair’s tastes. Step 3 scores each film for the pair. Step 4 sorts the scores. Only step 3 had a
    fault, and it’s fixed. What can you keep?
  reference_answer: Step 4 did its job, on numbers that were wrong. So it has to run again.
  difficulty: 2
  case_of: what-has-to-run-again
- key: what-has-to-run-again-3
  concept: first-wrong-step
  kind: check
  dimension: application
  groups:
    Keep it:
    - The loaded stars
    - The count
    Work it out again:
    - The films’ numbers
    - The people’s numbers
  replies:
  - piece: The count
    note: It comes last, but it only used step 1.
  format: sort
  prompt: Every step works with what the steps before it hand on. Step 1 loads the stars. Step 2 finds a number
    for each film. Step 3 finds a number for each person, from step 2. Step 4 counts how many stars were loaded
    in step 1. Step 2 had a fault. What can you keep?
  reference_answer: Ask what a result was made from, not when it was made.
  difficulty: 2
  case_of: what-has-to-run-again
- key: wrong-step-recall-1
  concept: first-wrong-step
  kind: end_check
  stage: recall
  dimension: application
  groups:
    Run again:
    - Step 4
    - Step 5
    Keep:
    - Step 1
    - Step 2
  format: sort
  prompt: A program has five steps. By hand, you find that step 3 is the first wrong one, and you repair it. Which other steps have to run again?
  reference_answer: Steps 1 and 2 never saw the mistake. Everything after step 3 was built on it.
  difficulty: 2
- key: wrong-step-apply-1
  concept: first-wrong-step
  kind: end_check
  stage: apply
  dimension: application
  answer: 4
  tolerance: 0
  format: numeric
  prompt: A program has 8 steps. The start is right, and what comes out after step 8 is wrong. You may print the
    result of **one** step and compare it by hand. After which step does that tell you the most?
  reference_answer: It cuts the search in half. If step 4 is right, the fault is in 5 to 8, and if not, in 1 to
    4.
  difficulty: 3
- key: wrong-step-distinguish-1
  concept: first-wrong-step
  kind: end_check
  stage: distinguish
  dimension: analysis
  groups:
    Stops with an error:
    - 3 averages taken from rows of 4 films
    - Rows of 4 dotted with 3 numbers
    Quietly wrong:
    - 3 taken from every film, not its own average
    - Ben’s number used for Ana
    - A total used as an average
  replies:
  - piece: Ben’s number used for Ana
    note: One number is as good as another for the program.
  format: sort
  prompt: Which of these stop with an error, and which quietly give wrong numbers?
  reference_answer: A program only notices when the sizes don’t fit. For the rest you need an example whose answer
    you know.
  difficulty: 2
- key: wrong-step-transfer-1
  concept: first-wrong-step
  kind: end_check
  stage: transfer
  dimension: application
  options:
  - text: On the way from Lyon to Nice
    correct: true
  - text: At your door
    note: It was already late in Nice.
  - text: In Paris
    note: It left on time, and was still on time in Lyon.
  format: choice
  prompt: A parcel comes a day late. It was on time in Paris on Monday and in Lyon on Tuesday. In Nice, and at your
    door, it was a day late. Where do you ask first?
  reference_answer: Look between the last place where all was well and the first where it wasn’t.
  difficulty: 1
- key: wrong-step-connect-1
  concept: first-wrong-step
  kind: end_check
  stage: connect
  dimension: synthesis
  code: true
  lines:
  - by_hand = np.array([3, 6, 12, 10])
  - program = np.array([3, 8, 16, 14])
  - wrong = np.flatnonzero(by_hand != program)
  - first = wrong[-1]
  wrong: 3
  fix: first = wrong[0]
  decoys:
  - first = np.argmax(np.abs(by_hand - program))
  - first = len(wrong)
  replies:
  - piece: first = np.argmax(np.abs(by_hand - program))
    note: That finds the largest gap, at place 2. A mistake can grow on its way.
  - piece: first = len(wrong)
    note: That counts the wrong steps. It doesn’t say where they start.
  format: fix
  prompt: This compares a program’s steps with yours. It should name the first place that went wrong, counting from 0. It says 3.
  reference_answer: Places 1, 2 and 3 differ. Place 1 is the cause, and the others were built on it.
  difficulty: 3
---
## Warm up {#warm-up}
<!-- locator: Idea 1 -->
<!-- concept: principal-components -->
<!-- short -->

<!-- task: back-to-the-average -->

<!-- task: back-to-hidden-numbers -->

<!-- task: back-to-stretched-arrows -->

## Four complaints {#first-wrong-step}
<!-- locator: Idea 2 -->
<!-- concept: first-wrong-step -->
<!-- short -->

CineMatch’s new recommender opened at nine. By noon there are four complaints, and it’s your job to fix them.

It works in steps, and each step uses what the last one left. The strongest direction is what you called the main direction in PCA: the first row of `Vt`.

<!-- figure: 1 -->

<!-- task: one-row-by-hand -->

### One wrong step
Now you know what every step should give. Here’s what one wrong step does to a tiny program: start with 3, add 2, times 10, minus 1. That should give 49.

<!-- figure: 2 -->

<!-- task: popular-is-not-a-taste -->

<!-- task: cleo-has-no-special-taste -->

<!-- task: watching-together -->

<!-- task: endless-best-answers -->

## Put it together {#together}
<!-- locator: Idea 3 -->
<!-- concept: first-wrong-step -->
<!-- short -->

<!-- task: which-sign-which-cause -->

<!-- task: what-has-to-run-again -->

### Tell a friend
Work a tiny example out by hand, and find the first step that disagrees. Fix that one, and run the rest again.

Next: the recommender works. Now it has to say how many stars you’d give a film **you’ve never seen**, and you have to show how far to trust it.

## The first wrong step {#full-first-wrong-step}
<!-- locator: Full text -->

A recommender is a chain. It takes each film’s average away, looks for the strongest direction, gives each person a number and predicts stars. A complaint always arrives at the end of the chain, and the cause is usually somewhere before.

So work through it in this order:

1. **Make it tiny.** Three people and four films are enough. You can do those by hand.
2. **Compare step by step.** Print what each step hands on, next to your own number.
3. **Stop at the first difference.** That step holds the fault. The steps after it may be perfect. If a line stops with an error, ask where its numbers were made: that’s often earlier.
4. **Fix it, and run everything after it again.** What came before is still good.

Four faults to look for in a program like this:

- **Averages left in.** Popular films look like a taste. Take each film’s own average away, use what’s left in every later step, and put the average back when you predict.
- **People and films mixed up.** Count what you need: one number for each film, or one for each person? In `np.linalg.svd`, each column of `U` has one number for each person, and each row of `Vt` has one number for each film.
- **A total in place of an average.** The middle of two people lies between them. If it lies outside both, something didn’t get divided.
- **Endless best answers.** Check whether the rank is smaller than the number of columns. A constant column of ones can be useful as a baseline. Two copies of it leave you free to add 1 to one weight and subtract 1 from the other without changing any prediction.

Most of these never stop with an error. That’s why you need one small example whose answer you already know.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Principal component analysis](https://understandinglinearalgebra.org/sec-pca.html) in Understanding Linear Algebra by David Austin, a free textbook. It takes the averages away first, step by step.
