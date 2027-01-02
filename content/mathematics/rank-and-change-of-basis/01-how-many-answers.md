---
slug: how-many-answers
title: 'Systems: how many answers?'
objectives:
- Read an equation as a line of answers that fit
- Find the one spot that fits two equations
- Tell one answer, none and endlessly many apart
concepts:
- solution-sets
exercises:
- key: back-to-a-score
  concept: dot-product
  kind: check
  dimension: application
  solved:
  - Multiply matching places.
  - Then add the two products.
  parts:
  - kind: number
    ask: The score?
    right: 10
    reply: 2 × 3 + 1 × 4 = 10.
    slips:
    - t: 11
      note: 'The places got mixed up: 2 goes with 3, and 1 goes with 4.'
  format: steps
  prompt: A film is [2, 1], and a viewer’s taste is [3, 4]. What score does CineMatch give?
  reference_answer: 'The score is the dot product: 6 + 4 = 10.'
  difficulty: 2
- key: back-to-a-score-2
  concept: dot-product
  kind: check
  dimension: application
  solved:
  - Multiply matching places.
  - Then add the two products.
  parts:
  - kind: number
    ask: The score?
    right: 1
    reply: 1 × 4 + 3 × −1 = 1.
    slips:
    - t: 7
      note: The second product is 3 × −1, so take 3 away.
  format: steps
  prompt: A film is [1, 3], and a viewer’s taste is [4, −1]. What score does CineMatch give?
  reference_answer: 'The score is the dot product: 4 + −3 = 1.'
  difficulty: 2
  case_of: back-to-a-score
- key: back-to-a-score-3
  concept: dot-product
  kind: check
  dimension: application
  solved:
  - Multiply matching places.
  - Then add the two products.
  parts:
  - kind: number
    ask: The score?
    right: 9
    reply: 5 × 1 + 2 × 2 = 9.
    slips:
    - t: 12
      note: 'The places got mixed up: 5 goes with 1.'
  format: steps
  prompt: A film is [5, 2], and a viewer’s taste is [1, 2]. What score does CineMatch give?
  reference_answer: 'The score is the dot product: 5 + 4 = 9.'
  difficulty: 2
  case_of: back-to-a-score
- key: back-to-the-old-spot
  concept: inverse-matrices
  kind: check
  dimension: application
  solved:
  - How many of the first column, and how many of the second, make the landing spot?
  - Check by sending your answer through.
  parts:
  - kind: choice
    ask: Its old spot?
    right:
    - '[3, 2]'
    wrong:
    - t: '[5, 2]'
      note: That’s where it is now.
    - t: '[7, 2]'
      note: That runs the machine once more.
    reply: 3 of [1, 0] and 2 of [1, 1] make [5, 2].
  format: steps
  prompt: A machine has the columns [1, 0] and [1, 1]. A corner landed on [5, 2]. Where was it before?
  reference_answer: 'It was on [3, 2]: send it through, and it lands on [5, 2].'
  difficulty: 2
- key: back-to-the-old-spot-2
  concept: inverse-matrices
  kind: check
  dimension: application
  solved:
  - How many of the first column, and how many of the second, make the landing spot?
  - Check by sending your answer through.
  parts:
  - kind: choice
    ask: Its old spot?
    right:
    - '[3, 1]'
    wrong:
    - t: '[12, 9]'
      note: That runs the machine once more.
    - t: '[1, 3]'
      note: 'The amounts got swapped. Check: 1 × [2, 0] + 3 × [0, 3] is [2, 9].'
    reply: 3 of [2, 0] and 1 of [0, 3] make [6, 3].
  format: steps
  prompt: A machine has the columns [2, 0] and [0, 3]. A corner landed on [6, 3]. Where was it before?
  reference_answer: 'It was on [3, 1]: send it through, and it lands on [6, 3].'
  difficulty: 2
  case_of: back-to-the-old-spot
