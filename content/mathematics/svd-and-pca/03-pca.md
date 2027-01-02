---
slug: pca
title: 'PCA: keep the widest direction'
objectives:
- Find the direction in which people differ the most
- Say how much one number for each person keeps
- Take care of the average and the units first
concepts:
- principal-components
exercises:
- key: measure-from-the-middle
  concept: principal-components
  kind: check
  dimension: application
  solved:
  - Average each column.
  - Take the averages away from every row.
  - Which way do the rows spread now?
  parts:
  - kind: choice
    ask: What’s the average person?
    right:
    - '[3, 2]'
    wrong:
    - t: '[9, 6]'
      note: That’s the sum. Divide by 3.
    - t: '[5, 1]'
      note: That’s the first person.
    reply: Add up each column and divide by 3.
  - kind: choice
    ask: What is the first person, measured from the average?
    right:
    - '[2, −1]'
    wrong:
    - t: '[5, 1]'
      note: Take the average away.
    - t: '[8, 3]'
      note: That adds the average.
    reply: '[5, 1] − [3, 2] = [2, −1].'
  - kind: choice
    ask: Along which direction do the three spread the most?
    right:
    - '[2, −1]'
    wrong:
    - t: '[3, 2]'
      note: That’s where the average is, not where people differ.
    - t: '[1, 2]'
      note: That crosses it at a right angle. Nobody differs that way.
    reply: '[2, −1], [0, 0] and [−2, 1] all lie on that line.'
  format: steps
  prompt: 'Three people rated an action film and a romance: [5, 1], [3, 2], [1, 3].'
  reference_answer: Measured from the average [3, 2], they’re [2, −1], [0, 0], [−2, 1]. [2, −1], [0, 0] and [−2,
    1] all lie on that line.
  difficulty: 2
- key: measure-from-the-middle-2
  concept: principal-components
  kind: check
  dimension: application
  solved:
  - Average each column.
  - Take the averages away from every row.
  - Which way do the rows spread now?
  parts:
  - kind: choice
    ask: What’s the average person?
    right:
    - '[3, 3]'
    wrong:
    - t: '[9, 9]'
      note: That’s the sum. Divide by 3.
    - t: '[4, 1]'
      note: That’s the first person.
    reply: Add up each column and divide by 3.
  - kind: choice
    ask: What is the first person, measured from the average?
    right:
    - '[1, −2]'
    wrong:
    - t: '[4, 1]'
      note: Take the average away.
    - t: '[7, 4]'
      note: That adds the average.
    reply: '[4, 1] − [3, 3] = [1, −2].'
  - kind: choice
    ask: Along which direction do the three spread the most?
    right:
    - '[1, −2]'
    wrong:
    - t: '[3, 3]'
      note: That’s where the average is, not where people differ.
    - t: '[2, 1]'
      note: That crosses it at a right angle. Nobody differs that way.
    reply: '[1, −2], [0, 0] and [−1, 2] all lie on that line.'
  format: steps
  prompt: 'Three people rated an action film and a romance: [4, 1], [3, 3], [2, 5].'
  reference_answer: Measured from the average [3, 3], they’re [1, −2], [0, 0], [−1, 2]. [1, −2], [0, 0] and [−1,
    2] all lie on that line.
  difficulty: 2
  case_of: measure-from-the-middle
- key: measure-from-the-middle-3
  concept: principal-components
  kind: check
  dimension: application
  solved:
  - Average each column.
  - Take the averages away from every row.
  - Which way do the rows spread now?
  parts:
  - kind: choice
    ask: What’s the average person?
    right:
    - '[3, 4]'
    wrong:
    - t: '[9, 12]'
      note: That’s the sum. Divide by 3.
    - t: '[4, 5]'
      note: That’s the first person.
    reply: Add up each column and divide by 3.
  - kind: choice
    ask: What is the first person, measured from the average?
    right:
    - '[1, 1]'
    wrong:
    - t: '[4, 5]'
      note: Take the average away.
    - t: '[7, 9]'
      note: That adds the average.
    reply: '[4, 5] − [3, 4] = [1, 1].'
  - kind: choice
    ask: Along which direction do the three spread the most?
    right:
    - '[1, 1]'
    wrong:
    - t: '[3, 4]'
      note: That’s where the average is, not where people differ.
    - t: '[1, −1]'
      note: That crosses it at a right angle. Nobody differs that way.
    reply: '[1, 1], [−1, −1] and [0, 0] all lie on that line.'
  format: steps
  prompt: 'Three people rated an action film and a romance: [4, 5], [2, 3], [3, 4].'
  reference_answer: Measured from the average [3, 4], they’re [1, 1], [−1, −1], [0, 0]. [1, 1], [−1, −1] and [0,
    0] all lie on that line.
  difficulty: 2
  case_of: measure-from-the-middle
