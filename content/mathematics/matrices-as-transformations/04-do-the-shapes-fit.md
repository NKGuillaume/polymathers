---
slug: do-the-shapes-fit
title: 'Shapes that fit: who meets whom'
objectives:
- Tell from two shapes whether a product runs, and what comes out
- Score every person with every film in one line
- Plan a chain of tables before you run it
concepts:
- shapes-that-fit
exercises:
- key: will-it-run
  concept: shapes-that-fit
  kind: check
  dimension: application
  solved:
  - Write the two shapes next to each other.
  - The two middle numbers must be the same.
  - The outer numbers are the shape that comes out.
  parts:
  - kind: choice
    ask: Does `A @ B` run?
    right:
    - 'Yes'
    wrong:
    - t: 'No'
      note: 'Look at the two middle numbers: 2 and 2.'
    reply: The middle numbers are 2 and 2, so they fit.
    inOrder:
    - 'Yes'
    - 'No'
  - kind: choice
    ask: What shape comes out?
    right:
    - (3, 5)
    wrong:
    - t: (5, 3)
      note: The rows come from the first table, so 3 goes first.
    - t: (2, 2)
      note: Those are the middle numbers. They cancel out.
    reply: 'The outer numbers are left: rows of the first, columns of the second.'
  format: steps
  prompt: '`A` has the shape (3, 2), and `B` has the shape (2, 5).'
  reference_answer: '(3, 2) @ (2, 5): the middle numbers match, and (3, 5) comes out.'
  difficulty: 2
- key: will-it-run-2
  concept: shapes-that-fit
  kind: check
  dimension: application
  solved:
  - Write the two shapes next to each other.
  - The two middle numbers must be the same.
  - The outer numbers are the shape that comes out.
  parts:
  - kind: choice
    ask: Does `A @ B` run?
    right:
    - 'No'
    wrong:
    - t: 'Yes'
      note: 'Look at the two middle numbers: 3 and 4.'
    reply: The middle numbers are 3 and 4. They have to be the same.
    inOrder:
    - 'Yes'
    - 'No'
  - kind: choice
    ask: Which one does run?
    right:
    - '`A.T @ B`'
    wrong:
    - t: '`B @ A`'
      note: '(4, 2) and (4, 3): the middle numbers are 2 and 4.'
    - t: '`A @ B.T`'
      note: '(4, 3) and (2, 4): the middle numbers are 3 and 2.'
    reply: '(3, 4) and (4, 2): the middle numbers are both 4.'
  format: steps
  prompt: '`A` has the shape (4, 3), and `B` has the shape (4, 2).'
  reference_answer: 3 and 4 differ, so `A @ B` stops with an error. `A.T @ B` runs.
  difficulty: 2
  case_of: will-it-run
- key: will-it-run-3
  concept: shapes-that-fit
  kind: check
  dimension: application
  solved:
  - Write the two shapes next to each other.
  - The two middle numbers must be the same.
  - The outer numbers are the shape that comes out.
  parts:
  - kind: choice
    ask: Does `A @ B` run?
    right:
    - 'Yes'
    wrong:
    - t: 'No'
      note: 'Look at the two middle numbers: 6 and 6.'
    reply: The middle numbers are 6 and 6, so they fit.
    inOrder:
    - 'Yes'
    - 'No'
  - kind: choice
    ask: What shape comes out?
    right:
    - (2, 1)
    wrong:
    - t: (6, 6)
      note: Those are the middle numbers. They cancel out.
    - t: (1, 2)
      note: The rows come from the first table, so 2 goes first.
    reply: 'The outer numbers are left: rows of the first, columns of the second.'
  format: steps
  prompt: '`A` has the shape (2, 6), and `B` has the shape (6, 1).'
  reference_answer: '(2, 6) @ (6, 1): the middle numbers match, and (2, 1) comes out.'
  difficulty: 2
  case_of: will-it-run