- key: back-to-the-old-spot-3
  concept: inverse-matrices
  kind: check
  dimension: application
  solved:
  - How many of the first column, and how many of the second, make the landing spot?
  - Check by sending your answer through.
  parts:
  - kind: choice
    ask: Its old spot?
    right:
    - '[2, 3]'
    wrong:
    - t: '[2, 7]'
      note: That runs the machine once more.
    - t: '[3, 2]'
      note: 'The amounts got swapped. Check: 3 × [1, 1] + 2 × [0, 1] is [3, 5].'
    reply: 2 of [1, 1] and 3 of [0, 1] make [2, 5].
  format: steps
  prompt: A machine has the columns [1, 1] and [0, 1]. A corner landed on [2, 5]. Where was it before?
  reference_answer: 'It was on [2, 3]: send it through, and it lands on [2, 5].'
  difficulty: 2
  case_of: back-to-the-old-spot
- key: back-to-a-table
  concept: matrix-transformations
  kind: check
  dimension: application
  code:
  - films = np.array([[2, 1], [0, 3]])
  solved:
  - 'Each row meets the taste: multiply matching places and add.'
  - One row, one score.
  parts:
  - kind: choice
    ask: The two scores?
    right:
    - '[4, 6]'
    wrong:
    - t: '[2, 7]'
      note: That reads the films down the columns. Each film is a row.
    - t: '[6, 4]'
      note: 'Right numbers, wrong order: the first row gives the first score.'
    reply: The first film gets 4, the second one 6.
  format: steps
  prompt: Each row of `films` is one film, and a taste is [1, 2]. What does `films @ taste` give?
  reference_answer: '`films @ taste` is [4, 6]: one score for each row.'
  difficulty: 2
- key: back-to-a-table-2
  concept: matrix-transformations
  kind: check
  dimension: application
  code:
  - films = np.array([[1, 4], [2, 0]])
  solved:
  - 'Each row meets the taste: multiply matching places and add.'
  - One row, one score.
  parts:
  - kind: choice
    ask: The two scores?
    right:
    - '[7, 6]'
    wrong:
    - t: '[5, 12]'
      note: That reads the films down the columns. Each film is a row.
    - t: '[6, 7]'
      note: 'Right numbers, wrong order: the first row gives the first score.'
    reply: The first film gets 7, the second one 6.
  format: steps
  prompt: Each row of `films` is one film, and a taste is [3, 1]. What does `films @ taste` give?
  reference_answer: '`films @ taste` is [7, 6]: one score for each row.'
  difficulty: 2
  case_of: back-to-a-table
- key: back-to-a-table-3
  concept: matrix-transformations
  kind: check
  dimension: application
  code:
  - films = np.array([[1, 1], [3, -1]])
  solved:
  - 'Each row meets the taste: multiply matching places and add.'
  - One row, one score.
  parts:
  - kind: choice
    ask: The two scores?
    right:
    - '[5, 3]'
    wrong:
    - t: '[11, −1]'
      note: That reads the films down the columns. Each film is a row.
    - t: '[3, 5]'
      note: 'Right numbers, wrong order: the first row gives the first score.'
    reply: The first film gets 5, the second one 3.
  format: steps
  prompt: Each row of `films` is one film, and a taste is [2, 3]. What does `films @ taste` give?
  reference_answer: '`films @ taste` is [5, 3]: one score for each row.'
  difficulty: 2
  case_of: back-to-a-table
- key: find-her-taste
  concept: solution-sets
  kind: check
  dimension: application
  plane:
    x: [0, 6]
    y: [0, 6]
    names:
    - action
    - romance
    lines:
    - x: 1
      y: 1
      is: 5
      t: '[1, 1]'
      tone: active
    - x: 1
      y: 0
      is: 3
      t: '[1, 0]'
  confidence: true
  solved:
  - The second film has no romance in it. What does its score tell you right away?
  - Then put that into the first rating.
  - Check it in both ratings.
  parts:
  - kind: number
    ask: How much action?
    right: 3
    reply: 1 × 3 + 1 × 2 = 5, and 1 × 3 + 0 × 2 = 3.
    slips:
    - t: 2
      note: That’s her romance. Action is the first number.
  - kind: number
    ask: How much romance?
    right: 2
    reply: 'So her taste is [3, 2]: the one spot on both lines.'
  format: steps
  prompt: In Nora’s ratings, film [1, 1] got a 5, and film [1, 0] got a 3. The lines show every taste that fits
    each rating. What’s her taste?
  reference_answer: Her taste is [3, 2]. It gives 5 for [1, 1] and 3 for [1, 0].
  difficulty: 2