- key: which-direction-keeps-more
  concept: principal-components
  kind: check
  dimension: application
  plane:
    x: [-4, 4]
    y: [-4, 4]
    names:
    - action
    - romance
    stars:
    - at: [2, 1]
    - at: [1, 2]
    - at: [-3, -3]
  solved:
  - 'For each dot: dot it with the direction, square that, divide by the direction dotted with itself.'
  - 'Add them up: that’s what the direction keeps.'
  - The rest is lost.
  parts:
  - kind: number
    ask: How much of that does [1, 1] keep?
    right: 27
    reply: 'The shadows, squared: 4.5 + 4.5 + 18 = 27.'
  - kind: number
    ask: And [1, 0]?
    right: 14
    reply: 'The shadows, squared: 4 + 1 + 9 = 14.'
  - kind: choice
    ask: If you may keep one number for each dot, which direction do you take?
    right:
    - '[1, 1]'
    wrong:
    - t: '[1, 0]'
      note: It loses 14.
    - t: Either one
      note: They keep different amounts.
    reply: It loses only 1.
  format: steps
  prompt: 'Three dots, already measured from the average: [2, 1], [1, 2], [−3, −3]. All their squared lengths add
    up to 28.'
  reference_answer: '[1, 1] keeps 27 of 28, and [1, 0] keeps 14. Keep [1, 1].'
  difficulty: 2
- key: which-direction-keeps-more-2
  concept: principal-components
  kind: check
  dimension: application
  plane:
    x: [-4, 4]
    y: [-4, 4]
    names:
    - action
    - romance
    stars:
    - at: [3, -1]
    - at: [-1, 1]
    - at: [-2, 0]
  solved:
  - 'For each dot: dot it with the direction, square that, divide by the direction dotted with itself.'
  - 'Add them up: that’s what the direction keeps.'
  - The rest is lost.
  parts:
  - kind: number
    ask: How much of that does [0, 1] keep?
    right: 2
    reply: 'The shadows, squared: 1 + 1 + 0 = 2.'
  - kind: number
    ask: And [1, 0]?
    right: 14
    reply: 'The shadows, squared: 9 + 1 + 4 = 14.'
  - kind: choice
    ask: If you may keep one number for each dot, which direction do you take?
    right:
    - '[1, 0]'
    wrong:
    - t: '[0, 1]'
      note: It loses 14.
    - t: Either one
      note: They keep different amounts.
    reply: It loses only 2.
  format: steps
  prompt: 'Three dots, already measured from the average: [3, −1], [−1, 1], [−2, 0]. All their squared lengths add
    up to 16.'
  reference_answer: '[0, 1] keeps 2 of 16, and [1, 0] keeps 14. Keep [1, 0].'
  difficulty: 2
  case_of: which-direction-keeps-more
- key: which-direction-keeps-more-3
  concept: principal-components
  kind: check
  dimension: application
  plane:
    x: [-4, 4]
    y: [-4, 4]
    names:
    - action
    - romance
    stars:
    - at: [1, -3]
    - at: [-2, 2]
    - at: [1, 1]
  solved:
  - 'For each dot: dot it with the direction, square that, divide by the direction dotted with itself.'
  - 'Add them up: that’s what the direction keeps.'
  - The rest is lost.
  parts:
  - kind: number
    ask: How much of that does [1, 0] keep?
    right: 6
    reply: 'The shadows, squared: 1 + 4 + 1 = 6.'
  - kind: number
    ask: And [1, −1]?
    right: 16
    reply: 'The shadows, squared: 8 + 8 + 0 = 16.'
  - kind: choice
    ask: If you may keep one number for each dot, which direction do you take?
    right:
    - '[1, −1]'
    wrong:
    - t: '[1, 0]'
      note: It loses 14.
    - t: Either one
      note: They keep different amounts.
    reply: It loses only 4.
  format: steps
  prompt: 'Three dots, already measured from the average: [1, −3], [−2, 2], [1, 1]. All their squared lengths add
    up to 20.'
  reference_answer: '[1, 0] keeps 6 of 20, and [1, −1] keeps 16. Keep [1, −1].'
  difficulty: 2
  case_of: which-direction-keeps-more