- key: will-it-run-4
  concept: shapes-that-fit
  kind: check
  dimension: application
  solved:
  - Write the two shapes next to each other.
  - The two middle numbers must be the same.
  - The outer numbers are the shape that comes out.
  parts:
  - kind: choice
    ask: Does `A @ B` run?
    right:
    - 'No'
    wrong:
    - t: 'Yes'
      note: 'Look at the two middle numbers: 2 and 3.'
    reply: The middle numbers are 2 and 3. They have to be the same.
    inOrder:
    - 'Yes'
    - 'No'
  - kind: choice
    ask: Which one does run?
    right:
    - '`A @ B.T`'
    wrong:
    - t: '`B @ A`'
      note: '(3, 2) and (5, 2): the middle numbers are 2 and 5.'
    - t: '`A.T @ B`'
      note: '(2, 5) and (3, 2): the middle numbers are 5 and 3.'
    reply: '(5, 2) and (2, 3): the middle numbers are both 2.'
  format: steps
  prompt: '`A` has the shape (5, 2), and `B` has the shape (3, 2).'
  reference_answer: 2 and 3 differ, so `A @ B` stops with an error. `A @ B.T` runs.
  difficulty: 2
  case_of: will-it-run
- key: one-of-twelve
  concept: shapes-that-fit
  kind: check
  dimension: application
  code:
  - '# rows: maya, leo, tess'
  - tastes = np.array([[5, 1], [1, 4], [3, 3]])
  - '# rows: crash, june, chase, paris'
  - films = np.array([[3, 1], [1, 3], [5, 1], [1, 4]])
  - scores = tastes @ films.T
  solved:
  - The row says who, or what, comes first.
  - The column says who, or what, comes second.
  - Then it’s an ordinary dot product.
  parts:
  - kind: choice
    ask: Whose score is it?
    right:
    - Leo and Paris
    wrong:
    - t: Tess and Chase
      note: 'Count from 0: row 1 is Leo.'
    - t: June and Tess
      note: The rows of `scores` are people, not films.
    reply: Row 1, column 3.
  - kind: number
    ask: What is the score?
    right: 17
    reply: 1 × 1 + 4 × 4 = 17.
    slips:
    - t: 8
      note: 'Multiply matching places, then add: 1 × 1 and 4 × 4.'
  format: steps
  prompt: This scores every person with every film. What is `scores[1][3]`?
  reference_answer: 'It’s Leo with Paris: 1 × 1 + 4 × 4 = 17.'
  difficulty: 2
- key: one-of-twelve-2
  concept: shapes-that-fit
  kind: check
  dimension: application
  code:
  - '# rows: maya, leo, tess'
  - tastes = np.array([[5, 1], [1, 4], [3, 3]])
  - '# rows: crash, june, chase, paris'
  - films = np.array([[3, 1], [1, 3], [5, 1], [1, 4]])
  - scores = tastes @ films.T
  solved:
  - The row says who, or what, comes first.
  - The column says who, or what, comes second.
  - Then it’s an ordinary dot product.
  parts:
  - kind: choice
    ask: Whose score is it?
    right:
    - Maya and June
    wrong:
    - t: Leo and Crash
      note: The row comes first, and row 0 is Maya.
    - t: Maya and Crash
      note: 'Count from 0: column 1 is June.'
    reply: Row 0, column 1.
  - kind: number
    ask: What is the score?
    right: 8
    reply: 5 × 1 + 1 × 3 = 8.
    slips:
    - t: 16
      note: That’s Maya with Crash, or June’s list turned around. June is [1, 3].
  format: steps
  prompt: This scores every person with every film. What is `scores[0][1]`?
  reference_answer: 'It’s Maya with June: 5 × 1 + 1 × 3 = 8.'
  difficulty: 2
  case_of: one-of-twelve
- key: one-of-twelve-3
  concept: shapes-that-fit
  kind: check
  dimension: application
  code:
  - '# rows: maya, leo, tess'
  - tastes = np.array([[5, 1], [1, 4], [3, 3]])
  - '# rows: crash, june, chase, paris'
  - films = np.array([[3, 1], [1, 3], [5, 1], [1, 4]])
  - scores = tastes @ films.T
  solved:
  - The row says who, or what, comes first.
  - The column says who, or what, comes second.
  - Then it’s an ordinary dot product.
  parts:
  - kind: choice
    ask: Whose score is it?
    right:
    - Tess and Chase
    wrong:
    - t: Leo and June
      note: 'Count from 0: row 2 is Tess.'
    - t: Maya and Paris
      note: Row 2 is Tess, and column 2 is Chase.
    reply: Row 2, column 2.
  - kind: number
    ask: What is the score?
    right: 18
    reply: 3 × 5 + 3 × 1 = 18.
    slips:
    - t: 12
      note: That’s Crash or June. Chase is [5, 1].
  format: steps
  prompt: This scores every person with every film. What is `scores[2][2]`?
  reference_answer: 'It’s Tess with Chase: 3 × 5 + 3 × 1 = 18.'
  difficulty: 2
  case_of: one-of-twelve