- key: find-her-taste-2
  concept: solution-sets
  kind: check
  dimension: application
  plane:
    x: [0, 6]
    y: [0, 6]
    names:
    - action
    - romance
    lines:
    - x: 1
      y: 2
      is: 8
      t: '[1, 2]'
      tone: active
    - x: 0
      y: 1
      is: 3
      t: '[0, 1]'
  confidence: true
  solved:
  - The second film has no action in it. What does its score tell you right away?
  - Then put that into the first rating.
  - Check it in both ratings.
  parts:
  - kind: number
    ask: How much action?
    right: 2
    reply: 1 × 2 + 2 × 3 = 8, and 0 × 2 + 1 × 3 = 3.
    slips:
    - t: 3
      note: That’s her romance. Action is the first number.
    - t: 5
      note: The first film has romance 2, so take 3 away twice.
  - kind: number
    ask: How much romance?
    right: 3
    reply: 'So her taste is [2, 3]: the one spot on both lines.'
  format: steps
  prompt: In Nora’s ratings, film [1, 2] got an 8, and film [0, 1] got a 3. The lines show every taste that fits
    each rating. What’s her taste?
  reference_answer: Her taste is [2, 3]. It gives 8 for [1, 2] and 3 for [0, 1].
  difficulty: 2
  case_of: find-her-taste
- key: find-her-taste-3
  concept: solution-sets
  kind: check
  dimension: application
  plane:
    x: [0, 6]
    y: [0, 6]
    names:
    - action
    - romance
    lines:
    - x: 1
      y: 1
      is: 6
      t: '[1, 1]'
      tone: active
    - x: 2
      y: 1
      is: 8
      t: '[2, 1]'
  confidence: true
  solved:
  - The second film has one more action than the first, and scores 2 more.
  - So what is one action worth?
  - Check it in both ratings.
  parts:
  - kind: number
    ask: How much action?
    right: 2
    reply: 1 × 2 + 1 × 4 = 6, and 2 × 2 + 1 × 4 = 8.
    slips:
    - t: 4
      note: That’s her romance. Action is the first number.
  - kind: number
    ask: How much romance?
    right: 4
    reply: 'So her taste is [2, 4]: the one spot on both lines.'
  format: steps
  prompt: In Nora’s ratings, film [1, 1] got a 6, and film [2, 1] got an 8. The lines show every taste that fits
    each rating. What’s her taste?
  reference_answer: Her taste is [2, 4]. It gives 6 for [1, 1] and 8 for [2, 1].
  difficulty: 2
  case_of: find-her-taste
- key: find-her-taste-4
  concept: solution-sets
  kind: check
  dimension: application
  plane:
    x: [0, 6]
    y: [0, 6]
    names:
    - action
    - romance
    lines:
    - x: 2
      y: 1
      is: 9
      t: '[2, 1]'
      tone: active
    - x: 1
      y: 1
      is: 5
      t: '[1, 1]'
  confidence: true
  solved:
  - The first film has one more action than the second, and scores 4 more.
  - So what is one action worth?
  - Check it in both ratings.
  parts:
  - kind: number
    ask: How much action?
    right: 4
    reply: 2 × 4 + 1 × 1 = 9, and 1 × 4 + 1 × 1 = 5.
    slips:
    - t: 1
      note: That’s her romance. Action is the first number.
  - kind: number
    ask: How much romance?
    right: 1
    reply: 'So her taste is [4, 1]: the one spot on both lines.'
  format: steps
  prompt: In Nora’s ratings, film [2, 1] got a 9, and film [1, 1] got a 5. The lines show every taste that fits
    each rating. What’s her taste?
  reference_answer: Her taste is [4, 1]. It gives 9 for [2, 1] and 5 for [1, 1].
  difficulty: 2
  case_of: find-her-taste