- key: pca-claims
  concept: principal-components
  kind: check
  dimension: application
  solved:
  - What does the direction with the most spread depend on?
  - Change the unit of one column.
  - One case that breaks it is enough for “not always”.
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Not always
    wrong:
    - t: Yes, always
      note: Look for one case that breaks it.
    reply: It shows what varies most in the numbers.
    inOrder:
    - Yes, always
    - Not always
  - kind: choice
    ask: What could win for a silly reason?
    right:
    - Runtime, measured in seconds
    wrong:
    - t: Stars, measured from 1 to 5
      note: They differ by 4 at most, so they don’t push others aside.
    - t: A column where all are equal
      note: It doesn’t spread at all, so it can’t win.
    reply: Films differ by thousands of seconds, and stars by 4 at most.
  format: steps
  prompt: '**Claim:** the first component shows what matters most to people.'
  reference_answer: Bring the columns to the same scale first, for example by dividing each one by its typical distance
    from the average.
  difficulty: 2
- key: pca-claims-2
  concept: principal-components
  kind: check
  dimension: application
  solved:
  - What does the direction with the most spread depend on?
  - Change the unit of one column.
  - One case that breaks it is enough for “not always”.
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Yes, always
    wrong:
    - t: Not always
      note: Try to break it. You can’t.
    reply: Always.
    inOrder:
    - Yes, always
    - Not always
  - kind: choice
    ask: What makes it true?
    right:
    - They’re the crossed directions of a symmetric matrix
    wrong:
    - t: There are only two directions in the plane
      note: Slanted pairs exist as well. These two are crossed.
    - t: The average was taken away
      note: That puts the dots around the middle. The right angle comes from the symmetry.
    reply: Centered data `X` gives `X.T @ X`, and that’s the same after a flip.
  format: steps
  prompt: '**Claim:** the second component crosses the first at a right angle.'
  reference_answer: Principal components are the crossed directions of `X.T @ X`, sorted by how much they keep.
  difficulty: 2
  case_of: pca-claims
- key: pca-claims-3
  concept: principal-components
  kind: check
  dimension: application
  solved:
  - What does the direction with the most spread depend on?
  - Change the unit of one column.
  - One case that breaks it is enough for “not always”.
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Not always
    wrong:
    - t: Yes, always
      note: Look for one case that breaks it.
    reply: Whatever direction you take, half is lost.
    inOrder:
    - Yes, always
    - Not always
  - kind: choice
    ask: What can PCA find?
    right:
    - Straight patterns only
    wrong:
    - t: Any pattern, given enough data
      note: More dots on the circle don’t make it straight.
    - t: Only patterns with whole numbers
      note: The numbers don’t matter. The shape does.
    reply: A circle is one simple rule, and no line can hold it.
  format: steps
  prompt: '**Claim:** one straight direction can describe dots that are spread evenly around a circle.'
  reference_answer: PCA looks along straight lines. A curve can slip past it.
  difficulty: 2
  case_of: pca-claims
- key: the-middle-got-in-the-way
  concept: principal-components
  kind: check
  dimension: application
  code:
  - 'X = np.array([[5, 4], [3, 3], [1, 2]])   # stars'
  - U, S, Vt = np.linalg.svd(X)
  - top = Vt[0]
  - 'print(np.abs(top).round(2))   # [0.74 0.67]'
  solved:
  - What does one row stand for, and what one column?
  - Is the middle of the dots at [0, 0]?
  - Compare the direction with a sketch of the dots.
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 2
    miss: Line 1 is the data, and line 3 takes the right row. What does line 2 get to see?
    reply: Line 2 splits the raw stars. All of them are far from [0, 0], so the largest piece points at the average.
  - kind: fix
    ask: Fix it.
    text: U, S, Vt = np.linalg.svd(X - {{X.mean(axis=0)}})
    tiles:
    - t: X.mean(axis=1)
      note: That’s one average for each person, and the shapes don’t fit.
    - t: '1'
      note: That takes 1 from every number. The middle is at [3, 3], not at [1, 1].
    reply: 'Now it’s [0.89, 0.45]: twice as much action as romance.'
    typed:
    - U, S, Vt = np.linalg.svd(X - X.mean(0))
    - U, S, Vt = np.linalg.svd(X - np.mean(X, axis=0))
    slips:
    - t: U, S, Vt = np.linalg.svd(X.T)
      note: Flipping doesn’t move the middle.
  - kind: choice
    ask: What did the first piece show without that?
    right:
    - The average, which everybody shares
    wrong:
    - t: Mistakes in the ratings
      note: The ratings are fine.
    - t: The romance fans
      note: There’s no camp here, only a common middle.
    reply: '[3, 3] is where all three stand, not how they differ.'
  format: steps
  prompt: Three people, and they differ along [2, 1]. The program finds a direction close to [1, 1] instead.
  reference_answer: Take the average of each column away first. Then the largest piece shows how people differ.
  difficulty: 2