- key: one-of-twelve-4
  concept: shapes-that-fit
  kind: check
  dimension: application
  code:
  - '# rows: maya, leo, tess'
  - tastes = np.array([[5, 1], [1, 4], [3, 3]])
  - '# rows: crash, june, chase, paris'
  - films = np.array([[3, 1], [1, 3], [5, 1], [1, 4]])
  - scores = tastes @ films.T
  solved:
  - The row says who, or what, comes first.
  - The column says who, or what, comes second.
  - Then it’s an ordinary dot product.
  parts:
  - kind: choice
    ask: Whose score is it?
    right:
    - Leo and Crash
    wrong:
    - t: Maya and June
      note: That’s `scores[0][1]`. After the flip, the rows are films.
    - t: Leo and June
      note: Row 0 of the flipped table is Crash.
    reply: Row 0, column 1.
  - kind: number
    ask: What is the score?
    right: 7
    reply: 1 × 3 + 4 × 1 = 7.
    slips:
    - t: 8
      note: That’s Maya with June. After the flip, the rows are films.
  format: steps
  prompt: This scores every person with every film. What is `scores.T[0][1]`?
  reference_answer: 'It’s Leo with Crash: 1 × 3 + 4 × 1 = 7.'
  difficulty: 2
  case_of: one-of-twelve
- key: back-to-one-score
  concept: dot-product
  kind: check
  dimension: application
  solved:
  - Multiply matching places.
  - Then add the products.
  parts:
  - kind: number
    ask: One number.
    right: 8
    reply: 5 + 3 = 8.
    slips:
    - t: 15
      note: Add the two products. Don’t multiply them.
  format: steps
  prompt: What is the dot product of [5, 1] and [1, 3]?
  reference_answer: 5 + 3 = 8.
  difficulty: 2
- key: back-to-one-score-2
  concept: dot-product
  kind: check
  dimension: application
  solved:
  - Multiply matching places.
  - Then add the products.
  parts:
  - kind: number
    ask: One number.
    right: 1
    reply: 5 − 4 = 1.
    slips:
    - t: 9
      note: The second product is 4 × −1, so take 4 away.
  format: steps
  prompt: What is the dot product of [1, 4] and [5, −1]?
  reference_answer: 5 − 4 = 1.
  difficulty: 2
  case_of: back-to-one-score
- key: back-to-one-score-3
  concept: dot-product
  kind: check
  dimension: application
  solved:
  - Multiply matching places.
  - Then add the products.
  parts:
  - kind: number
    ask: One number.
    right: 14
    reply: 6 + 8 = 14.
    slips:
    - t: 48
      note: Add the two products. Don’t multiply them.
  format: steps
  prompt: What is the dot product of [2, 2] and [3, 4]?
  reference_answer: 6 + 8 = 14.
  difficulty: 2
  case_of: back-to-one-score
- key: back-to-the-flip
  concept: transpose
  kind: check
  dimension: application
  solved:
  - A flip trades the two numbers of a shape.
  - It also trades the two numbers of an address.
  - Say what one row stands for, before and after.
  parts:
  - kind: choice
    ask: What is the shape of `hours.T`?
    right:
    - (3, 7)
    wrong:
    - t: (7, 3)
      note: That’s the shape before the flip.
    - t: (21, 1)
      note: A flip keeps a table a table.
    reply: Rows and columns trade places.
  - kind: choice
    ask: What is `hours.T[2]`?
    right:
    - One student’s whole week
    wrong:
    - t: One day, for all students
      note: That’s `hours[2]`.
    - t: One student on one day
      note: That takes two numbers, like `hours.T[2][4]`.
    reply: After the flip, a row is a student.
  format: steps
  prompt: '`hours` has the shape (7, 3): a row for each day and a column for each student.'
  reference_answer: '(3, 7): a row for each student now.'
  difficulty: 2