- key: one-none-or-endless
  concept: solution-sets
  kind: check
  dimension: application
  solved:
  - Is one film the other one, stretched?
  - If so, is its rating stretched just as much?
  parts:
  - kind: choice
    ask: How many tastes fit?
    right:
    - Endlessly many
    wrong:
    - t: Exactly one
      note: The second film is the first one, tripled. Its line isn’t new.
    - t: None
      note: 3 × 4 is 12, so the two ratings agree.
    reply: The second rating is the first one, three times over.
    inOrder:
    - Exactly one
    - None
    - Endlessly many
  - kind: choice
    ask: Which new rating would settle it?
    right:
    - Film [1, 0] got a 2
    wrong:
    - t: Film [2, 4] got an 8
      note: That’s the first one again, doubled.
    - t: Film [5, 10] got a 20
      note: That’s the first one again, five times over.
    reply: Its line runs another way, so it crosses.
  format: steps
  prompt: In one viewer’s ratings, film [1, 2] got a 4, and film [3, 6] got a 12. How many tastes fit both?
  reference_answer: The second rating is the first one, three times over. Its line runs another way, so it crosses.
  difficulty: 2
- key: one-none-or-endless-2
  concept: solution-sets
  kind: check
  dimension: application
  solved:
  - Is one film the other one, stretched?
  - If so, is its rating stretched just as much?
  parts:
  - kind: choice
    ask: How many tastes fit?
    right:
    - None
    wrong:
    - t: Exactly one
      note: The two lines run side by side. They never cross.
    - t: Endlessly many
      note: That would need a 10 for the doubled film.
    reply: Twice the film should get twice the score, and 9 isn’t 10.
    inOrder:
    - Exactly one
    - None
    - Endlessly many
  - kind: choice
    ask: Which rating of [4, 2] would fit the first one?
    right:
    - '10'
    wrong:
    - t: '5'
      note: It’s twice the film. The score doubles too.
    - t: '8'
      note: Twice 5 is 10.
    reply: Then both ratings say the same thing.
  format: steps
  prompt: In one viewer’s ratings, film [2, 1] got a 5, and film [4, 2] got a 9. How many tastes fit both?
  reference_answer: Twice the film should get twice the score, and 9 isn’t 10. Then both ratings say the same thing.
  difficulty: 2
  case_of: one-none-or-endless
- key: one-none-or-endless-3
  concept: solution-sets
  kind: check
  dimension: application
  solved:
  - Is one film the other one, stretched?
  - If so, is its rating stretched just as much?
  parts:
  - kind: choice
    ask: How many tastes fit?
    right:
    - Exactly one
    wrong:
    - t: None
      note: Equal ratings are fine. The lines still cross.
    - t: Endlessly many
      note: Neither film is the other one, stretched.
    reply: The two films are different mixes, so their lines cross once.
    inOrder:
    - Exactly one
    - None
    - Endlessly many
  - kind: choice
    ask: Which taste is it?
    right:
    - '[4, 0]'
    wrong:
    - t: '[2, 2]'
      note: Then [1, 2] would get a 6.
    - t: '[0, 4]'
      note: Then [1, 2] would get an 8.
    reply: One more romance changed nothing. So romance counts for 0.
  format: steps
  prompt: In one viewer’s ratings, film [1, 1] got a 4, and film [1, 2] got a 4. How many tastes fit both?
  reference_answer: The two films are different mixes, so their lines cross once. One more romance changed nothing.
    So romance counts for 0.
  difficulty: 2
  case_of: one-none-or-endless