- key: the-middle-got-in-the-way-2
  concept: principal-components
  kind: check
  dimension: application
  code:
  - 'X = np.array([[5, 4], [3, 3], [1, 2]])   # stars'
  - Xc = X - X.mean(axis=0)
  - top = np.linalg.svd(Xc)[2][0]
  - scores = Xc.T @ Xc @ top
  - 'print(np.abs(scores).round(2))   # [8.94 4.47]'
  solved:
  - What does one row stand for, and what one column?
  - Is the middle of the dots at [0, 0]?
  - Compare the direction with a sketch of the dots.
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 4
    miss: 'Lines 2 and 3 are right: centered, and the first row of `Vt`. How many numbers should come out?'
    reply: Line 4 comes back to the films. Three people need three numbers.
  - kind: fix
    ask: Fix it.
    text: scores = {{Xc}} @ top
    tiles:
    - t: Xc.T
      note: '(2, 3) and 2 numbers: the shapes don’t fit.'
    - t: X
      note: That measures from [0, 0], not from the middle.
    reply: '[2.24, 0, 2.24]: the first and the last are far out, on opposite sides.'
    typed:
    - scores = np.dot(Xc, top)
    - scores = Xc.dot(top)
    slips:
    - t: scores = top @ Xc
      note: '2 numbers and (3, 2): the shapes don’t fit.'
    - t: scores = X @ top
      note: That measures from [0, 0], not from the middle.
  - kind: choice
    ask: What does one score stand for?
    right:
    - The shadow of one person on the main direction
    wrong:
    - t: One film
      note: The films are the columns.
    - t: The size of the piece
      note: There’s one size for each piece, not for each person.
    reply: Each row of `Xc` is dotted with the direction.
  format: steps
  prompt: 'One number for each person is wanted: how far along the main direction they are. This gives two numbers,
    one for each film.'
  reference_answer: 'Dot every centered row with the direction: that’s one number for each person.'
  difficulty: 2
  case_of: the-middle-got-in-the-way
- key: the-middle-got-in-the-way-3
  concept: principal-components
  kind: check
  dimension: application
  code:
  - X = np.array([[9, 90], [1, 150], [5, 120]])
  - Xc = X - X.mean(axis=0)
  - Xs = Xc / Xc.std(axis=0)
  - top = np.linalg.svd(Xs)[2][0]
  - 'print(np.abs(top).round(2))   # [0.71 0.71]'
  solved:
  - What does one row stand for, and what one column?
  - Is the middle of the dots at [0, 0]?
  - Compare the direction with a sketch of the dots.
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 0
    miss: It’s all in order this time. Check each line against the goal.
    reply: Nothing’s wrong here.
  - kind: choice
    ask: What is line 3 for?
    right:
    - It brings both columns to the same scale
    wrong:
    - t: It takes the average away
      note: Line 2 did that.
    - t: It makes all numbers positive
      note: They go both ways around 0.
    reply: Otherwise minutes win, just because they differ by so much more.
  format: steps
  prompt: A teammate wants to compare action, in points up to 10, with runtime, in minutes.
  reference_answer: 'Without line 3, the direction would be almost all runtime: 30 minutes outweigh 4 points.'
  difficulty: 2
  case_of: the-middle-got-in-the-way
- key: back-to-kept-and-lost
  concept: orthogonal-projection
  kind: check
  dimension: application
  solved:
  - Square both numbers of each arrow, and add.
  - Shadow and leftover are the short sides of a right triangle.
  parts:
  - kind: number
    ask: Squared length of the projection?
    right: 18
    reply: 3 × 3 + 3 × 3 = 18.
  - kind: number
    ask: Squared length of the leftover?
    right: 8
    reply: 2 × 2 + −2 × −2 = 8. Together that’s 26, the squared length of [5, 1].
  format: steps
  prompt: The projection of [5, 1] onto a line is [3, 3]. What’s left over is [2, −2].
  reference_answer: 18 + 8 = 26, the squared length of [5, 1].
  difficulty: 2