- key: back-to-the-flip-2
  concept: transpose
  kind: check
  dimension: application
  solved:
  - A flip trades the two numbers of a shape.
  - It also trades the two numbers of an address.
  - Say what one row stands for, before and after.
  parts:
  - kind: choice
    ask: What is the shape of `stock.T`?
    right:
    - (9, 4)
    wrong:
    - t: (4, 9)
      note: That’s the shape before the flip.
    - t: (36, 1)
      note: A flip keeps a table a table.
    reply: Rows and columns trade places.
  - kind: choice
    ask: What is `stock.T[5]`?
    right:
    - One product, in all shops
    wrong:
    - t: One shop, with all products
      note: That’s what a row of `stock` holds.
    - t: One product in one shop
      note: That takes two numbers, like `stock.T[5][1]`.
    reply: After the flip, a row is a product.
  format: steps
  prompt: '`stock` has the shape (4, 9): a row for each shop and a column for each product.'
  reference_answer: '(9, 4): a row for each product now.'
  difficulty: 2
  case_of: back-to-the-flip
- key: the-shapes-clash
  concept: shapes-that-fit
  kind: check
  dimension: application
  code:
  - tastes = np.array([[5, 1], [1, 4], [3, 3]])
  - films = np.array([[3, 1], [1, 3], [5, 1], [1, 4]])
  - sideways = films.reshape(2, 4)
  - 'print((tastes @ sideways)[0])     # [20  6  6 19]'
  solved:
  - Write the shape next to every table.
  - Say what one row stands for.
  - Check one number by hand.
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 3
    miss: The two tables are right, and line 4 only multiplies. Which line changes `films`?
    reply: Line 3 pours the numbers into a new shape, row after row.
  - kind: fix
    ask: Fix it.
    text: sideways = films.{{T}}
    tiles:
    - t: copy()
      note: That’s the same table again, so the shapes don’t fit.
    - t: reshape(4, 2)
      note: That’s the shape it already has.
    reply: Now each column is one film, and Maya’s row says [16, 8, 26, 9].
    typed:
    - sideways = np.transpose(films)
    - sideways = films.transpose()
    slips:
    - t: sideways = films.reshape(2, 4).T
      note: That flips the mixed-up table. The films stay torn apart.
  - kind: choice
    ask: Why are the scores wrong?
    right:
    - The numbers were refilled, not flipped
    wrong:
    - t: The middle numbers of the shapes differ
      note: The shapes fit, and that’s why nobody noticed.
    - t: It read a person where a film was asked
      note: The row it reads isn’t the trouble.
    - t: The rows of the result are people
      note: Look again at what goes wrong. It isn’t which way the result lies.
    - t: The table was flipped twice
      note: Count the flips again.
    reply: '`reshape` keeps the reading order. The first column became [3, 5], and no film is [3, 5].'
  format: steps
  prompt: It ran. It’s wrong. Maya’s score for Chase should be 5 × 5 + 1 × 1 = 26, in third place.
  reference_answer: '`reshape` pours the same numbers into a new shape. Only `.T` trades rows and columns.'
  difficulty: 2
- key: the-shapes-clash-2
  concept: shapes-that-fit
  kind: check
  dimension: application
  code:
  - tastes = np.array([[5, 1], [1, 4], [3, 3]])
  - films = np.array([[3, 1], [1, 3], [5, 1], [1, 4]])
  - 'scores = tastes @ films   # ValueError: (3,2) and (4,2)'
  - print(scores.shape)
  solved:
  - Write the shape next to every table.
  - Say what one row stands for.
  - Check one number by hand.
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 3
    miss: 'Both tables are right: one row for each person, one row for each film. Which line joins them?'
    reply: Line 3 puts (3, 2) next to (4, 2).
  - kind: fix
    ask: Fix it.
    text: scores = tastes @ films.{{T}}
    tiles:
    - t: shape
      note: That’s only the two sizes, not the table.
    - t: size
      note: That’s one number, 8. It isn’t a table.
    reply: '(3, 2) and (2, 4) fit, and (3, 4) comes out: a score for each pair.'
    typed:
    - scores = np.dot(tastes, films.T)
    - scores = np.matmul(tastes, films.T)
    - scores = tastes.dot(films.T)
    - scores = (films @ tastes.T).T
    slips:
    - t: scores = films @ tastes
      note: (4, 2) and (3, 2) don’t fit either.
    - t: scores = films @ tastes.T
      note: 'That runs, but its shape is (4, 3): a row for each film.'
    - t: scores = tastes.T @ films
      note: '(2, 3) and (4, 2): the middle numbers are 3 and 4.'
  - kind: choice
    ask: Why did it stop?
    right:
    - The middle numbers of the shapes differ
    wrong:
    - t: The numbers were refilled, not flipped
      note: Nothing gets poured into a new shape here.
    - t: It read a person where a film was asked
      note: The row it reads isn’t the trouble.
    - t: The rows of the result are people
      note: Look again at what goes wrong. It isn’t which way the result lies.
    - t: The table was flipped twice
      note: Nothing was flipped at all. That’s the trouble.
    reply: Each row of `tastes` has 2 numbers. It needs columns of 2 to meet them, and `films` has columns of 4.
  format: steps
  prompt: One line should score all three people with all four films. It stops with an error.
  reference_answer: A row of tastes needs a column of films to meet. Flip `films`, so each film stands upright.
  difficulty: 2
  case_of: the-shapes-clash