- key: one-none-or-endless-4
  concept: solution-sets
  kind: check
  dimension: application
  solved:
  - Is one film the other one, stretched?
  - If so, is its rating stretched just as much?
  parts:
  - kind: choice
    ask: How many tastes fit?
    right:
    - None
    wrong:
    - t: Exactly one
      note: One film is the other one, doubled. Their lines never cross.
    - t: Endlessly many
      note: Then the second film would need a 12.
    reply: Twice the film should get twice the score, and it got the same.
    inOrder:
    - Exactly one
    - None
    - Endlessly many
  - kind: choice
    ask: What do the two lines look like?
    right:
    - Side by side, never touching
    wrong:
    - t: They cross once
      note: Lines cross only if they run different ways.
    - t: They lie on top of each other
      note: That needs a 12 for the doubled film.
    reply: Same direction, different place.
  format: steps
  prompt: In one viewer’s ratings, film [2, 3] got a 6, and film [4, 6] got a 6. How many tastes fit both?
  reference_answer: Twice the film should get twice the score, and it got the same. Same direction, different place.
  difficulty: 2
  case_of: one-none-or-endless
- key: system-claims
  concept: solution-sets
  kind: check
  dimension: application
  solved:
  - Think of two lines on a page.
  - Cross, side by side, or on top of each other?
  - One case that breaks it is enough for “not always”.
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Not always
    wrong:
    - t: Yes, always
      note: Look for one case that breaks it.
    reply: It depends on the films.
    inOrder:
    - Yes, always
    - Not always
  - kind: choice
    ask: Which pair of films breaks it?
    right:
    - '[1, 2] and [2, 4]'
    wrong:
    - t: '[1, 0] and [0, 1]'
      note: These two tell you action and romance directly.
    - t: '[3, 1] and [1, 3]'
      note: These go different ways, so the lines cross.
    reply: The second is the first one, doubled. It brings nothing new.
  format: steps
  prompt: '**Claim:** two ratings are enough to find a taste with two numbers.'
  reference_answer: Two ratings only settle it if the two films are different mixes.
  difficulty: 2
- key: system-claims-2
  concept: solution-sets
  kind: check
  dimension: application
  solved:
  - Think of two lines on a page.
  - Cross, side by side, or on top of each other?
  - One case that breaks it is enough for “not always”.
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Yes, always
    wrong:
    - t: Not always
      note: Try to break it. You can’t.
    reply: There’s no such thing as exactly two.
    inOrder:
    - Yes, always
    - Not always
  - kind: choice
    ask: What makes it true?
    right:
    - Every spot on the line through both fits too
    wrong:
    - t: Ratings are never exact
      note: It’s true for exact ratings too.
    - t: Tastes can be negative
      note: It holds with or without minuses.
    reply: All lines that hold both tastes are the same line.
  format: steps
  prompt: '**Claim:** if two different tastes fit all the ratings, endlessly many do.'
  reference_answer: Straight lines share no spot, one spot, or all of them. Never just two.
  difficulty: 2
  case_of: system-claims
- key: system-claims-3
  concept: solution-sets
  kind: check
  dimension: application
  solved:
  - Think of two lines on a page.
  - Cross, side by side, or on top of each other?
  - One case that breaks it is enough for “not always”.
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Not always
    wrong:
    - t: Yes, always
      note: Look for one case that breaks it.
    reply: Sometimes the third one is no news.
    inOrder:
    - Yes, always
    - Not always
  - kind: choice
    ask: When does nothing change?
    right:
    - When its line runs through the same spot
    wrong:
    - t: When its line runs side by side with another
      note: Then no taste fits all three, so that does change something.
    - t: When its rating is large
      note: Large or small, what counts is where the line runs.
    reply: Then that taste still fits, and it was the only one anyway.
  format: steps
  prompt: '**Claim:** add a third rating, and there are fewer tastes that fit.'
  reference_answer: A rating that the others already told you leaves everything as it was.
  difficulty: 2
  case_of: system-claims