- key: back-to-kept-and-lost-2
  concept: orthogonal-projection
  kind: check
  dimension: application
  solved:
  - Square both numbers of each arrow, and add.
  - Shadow and leftover are the short sides of a right triangle.
  parts:
  - kind: number
    ask: Squared length of the projection?
    right: 20
    reply: 4 × 4 + 2 × 2 = 20.
  - kind: number
    ask: Squared length of the leftover?
    right: 5
    reply: 1 × 1 + −2 × −2 = 5. Together that’s 25, the squared length of [5, 0].
  format: steps
  prompt: The projection of [5, 0] onto a line is [4, 2]. What’s left over is [1, −2].
  reference_answer: 20 + 5 = 25, the squared length of [5, 0].
  difficulty: 2
  case_of: back-to-kept-and-lost
- key: back-to-kept-and-lost-3
  concept: orthogonal-projection
  kind: check
  dimension: application
  solved:
  - Square both numbers of each arrow, and add.
  - Shadow and leftover are the short sides of a right triangle.
  parts:
  - kind: number
    ask: Squared length of the projection?
    right: 8
    reply: 2 × 2 + 2 × 2 = 8.
  - kind: number
    ask: Squared length of the leftover?
    right: 2
    reply: −1 × −1 + 1 × 1 = 2. Together that’s 10, the squared length of [1, 3].
  format: steps
  prompt: The projection of [1, 3] onto a line is [2, 2]. What’s left over is [−1, 1].
  reference_answer: 8 + 2 = 10, the squared length of [1, 3].
  difficulty: 2
  case_of: back-to-kept-and-lost
- key: back-to-the-largest-piece
  concept: singular-value-decomposition
  kind: check
  dimension: application
  solved:
  - Square the sizes and add them up.
  - Divide.
  parts:
  - kind: number
    ask: In percent?
    right: 64
    reply: 64 out of 100.
    slips:
    - t: 57.1
      note: Square the sizes first.
  format: steps
  prompt: The pieces of a table have the sizes 6, 8. How much of all the squares does the largest one hold?
  reference_answer: 64 out of 100 is 64 percent.
  difficulty: 2
- key: back-to-the-largest-piece-2
  concept: singular-value-decomposition
  kind: check
  dimension: application
  solved:
  - Square the sizes and add them up.
  - Divide.
  parts:
  - kind: number
    ask: In percent?
    right: 90
    reply: 9 out of 10.
    slips:
    - t: 75
      note: Square the sizes first.
  format: steps
  prompt: The pieces of a table have the sizes 3, 1. How much of all the squares does the largest one hold?
  reference_answer: 9 out of 10 is 90 percent.
  difficulty: 2
  case_of: back-to-the-largest-piece
- key: back-to-the-largest-piece-3
  concept: singular-value-decomposition
  kind: check
  dimension: application
  solved:
  - Square the sizes and add them up.
  - Divide.
  parts:
  - kind: number
    ask: In percent?
    right: 64
    reply: 16 out of 25.
    slips:
    - t: 44.4
      note: Square the sizes first.
  format: steps
  prompt: The pieces of a table have the sizes 4, 2, 2, 1. How much of all the squares does the largest one hold?
  reference_answer: 16 out of 25 is 64 percent.
  difficulty: 2
  case_of: back-to-the-largest-piece
- key: pca-recall-1
  concept: principal-components
  kind: end_check
  stage: recall
  dimension: application
  groups:
    What everybody shares:
    - You ran the SVD on the raw stars
    - All of its numbers are about the same
    How people differ:
    - You took each film’s average away first
    - Action films get a plus, and romances a minus
  format: sort
  prompt: Each column is a film, each row a person, and the stars go from 1 to 5. What does the first direction
    show in each case?
  reference_answer: Raw stars all sit far from 0, so the first direction points at the average. Take it away first,
    and the differences are left.
  difficulty: 2