- key: a-row-for-each-film
  concept: shapes-that-fit
  kind: check
  dimension: application
  code:
  - tastes = np.array([[5, 1], [1, 4], [3, 3]])
  - films = np.array([[3, 1], [1, 3], [5, 1], [1, 4]])
  - scores = films @ tastes.T
  - 'print(scores.shape)               # (4, 3)'
  solved:
  - Write the shape next to every table.
  - Say what one row stands for.
  - Check one number by hand.
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 0
    miss: It’s all in order this time. Check each line against the goal.
    reply: Nothing’s wrong here.
  - kind: choice
    ask: How do you know it’s fine?
    right:
    - '(4, 2) and (2, 3) fit: 4 films, 3 people'
    wrong:
    - t: It ran without an error
      note: So does `reshape`, and that mixes everything up.
    - t: '`tastes` should always be flipped'
      note: It depends on what you want one row for.
    reply: Rows come from the first table, so each row is a film.
  format: steps
  prompt: This time the goal is a row for each film, with everybody’s score in it.
  reference_answer: Rows of the result come from the first table. Here that’s films.
  difficulty: 2
- key: a-row-for-each-film-2
  concept: shapes-that-fit
  kind: check
  dimension: application
  code:
  - hours = np.array([[2, 1], [0, 3]])
  - pay = np.array([[4, 5], [6, 2], [1, 1]])
  - total = hours @ pay.T
  - 'print(total.shape)                # (2, 3)'
  solved:
  - Write the shape next to every table.
  - Say what one row stands for.
  - Check one number by hand.
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 3
    miss: The tables are right and the shapes fit. What does a row of the result stand for?
    reply: Line 3 gives a row for each student.
  - kind: fix
    ask: Fix it.
    text: total = {{pay}} @ hours.T
    tiles:
    - t: hours
      note: (2, 2) and (2, 2) fit, but that scores students with students.
    - t: pay.T
      note: '(2, 3) and (2, 2): the middle numbers are 3 and 2.'
    reply: (3, 2) and (2, 2) fit, and the rows are jobs now.
    typed:
    - total = (hours @ pay.T).T
    - total = np.dot(pay, hours.T)
    - total = np.matmul(pay, hours.T)
    slips:
    - t: total = pay @ hours
      note: It runs, but each job’s row meets a subject, not a student.
    - t: total = hours @ pay
      note: '(2, 2) and (3, 2): the middle numbers are 2 and 3.'
  - kind: choice
    ask: Why isn’t it what was asked?
    right:
    - The rows come from the first table
    wrong:
    - t: The shapes don’t fit
      note: 'They do: (2, 2) and (2, 3).'
    - t: One job is missing
      note: All three are there, as columns.
    reply: That was `hours`, so each row is a student.
  format: steps
  prompt: '`hours` has a row for each of 2 students: [math, art]. `pay` has a row for each of 3 jobs: [math, art].
    The goal is a row for each job.'
  reference_answer: The first table gives the rows. For a row for each job, `pay` goes first.
  difficulty: 2
  case_of: a-row-for-each-film