- key: system-claims-4
  concept: solution-sets
  kind: check
  dimension: application
  solved:
  - Think of two lines on a page.
  - Cross, side by side, or on top of each other?
  - One case that breaks it is enough for “not always”.
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Not always
    wrong:
    - t: Yes, always
      note: Look for one case that breaks it.
    reply: People aren’t formulas.
    inOrder:
    - Yes, always
    - Not always
  - kind: choice
    ask: What else could it be?
    right:
    - She rated a film higher on a good day
    wrong:
    - t: The lines are too long
      note: Lines have no end. That’s not it.
    - t: Two films got the same rating
      note: Equal ratings are fine. The lines can still cross.
    reply: Real ratings wobble, and then the lines miss each other.
  format: steps
  prompt: '**Claim:** if no taste fits all the ratings, somebody made a mistake in the math.'
  reference_answer: Real ratings are never exact. A later unit is about the best answer when none fits.
  difficulty: 2
  case_of: system-claims
- key: does-it-fit
  concept: solution-sets
  kind: check
  dimension: application
  code:
  - films = np.array([[1, 0], [0, 1], [1, 1]])
  - ratings = np.array([2, 3, 9])
  - taste = np.linalg.solve(films[:2], ratings[:2])
  - fits = True
  - 'print(taste, fits)                # [2. 3.] True'
  solved:
  - What is a row here, and what is a column?
  - Send the taste back through all the films. Does every rating come out?
  - Try it on a small table by hand.
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 4
    miss: Line 3 uses the first two ratings, and that’s fine as a start. Which line never looks at the third?
    reply: Line 4 says yes without checking.
  - kind: fix
    ask: Fix it.
    text: fits = np.allclose({{films @ taste}}, ratings)
    tiles:
    - t: taste
      note: A taste has two numbers, and there are three ratings.
    - t: films
      note: That compares the films with the ratings.
    reply: '`films @ taste` is [2, 3, 5], and the third rating is 9. No taste fits.'
    typed:
    - fits = np.allclose(ratings, films @ taste)
    - fits = np.allclose(films @ taste - ratings, 0)
    - fits = bool(np.allclose(films @ taste, ratings))
    - fits = np.allclose(films.dot(taste), ratings)
    - fits = np.array_equal(films @ taste, ratings)
    slips:
    - t: fits = np.allclose(films[:2] @ taste, ratings[:2])
      note: Those two always fit. The third one is the question.
    - t: fits = len(films) == len(ratings)
      note: Three and three. That says nothing about the numbers.
  - kind: choice
    ask: Why did it say True?
    right:
    - It never checks that the ratings agree
    wrong:
    - t: It counts ratings, not unknown numbers
      note: Nothing gets counted here.
    - t: Square says nothing about repeats
      note: Nobody relies on the table being square here.
    - t: The films went in as columns
      note: Each film is a row, as it should be.
    - t: It rounds too early
      note: Nothing gets rounded here.
    reply: The first two ratings settle the taste. The third one disagrees.
  format: steps
  prompt: The app solves for a taste and shows it. For these three ratings no taste fits, and it shows one anyway.
  reference_answer: Send the taste back through all the films, and compare with every rating.
  difficulty: 2