- key: pca-apply-1
  concept: principal-components
  kind: end_check
  stage: apply
  dimension: application
  text: '[{{2}}, {{−1}}]'
  decoys:
  - '4'
  - '1'
  - −2
  format: blanks
  prompt: 'Two people: [6, 2] and [2, 4]. What is the first one, measured from the average?'
  reference_answer: The average is [4, 3], and [6, 2] − [4, 3] = [2, −1].
  difficulty: 2
- key: pca-distinguish-1
  concept: principal-components
  kind: end_check
  stage: distinguish
  dimension: analysis
  groups:
    Needs one scale:
    - Age in years, income in dollars
    - Weight in grams, height in meters
    Fine as it is:
    - Stars for ten films
  format: sort
  prompt: Each table goes into PCA. Which ones need the same scale first?
  reference_answer: If the units differ, the column that spreads the most wins, whether it matters or not.
  difficulty: 2
- key: pca-transfer-1
  concept: principal-components
  kind: end_check
  stage: transfer
  dimension: application
  options:
  - text: Who does well in general
    correct: true
  - text: Which test was the hardest
    note: That sits in the averages, and those were taken away.
  - text: Who cheated
    note: One direction can’t say that.
  format: choice
  prompt: A class took ten tests. The first component of the grades has the same sign for every test. What does
    it probably show?
  reference_answer: Students who are above average in one test tend to be above average in all.
  difficulty: 3
- key: pca-connect-1
  concept: principal-components
  kind: end_check
  stage: connect
  dimension: synthesis
  options:
  - text: The shortest way from each dot to the line
    correct: true
  - text: 'The same: straight up'
    note: PCA has no “up”. All columns count the same.
  - text: The length of each dot’s arrow
    note: That’s kept and lost together.
  format: choice
  prompt: Least squares measures its misses straight up. What does PCA measure?
  reference_answer: What’s lost is the leftover of a shadow, at a right angle to the line.
  difficulty: 3
---
## Warm up {#warm-up}
<!-- locator: Idea 1 -->
<!-- concept: orthogonal-projection -->
<!-- short -->

<!-- task: back-to-kept-and-lost -->

<!-- task: back-to-the-largest-piece -->

## Where does it spread? {#spread}
<!-- locator: Idea 2 -->
<!-- concept: principal-components -->
<!-- short -->

Each dot is a person, measured from the average: how much more action and romance than usual.

CineMatch wants to keep **one** number for each of them, and lose as little as it can.

<!-- figure: 1 -->

### Turn the line
The number you keep is where the shadow falls on the line. Turn it until the shadows keep the most.

<!-- figure: 2 -->

### First, find the middle
Raw stars run from 1 to 5, so all the dots sit far from [0, 0]. Then the largest piece only says “people give about 3 stars”.

<!-- figure: 3 -->

<!-- task: measure-from-the-middle -->

<!-- task: which-direction-keeps-more -->

### Watch the units
Add a third column: the length of the films, in minutes. Stars differ by 1 or 2. Minutes differ by 30 or 40.

<!-- figure: 4 -->

<!-- task: the-middle-got-in-the-way -->

## Try to break it {#together}
<!-- locator: Idea 3 -->
<!-- concept: principal-components -->
<!-- short -->

<!-- task: pca-claims -->

### Tell a friend
Take the average away, use one scale, and keep the direction in which people differ the most.

Next puzzle: Ana rated two films out of a thousand. **Can the pieces tell you what she’d give the other 998?**

## Where does it spread? {#full-spread}
<!-- locator: Full text -->

Draw people as dots. If you may keep just one number for each, which one? Take the line on which their shadows spread the most. What you lose is the distance from each dot to the line.

Kept and lost always add up to the same total, because shadow and leftover meet at a right angle. So the line that keeps the most is also the line that misses the least. Fitting and keeping are one and the same thing.

**PCA** finds that line:

1. Take the average of each column away.
2. Run the SVD.
3. The first row of `Vt` is the main direction. The next rows cross it at right angles.

Two traps:

- **The middle.** Without step 1, the first piece points from [0, 0] to the crowd. That’s the average, and you knew it already.
- **The units.** Films differ by 30 or 40 minutes, and by 1 or 2 stars. Whatever spreads the most wins, not whatever matters. Bring the columns to one scale first.

And PCA only looks along straight lines. Dots on a circle follow a simple rule, and PCA doesn’t see it.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Principal component analysis](https://understandinglinearalgebra.org/sec-pca.html) in Understanding Linear Algebra by David Austin, an open textbook. It works through real tables with many columns.