- key: a-row-for-each-film-3
  concept: shapes-that-fit
  kind: check
  dimension: application
  code:
  - films = np.array([[3, 1], [1, 3], [5, 1], [1, 4]])
  - alike = films @ films.T
  - 'print(alike.shape)                # (4, 4)'
  solved:
  - Write the shape next to every table.
  - Say what one row stands for.
  - Check one number by hand.
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 0
    miss: It’s all in order this time. Check each line against the goal.
    reply: Nothing’s wrong here.
  - kind: choice
    ask: How do you know it’s fine?
    right:
    - '(4, 2) and (2, 4) fit: films with films'
    wrong:
    - t: The result is square
      note: '`films.T @ films` is square too, and it scores no films.'
    - t: It ran without an error
      note: So does `reshape`, and that mixes everything up.
    reply: Each row is a film and each column is a film.
  format: steps
  prompt: This should give every pair of films a score, to find films that are alike.
  reference_answer: Rows and columns are both films, so each number compares two of them.
  difficulty: 2
  case_of: a-row-for-each-film
- key: plan-the-chain
  concept: shapes-that-fit
  kind: check
  dimension: analysis
  solved:
  - Write the shape under every name.
  - Neighbors need the same number, with the same meaning.
  - The two outer numbers are the shape of the result.
  parts:
  - kind: choice
    ask: Which line does it?
    right:
    - '`takes @ teaches @ needs`'
    wrong:
    - t: '`needs @ teaches @ takes`'
      note: '(6, 3) and (4, 6) don’t fit: 3 isn’t 4.'
    - t: '`takes @ needs @ teaches`'
      note: '(30, 4) and (6, 3) don’t fit: courses meet skills.'
    reply: Courses meet courses, and skills meet skills.
  - kind: choice
    ask: What shape comes out?
    right:
    - (30, 3)
    wrong:
    - t: (4, 6)
      note: Those are the middle numbers. They’re used up.
    - t: (30, 6)
      note: That’s after the first step. One more follows.
    reply: 'The outer numbers stay: 30 students and 3 jobs.'
  format: steps
  prompt: '`takes` is students by courses, (30, 4). `teaches` is courses by skills, (4, 6). `needs` is skills by jobs,
    (6, 3). You want a row for each student and a column for each job.'
  reference_answer: Each middle number has to match in size and in meaning. The outer ones are the result.
  difficulty: 3
- key: plan-the-chain-2
  concept: shapes-that-fit
  kind: check
  dimension: analysis
  solved:
  - Write the shape under every name.
  - Neighbors need the same number, with the same meaning.
  - The two outer numbers are the shape of the result.
  parts:
  - kind: choice
    ask: Which line does it?
    right:
    - '`sold @ parts @ makers.T`'
    wrong:
    - t: '`sold @ parts @ makers`'
      note: (5, 3) and (2, 3) don’t fit. Parts must meet parts.
    - t: '`sold.T @ parts @ makers`'
      note: (8, 5) and (8, 3) don’t fit.
    reply: Flipped, `makers` has a row for each part, so parts meet parts.
  - kind: choice
    ask: What shape comes out?
    right:
    - (5, 2)
    wrong:
    - t: (8, 3)
      note: Those are the middle numbers. They’re used up.
    - t: (5, 3)
      note: That’s after the first step. One more follows.
    reply: 'The outer numbers stay: 5 shops and 2 makers.'
  format: steps
  prompt: '`sold` is shops by products, (5, 8). `parts` is products by parts, (8, 3). `makers` is makers by parts, (2,
    3). You want a row for each shop and a column for each maker.'
  reference_answer: Flip a table when the side you need is on the outside.
  difficulty: 3
  case_of: plan-the-chain
- key: shapes-recall-1
  concept: shapes-that-fit
  kind: end_check
  stage: recall
  dimension: application
  groups:
    Runs:
    - (2, 5)
    - (2, 1)
    Stops:
    - (4, 2)
    - (5, 4)
  replies:
  - piece: (4, 2)
    note: 'The same shape isn’t what counts: 2 columns meet 4 rows.'
  format: sort
  prompt: '`A` has the shape (4, 2). Which shapes can stand to its right, as `B` in `A @ B`?'
  reference_answer: A has 2 columns, so B needs 2 rows. Its columns can be as many as you like.
  difficulty: 2
- key: shapes-apply-1
  concept: shapes-that-fit
  kind: end_check
  stage: apply
  dimension: application
  text: ({{7}}, {{2}})
  decoys:
  - '3'
  - '21'
  - '6'
  format: blanks
  prompt: '`A` is (7, 3) and `B` is (3, 2). What is the shape of `A @ B`?'
  reference_answer: The middle numbers match, and the outer ones are left.
  difficulty: 2