- key: does-it-fit-2
  concept: solution-sets
  kind: check
  dimension: application
  code:
  - 'films = np.array([[2, 1], [0, 1]])   # rows: [2, 0], [1, 1]'
  - 'ratings = np.array([4, 5])           # for [2, 0] and [1, 1]'
  - taste = np.linalg.solve(films, ratings)
  - 'print(taste)                         # [-0.5  5. ]'
  solved:
  - What is a row here, and what is a column?
  - Send the taste back through all the films. Does every rating come out?
  - Try it on a small table by hand.
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 1
    miss: The films should be [2, 0] and [1, 1]. Read line 1 row by row.
    reply: Read across, its rows are [2, 1] and [0, 1].
  - kind: fix
    ask: Fix it.
    text: films = np.array([[2, 0], [{{1, 1}}]])
    tiles:
    - t: 0, 1
      note: Then the second film is [0, 1].
    - t: 4, 5
      note: Those are the ratings.
    reply: Now each film is a row, and the taste is [2, 3].
    typed:
    - films = np.array([[2, 1], [0, 1]]).T
    - films = np.vstack([[2, 0], [1, 1]])
    - films = np.transpose([[2, 1], [0, 1]])
    slips:
    - t: films = np.array([[1, 1], [2, 0]])
      note: Now the films are in another order than the ratings.
    - t: films = np.array([[0, 1], [2, 1]])
      note: Now the rows are [0, 1] and [2, 1]. The films are [2, 0] and [1, 1].
  - kind: choice
    ask: Why did it go wrong?
    right:
    - The films went in as columns
    wrong:
    - t: It counts ratings, not unknown numbers
      note: Nothing gets counted here.
    - t: Square says nothing about repeats
      note: Nobody relies on the table being square here.
    - t: It never checks that the ratings agree
      note: Whether the ratings agree isn’t asked here.
    - t: It rounds too early
      note: Nothing gets rounded here.
    reply: NumPy reads row by row, and each row should be one film.
  format: steps
  prompt: The app should show a taste that gives these two ratings. The film [2, 0] gets the wrong score.
  reference_answer: One film per row, in the same order as the ratings.
  difficulty: 2
  case_of: does-it-fit
- key: does-it-fit-3
  concept: solution-sets
  kind: check
  dimension: application
  code:
  - films = np.array([[1, 1], [1, 2]])
  - ratings = np.array([5, 7])
  - taste = np.linalg.solve(films, ratings)
  - 'print(taste)                      # [3. 2.]'
  - 'print(films @ taste)              # [5. 7.]'
  solved:
  - What is a row here, and what is a column?
  - Send the taste back through all the films. Does every rating come out?
  - Try it on a small table by hand.
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 0
    miss: It’s all in order this time. Check each line against the goal.
    reply: Nothing’s wrong here.
  - kind: choice
    ask: How do you know it’s fine?
    right:
    - Sent back, it gives both ratings
    wrong:
    - t: The taste has no minus in it
      note: A minus could be fine. It means she avoids something.
    - t: '`solve` gave no error'
      note: It gives none for swapped films either.
    reply: 3 + 2 = 5 and 3 + 4 = 7, just as she rated them.
  format: steps
  prompt: The app checks its answer before it shows it.
  reference_answer: Send the answer back through the films. If the ratings come out, it fits.
  difficulty: 2
  case_of: does-it-fit
- key: solutions-recall-1
  concept: solution-sets
  kind: end_check
  stage: recall
  dimension: application
  groups:
    'True':
    - The two lines never meet
    - At least one rating has to be off
    'False':
    - The lines cross far away
    - Every spot on the first line fits
  replies:
  - piece: The lines cross far away
    note: They go in the same direction, so they keep their distance.
  - piece: At least one rating has to be off
    note: If both were exact, some taste would fit them.
  format: sort
  prompt: Two ratings say x + 2y = 4 and 2x + 4y = 9. Which sentences are true?
  reference_answer: Twice the first line says 2x + 4y = 8. It can’t be 9 as well, so the lines run side by side.
  difficulty: 2
- key: solutions-recall-2
  concept: solution-sets
  kind: end_check
  stage: recall
  dimension: recall
  text: '{{8}}'
  decoys:
  - '4'
  - '6'
  - '10'
  format: blanks
  prompt: '[1, 3] got a 4. Which rating of [2, 6] says nothing new?'
  reference_answer: Twice the film, twice the score.
  difficulty: 1
- key: solutions-apply-1
  concept: solution-sets
  kind: end_check
  stage: apply
  dimension: application
  answer: 3
  tolerance: 0
  format: numeric
  prompt: Two coffees and one tea cost 11 dollars. One coffee and one tea cost 7. What does a **tea** cost, in dollars?
  reference_answer: One more coffee costs 4 more. So a coffee is 4, and a tea is 7 − 4 = 3.
  difficulty: 2
- key: solutions-distinguish-1
  concept: solution-sets
  kind: end_check
  stage: distinguish
  dimension: analysis
  groups:
    Exactly one:
    - x + y = 5 and x − y = 1
    - x = 2 and x + y = 2
    None:
    - x + y = 5 and x + y = 6
    Endlessly many:
    - x + y = 5 and 2x + 2y = 10
  replies:
  - piece: x = 2 and x + y = 2
    note: x is 2, so y is 0. That’s an answer like any other.
  format: sort
  prompt: How many pairs of numbers x and y fit? Sort the systems.
  reference_answer: Cross, side by side, or the same line twice.
  difficulty: 2
- key: solutions-transfer-1
  concept: solution-sets
  kind: end_check
  stage: transfer
  dimension: application
  options:
  - text: None
    correct: true
  - text: One
    note: The first friend can’t be 10 ahead and 5 ahead at once.
  - text: Endlessly many
    note: Each sentence alone leaves endlessly many. Together they disagree.
  format: choice
  prompt: 'Two friends split a bill. One says: “I paid 10 more than you.” The other says: “You paid 5 more than
    me.” How many pairs of amounts fit both?'
  reference_answer: 'Two lines that run side by side: the same difference can’t be 10 and 5.'
  difficulty: 3
---
## Warm up {#warm-up}
<!-- locator: Idea 1 -->
<!-- concept: dot-product -->
<!-- short -->

<!-- task: back-to-a-score -->

<!-- task: back-to-a-table -->

<!-- task: back-to-the-old-spot -->

## How many tastes fit? {#fits}
<!-- locator: Idea 2 -->
<!-- concept: solution-sets -->
<!-- short -->

Nora is new on CineMatch. The app doesn’t know her taste, only how she rated one film: [2, 1] got a 5.

So 2 × her action plus 1 × her romance makes 5.

<!-- figure: 1 -->

### Hunt for her taste
Drag the dot. It stands for a taste: so much action, so much romance.

<!-- figure: 2 -->

<!-- figure: 3 -->

<!-- task: find-her-taste -->

### The same film, twice the length
Now the second film is [4, 2]. That’s the first one, doubled: a double feature.

<!-- figure: 4 -->

<!-- task: one-none-or-endless -->

<!-- task: system-claims -->

## Put it together {#together}
<!-- locator: Idea 3 -->
<!-- concept: solution-sets -->
<!-- short -->

### Let NumPy find the crossing
`np.linalg.solve(films, ratings)` finds the crossing, if there is exactly one. Each row of `films` is one film.

<!-- task: does-it-fit -->

### Tell a friend
Each rating is a line of tastes. Lines that cross give one answer, lines side by side give none, and the same line twice leaves endlessly many.

Next puzzle: with twenty films and five numbers in a taste, nobody can draw the lines. How do you find the crossing **without a picture**?

## How many tastes fit? {#full-fits}
<!-- locator: Full text -->

CineMatch wants a viewer’s taste, [action, romance], and only knows some ratings. A score is film times taste, place by place, added up. So “[2, 1] got a 5” means

2 × action + 1 × romance = 5.

One equation leaves a whole line of tastes that fit: [2, 1], [1, 3], [0, 5] and everything between and beyond. A second rating gives a second line. Several equations that all have to hold are called a **system**, and there are only three ways it can end:

- **One answer:** the lines cross. [2, 1] got a 5 and [1, 1] got a 3, so the taste is [2, 1].
- **No answer:** the lines run side by side. [2, 1] got a 5 and [4, 2] got a 9. Twice the film should have got a 10.
- **Endlessly many:** the lines are the same line. [4, 2] got a 10, which you could have worked out from the first rating.

There’s never a system with exactly two answers. If two spots are on all the lines, then all of them are the line through those two spots, and every spot on it fits.

“No answer” isn’t always a mistake. Real people rate a film higher on a good day. A later unit looks for the best answer when none fits exactly.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Finding solutions to linear systems](https://understandinglinearalgebra.org/sec-finding-solutions.html) in Understanding Linear Algebra by David Austin, a free textbook with exercises.