- key: shapes-distinguish-1
  concept: shapes-that-fit
  kind: end_check
  stage: distinguish
  dimension: analysis
  groups:
    Runs:
    - P @ Q.T
    - Q @ P.T
    Stops with an error:
    - P @ Q
    - P.T @ Q
    - Q @ P
  replies:
  - piece: P.T @ Q
    note: '(2, 3) and (4, 2): the middle numbers are 3 and 4.'
  format: sort
  prompt: '`P` is (3, 2) and `Q` is (4, 2). Which of these run?'
  reference_answer: Only a 2 meeting a 2 fits here.
  difficulty: 3
- key: shapes-transfer-1
  concept: shapes-that-fit
  kind: end_check
  stage: transfer
  dimension: application
  options:
  - text: One bill for each customer
    correct: true
  - text: One price for each product
    note: That’s what went in.
  - text: The total for the whole shop
    note: You’d still have to add the bills up.
  format: choice
  prompt: '`orders` has a row for each customer and a column for each of 5 products. `prices` is a column with 5
    prices. What does `orders @ prices` give you?'
  reference_answer: 'Each customer’s row meets the prices: amount times price, added up.'
  difficulty: 3
- key: shapes-connect-1
  concept: shapes-that-fit
  kind: end_check
  stage: connect
  dimension: synthesis
  code: true
  lines:
  - 'ratings = np.ones((3, 4))  # people, films'
  - 'genres = np.ones((4, 2))   # films, genres'
  - totals = genres @ ratings
  wrong: 2
  fix: totals = ratings @ genres
  decoys:
  - totals = ratings @ genres.T
  - totals = ratings * genres
  replies:
  - piece: totals = ratings @ genres.T
    note: Now 4 columns meet 2 rows, and it stops again.
  - piece: totals = ratings * genres
    note: '`*` needs two tables of the same shape, so it stops too.'
  format: fix
  prompt: 'This should give each person a total for each genre: 3 rows and 2 columns. It stops with an error.'
  reference_answer: '(3, 4) and (4, 2): the films meet in the middle, and people and genres are left.'
  difficulty: 3
---
## Do the shapes fit? {#shapes}
<!-- locator: Idea 1 -->
<!-- concept: shapes-that-fit -->
<!-- short -->

Twelve scores, one line of Python. `tastes` has a row for each of 3 people. `films` has a row for each of 4 films. Both rows are [action, romance].

`@` lets every row on the left meet every column on the right.

<!-- figure: 1 -->

<!-- task: will-it-run -->

<!-- task: one-of-twelve -->

## Earlier ideas, mixed in {#warm-up}
<!-- locator: Idea 2 -->
<!-- concept: transpose -->
<!-- short -->

<!-- task: back-to-one-score -->

<!-- task: back-to-the-flip -->

## Put it together {#together}
<!-- locator: Idea 3 -->
<!-- concept: shapes-that-fit -->
<!-- short -->

<!-- task: a-row-for-each-film -->

<!-- task: the-shapes-clash -->

<!-- task: plan-the-chain -->

### Tell a friend
`@` lets rows meet columns, so the middle numbers have to match.

Next puzzle: no matrix can move [0, 0]. Yet every drawing app moves pictures with one. **How?**

## Do the shapes fit? {#full-shapes}
<!-- locator: Full text -->

`A @ B` lets every row of A meet every column of B. Each meeting is a dot product, and it fills one place in the result.

So the shapes tell you two things before you run anything. Write them side by side: (3, 2) and (2, 4).

1. **The middle numbers must match.** A row with 2 numbers can only meet a column with 2 numbers.
2. **The outer numbers are the result.** 3 rows from A and 4 columns from B: (3, 4).

`tastes` has a row [action, romance] for each person. `films` has a row [action, romance] for each film. For a score, a row of tastes has to meet a film standing upright. So it’s `tastes @ films.T`, and one line gives all twelve scores.

Matching numbers are not enough. If a partner’s films are stored as [romance, action], the shapes fit and every score is wrong. The middle numbers have to **mean** the same thing too.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Matrix multiplication](https://textbooks.math.gatech.edu/ila/matrix-multiplication.html) in Interactive Linear Algebra by Dan Margalit and Joseph Rabinoff, an open textbook. It shows the same product row by row and column by column.
