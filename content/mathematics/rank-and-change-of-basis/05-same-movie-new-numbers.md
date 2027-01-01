---
slug: same-movie-new-numbers
title: 'Change of basis: new axes'
objectives:
- Read the same arrow on other axes
- Convert in the right direction, there and back
- Pick axes that make a job easy
concepts:
- change-of-basis
- axes-for-the-job
exercises:
- key: back-to-the-blind-spot
  concept: rank-and-null-space
  kind: check
  dimension: application
  solved:
  - How many of the second column cancel the first ones?
  parts:
  - kind: number
    ask: The missing number?
    right: -2
    reply: '[2, 2] less 2 × [1, 1] is [0, 0].'
    slips:
    - t: 2
      note: Then they add up. They should cancel.
  format: steps
  prompt: A machine has the columns [2, 2] and [1, 1]. [1, ?] lands on [0, 0]. What’s the missing number?
  reference_answer: '[2, 2] less 2 × [1, 1] is [0, 0].'
  difficulty: 2
- key: back-to-the-blind-spot-2
  concept: rank-and-null-space
  kind: check
  dimension: application
  solved:
  - How many of the second column cancel the first ones?
  parts:
  - kind: number
    ask: The missing number?
    right: -1
    reply: 2 × [1, −2] less [2, −4] is [0, 0].
    slips:
    - t: 1
      note: Then they add up. They should cancel.
  format: steps
  prompt: A machine has the columns [1, −2] and [2, −4]. [2, ?] lands on [0, 0]. What’s the missing number?
  reference_answer: 2 × [1, −2] less [2, −4] is [0, 0].
  difficulty: 2
  case_of: back-to-the-blind-spot
- key: back-to-the-blind-spot-3
  concept: rank-and-null-space
  kind: check
  dimension: application
  solved:
  - How many of the second column cancel the first ones?
  parts:
  - kind: number
    ask: The missing number?
    right: 4
    reply: The second column is the first one, turned around. Take as many of each.
    slips:
    - t: -4
      note: The second column is turned around already.
  format: steps
  prompt: A machine has the columns [1, 3] and [−1, −3]. [4, ?] lands on [0, 0]. What’s the missing number?
  reference_answer: The second column is the first one, turned around. Take as many of each.
  difficulty: 2
  case_of: back-to-the-blind-spot
- key: back-to-all-the-answers
  concept: unseen-change
  kind: check
  dimension: application
  solved:
  - Start from the answer you have.
  - Add the unseen change, as often as you like.
  parts:
  - kind: choice
    ask: Which one?
    right:
    - '[4, 1]'
    wrong:
    - t: '[1, −1]'
      note: That’s the change on its own. It gives scores of 0.
    - t: '[4, 6]'
      note: Twice the answer gives twice the scores.
    reply: '[2, 3] plus 2 × [1, −1].'
  format: steps
  prompt: '[2, 3] fits, and the machine never notices the change [1, −1]. What else fits?'
  reference_answer: '[2, 3] plus 2 × [1, −1].'
  difficulty: 2
- key: back-to-all-the-answers-2
  concept: unseen-change
  kind: check
  dimension: application
  solved:
  - Start from the answer you have.
  - Add the unseen change, as often as you like.
  parts:
  - kind: choice
    ask: Which one?
    right:
    - '[−2, −1]'
    wrong:
    - t: '[3, 2]'
      note: That’s the change on its own. It gives scores of 0.
    - t: '[2, 2]'
      note: Twice the answer gives twice the scores.
    reply: '[1, 1] less [3, 2].'
  format: steps
  prompt: '[1, 1] fits, and the machine never notices the change [3, 2]. What else fits?'
  reference_answer: '[1, 1] less [3, 2].'
  difficulty: 2
  case_of: back-to-all-the-answers
- key: back-to-all-the-answers-3
  concept: unseen-change
  kind: check
  dimension: application
  solved:
  - Start from the answer you have.
  - Add the unseen change, as often as you like.
  parts:
  - kind: choice
    ask: Which one?
    right:
    - '[1, 2]'
    wrong:
    - t: '[−2, 1]'
      note: That’s the change on its own. It gives scores of 0.
    - t: '[3, 2]'
      note: Add 1 up for every 2 to the left.
    reply: '[5, 0] plus 2 × [−2, 1].'
  format: steps
  prompt: '[5, 0] fits, and the machine never notices the change [−2, 1]. What else fits?'
  reference_answer: '[5, 0] plus 2 × [−2, 1].'
  difficulty: 2
  case_of: back-to-all-the-answers
- key: back-to-one-unknown
  concept: row-reduction
  kind: check
  dimension: application
  code:
  - x + y = 7
  - x − y = 3
  solved:
  - Add or take away the lines, so that y goes.
  parts:
  - kind: number
    ask: x?
    right: 5
    reply: 'Add the lines: 2x = 10.'
    slips:
    - t: 2
      note: That’s y.
    - t: 10
      note: That’s 2x.
  format: steps
  prompt: What is x?
  reference_answer: 'Add the lines: 2x = 10.'
  difficulty: 2
- key: back-to-one-unknown-2
  concept: row-reduction
  kind: check
  dimension: application
  code:
  - x + 2y = 9
  - x − 2y = 1
  solved:
  - Add or take away the lines, so that y goes.
  parts:
  - kind: number
    ask: x?
    right: 5
    reply: 'Add the lines: 2x = 10.'
    slips:
    - t: 2
      note: That’s y.
    - t: 10
      note: That’s 2x.
  format: steps
  prompt: What is x?
  reference_answer: 'Add the lines: 2x = 10.'
  difficulty: 2
  case_of: back-to-one-unknown
- key: back-to-one-unknown-3
  concept: row-reduction
  kind: check
  dimension: application
  code:
  - 3x + y = 9
  - x + y = 5
  solved:
  - Add or take away the lines, so that y goes.
  parts:
  - kind: number
    ask: x?
    right: 2
    reply: 'Take the second line away: 2x = 4.'
    slips:
    - t: 3
      note: That’s y.
    - t: 4
      note: That’s 2x.
  format: steps
  prompt: What is x?
  reference_answer: 'Take the second line away: 2x = 4.'
  difficulty: 2
  case_of: back-to-one-unknown
- key: read-the-new-numbers
  concept: change-of-basis
  kind: check
  dimension: application
  plane:
    x: [-2, 6]
    y: [-2, 4]
    names:
    - action
    - romance
    arrows:
    - at: [1, 1]
      t: '[1, 1]'
    - at: [1, -1]
      t: '[1, −1]'
    stars:
    - at: [5, 1]
      t: film
  confidence: true
  solved:
  - You want so many of the first new axis plus so many of the second.
  - Write one line for across and one for up.
  - 'Clear one unknown: take one line away from the other, or add them.'
  parts:
  - kind: number
    ask: How many of the first new axis?
    right: 3
    reply: a + b = 5 and a − b = 1 give a = 3.
    slips:
    - t: 5
      note: That’s its old first number. How many [1, 1] go in?
    - t: 6
      note: Add the two lines, and 2a is 6.
  - kind: number
    ask: And how many of the second?
    right: 2
    reply: 3 × [1, 1] + 2 × [1, −1] = [5, 1].
  format: steps
  prompt: The film is [5, 1] on the old axes. The new axes are [1, 1] and [1, −1]. What are its numbers there?
  reference_answer: '[5, 1] is 3 × [1, 1] plus 2 × [1, −1], so on the new axes it’s [3, 2].'
  difficulty: 2
- key: read-the-new-numbers-2
  concept: change-of-basis
  kind: check
  dimension: application
  plane:
    x: [-2, 6]
    y: [-2, 3]
    names:
    - action
    - romance
    arrows:
    - at: [1, 0]
      t: '[1, 0]'
    - at: [1, 1]
      t: '[1, 1]'
    stars:
    - at: [5, 2]
      t: film
  confidence: true
  solved:
  - You want so many of the first new axis plus so many of the second.
  - Write one line for across and one for up.
  - 'Clear one unknown: take one line away from the other, or add them.'
  parts:
  - kind: number
    ask: How many of the first new axis?
    right: 3
    reply: a + b = 5 and b = 2 give a = 3.
    slips:
    - t: 5
      note: That’s its old first number. The second axis brings some across too.
  - kind: number
    ask: And how many of the second?
    right: 2
    reply: 3 × [1, 0] + 2 × [1, 1] = [5, 2].
  format: steps
  prompt: The film is [5, 2] on the old axes. The new axes are [1, 0] and [1, 1]. What are its numbers there?
  reference_answer: '[5, 2] is 3 × [1, 0] plus 2 × [1, 1], so on the new axes it’s [3, 2].'
  difficulty: 2
  case_of: read-the-new-numbers
- key: read-the-new-numbers-3
  concept: change-of-basis
  kind: check
  dimension: application
  plane:
    x: [-2, 7]
    y: [-2, 6]
    names:
    - action
    - romance
    arrows:
    - at: [2, 1]
      t: '[2, 1]'
    - at: [-1, 1]
      t: '[−1, 1]'
    stars:
    - at: [4, 5]
      t: film
  confidence: true
  solved:
  - You want so many of the first new axis plus so many of the second.
  - Write one line for across and one for up.
  - 'Clear one unknown: take one line away from the other, or add them.'
  parts:
  - kind: number
    ask: How many of the first new axis?
    right: 3
    reply: 2a − b = 4 and a + b = 5 give a = 3.
    slips:
    - t: 4
      note: That’s its old first number. How many [2, 1] go in?
    - t: 9
      note: 'Add up to clear b: 3a is 9.'
  - kind: number
    ask: And how many of the second?
    right: 2
    reply: 3 × [2, 1] + 2 × [−1, 1] = [4, 5].
  format: steps
  prompt: The film is [4, 5] on the old axes. The new axes are [2, 1] and [−1, 1]. What are its numbers there?
  reference_answer: '[4, 5] is 3 × [2, 1] plus 2 × [−1, 1], so on the new axes it’s [3, 2].'
  difficulty: 2
  case_of: read-the-new-numbers
- key: read-the-new-numbers-4
  concept: change-of-basis
  kind: check
  dimension: application
  plane:
    x: [-2, 7]
    y: [-2, 4]
    names:
    - action
    - romance
    arrows:
    - at: [2, 0]
      t: '[2, 0]'
    - at: [0, 3]
      t: '[0, 3]'
    stars:
    - at: [6, 3]
      t: film
  confidence: true
  solved:
  - You want so many of the first new axis plus so many of the second.
  - Write one line for across and one for up.
  - 'Clear one unknown: take one line away from the other, or add them.'
  parts:
  - kind: number
    ask: How many of the first new axis?
    right: 3
    reply: 2a = 6 and 3b = 3 give a = 3.
    slips:
    - t: 6
      note: The new axis is 2 long. How often does it fit?
    - t: 12
      note: A longer ruler gives a smaller number.
  - kind: number
    ask: And how many of the second?
    right: 1
    reply: 3 × [2, 0] + 1 × [0, 3] = [6, 3].
  format: steps
  prompt: The film is [6, 3] on the old axes. The new axes are [2, 0] and [0, 3]. What are its numbers there?
  reference_answer: '[6, 3] is 3 × [2, 0] plus 1 × [0, 3], so on the new axes it’s [3, 1].'
  difficulty: 2
  case_of: read-the-new-numbers
- key: there-or-back
  concept: change-of-basis
  kind: check
  dimension: application
  code:
  - 'P = np.column_stack([[1, 1], [1, -1]])   # the new axes'
  - film = np.array([2, 3])
  solved:
  - 'P turns new numbers into old ones: its columns are the new axes, in old numbers.'
  - Which way do you want to go?
  - '`solve(P, film)` finds what goes into P to get the film.'
  parts:
  - kind: choice
    ask: Which line does that?
    right:
    - '`P @ film`'
    wrong:
    - t: '`np.linalg.solve(P, film)`'
      note: That goes from old to new. Your numbers are new already.
    - t: '`P + film`'
      note: Adding isn’t converting.
    reply: P goes from new to old.
  - kind: number
    ask: The first number?
    right: 5
    reply: 2 of [1, 1] and 3 of [1, −1] make [5, −1].
    slips:
    - t: 2.5
      note: That goes the other way.
  - kind: number
    ask: And the second?
    right: -1
    reply: So it’s [5, −1] on the old axes.
    slips:
    - t: -0.5
      note: That goes the other way.
  format: steps
  prompt: The film is [2, 3] on the new axes. You want its old numbers.
  reference_answer: '`P @ film` gives [5, −1].'
  difficulty: 2
- key: there-or-back-2
  concept: change-of-basis
  kind: check
  dimension: application
  code:
  - 'P = np.column_stack([[1, 1], [1, -1]])   # the new axes'
  - film = np.array([6, 2])
  solved:
  - 'P turns new numbers into old ones: its columns are the new axes, in old numbers.'
  - Which way do you want to go?
  - '`solve(P, film)` finds what goes into P to get the film.'
  parts:
  - kind: choice
    ask: Which line does that?
    right:
    - '`np.linalg.solve(P, film)`'
    wrong:
    - t: '`P @ film`'
      note: That goes from new to old. Your numbers are old already.
    - t: '`P + film`'
      note: Adding isn’t converting.
    reply: P goes from new to old, so for the way back you ask what went in.
  - kind: number
    ask: The first number?
    right: 4
    reply: 4 of [1, 1] and 2 of [1, −1] make [6, 2].
    slips:
    - t: 8
      note: That goes the other way.
  - kind: number
    ask: And the second?
    right: 2
    reply: So it’s [4, 2] on the new axes.
    slips:
    - t: 4
      note: That goes the other way.
  format: steps
  prompt: The film is [6, 2] on the old axes. You want its new numbers.
  reference_answer: '`np.linalg.solve(P, film)` gives [4, 2].'
  difficulty: 2
  case_of: there-or-back
- key: there-or-back-3
  concept: change-of-basis
  kind: check
  dimension: application
  code:
  - 'P = np.column_stack([[1, 0], [2, 1]])   # the new axes'
  - film = np.array([3, 1])
  solved:
  - 'P turns new numbers into old ones: its columns are the new axes, in old numbers.'
  - Which way do you want to go?
  - '`solve(P, film)` finds what goes into P to get the film.'
  parts:
  - kind: choice
    ask: Which line does that?
    right:
    - '`P @ film`'
    wrong:
    - t: '`np.linalg.solve(P, film)`'
      note: That goes from old to new. Your numbers are new already.
    - t: '`P + film`'
      note: Adding isn’t converting.
    reply: P goes from new to old.
  - kind: number
    ask: The first number?
    right: 5
    reply: 3 of [1, 0] and 1 of [2, 1] make [5, 1].
    slips:
    - t: 1
      note: That goes the other way.
  - kind: number
    ask: And the second?
    right: 1
    reply: So it’s [5, 1] on the old axes.
  format: steps
  prompt: The film is [3, 1] on the new axes. You want its old numbers.
  reference_answer: '`P @ film` gives [5, 1].'
  difficulty: 2
  case_of: there-or-back
- key: there-or-back-4
  concept: change-of-basis
  kind: check
  dimension: application
  code:
  - 'P = np.column_stack([[1, 2], [0, 1]])   # the new axes'
  - film = np.array([2, 5])
  solved:
  - 'P turns new numbers into old ones: its columns are the new axes, in old numbers.'
  - Which way do you want to go?
  - '`solve(P, film)` finds what goes into P to get the film.'
  parts:
  - kind: choice
    ask: Which line does that?
    right:
    - '`np.linalg.solve(P, film)`'
    wrong:
    - t: '`P @ film`'
      note: That goes from new to old. Your numbers are old already.
    - t: '`P + film`'
      note: Adding isn’t converting.
    reply: P goes from new to old, so for the way back you ask what went in.
  - kind: number
    ask: The first number?
    right: 2
    reply: 2 of [1, 2] and 1 of [0, 1] make [2, 5].
  - kind: number
    ask: And the second?
    right: 1
    reply: So it’s [2, 1] on the new axes.
    slips:
    - t: 9
      note: That goes the other way.
  format: steps
  prompt: The film is [2, 5] on the old axes. You want its new numbers.
  reference_answer: '`np.linalg.solve(P, film)` gives [2, 1].'
  difficulty: 2
  case_of: there-or-back
- key: new-axes-claims
  concept: change-of-basis
  kind: check
  dimension: application
  solved:
  - What moves, and what stays, when you turn the grid?
  - Try the axes [2, 0] and [0, 2].
  - One case that breaks it is enough for “not always”.
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Yes, always
    wrong:
    - t: Not always
      note: Try to break it. You can’t.
    reply: Only the description changes.
    inOrder:
    - Yes, always
    - Not always
  - kind: choice
    ask: What’s that like?
    right:
    - 20 °C and 68 °F
    wrong:
    - t: Moving a chair
      note: Then the chair is somewhere else.
    - t: Rounding 19.6 to 20
      note: That changes how exact it is, not the scale.
    reply: Two numbers, one temperature.
  format: steps
  prompt: '**Claim:** new axes give a film new numbers, and the film stays where it is.'
  reference_answer: A basis is a way to describe an arrow. It never moves the arrow.
  difficulty: 2
- key: new-axes-claims-2
  concept: change-of-basis
  kind: check
  dimension: application
  solved:
  - What moves, and what stays, when you turn the grid?
  - Try the axes [2, 0] and [0, 2].
  - One case that breaks it is enough for “not always”.
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Not always
    wrong:
    - t: Yes, always
      note: Look for one case that breaks it.
    reply: It’s the other way around.
    inOrder:
    - Yes, always
    - Not always
  - kind: choice
    ask: The new axis is [2, 0]. What does [6, 0] become?
    right:
    - 3 of them
    wrong:
    - t: 12 of them
      note: 12 × [2, 0] would be [24, 0].
    - t: 6 of them
      note: 6 × [2, 0] is [12, 0].
    reply: The ruler is twice as long, so fewer fit.
  format: steps
  prompt: '**Claim:** a longer axis gives a larger number.'
  reference_answer: A meter is longer than a foot, so a room is fewer meters than feet.
  difficulty: 2
  case_of: new-axes-claims
- key: new-axes-claims-3
  concept: change-of-basis
  kind: check
  dimension: application
  solved:
  - What moves, and what stays, when you turn the grid?
  - Try the axes [2, 0] and [0, 2].
  - One case that breaks it is enough for “not always”.
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Not always
    wrong:
    - t: Yes, always
      note: Look for one case that breaks it.
    reply: They have to go different ways.
    inOrder:
    - Yes, always
    - Not always
  - kind: choice
    ask: Which pair can’t describe every film?
    right:
    - '[1, 2] and [2, 4]'
    wrong:
    - t: '[1, 1] and [1, −1]'
      note: Every film is a mix of these two.
    - t: '[1, 0] and [1, 0.5]'
      note: Close together, and still two directions.
    reply: They lie on one line, so films off that line have no numbers at all.
  format: steps
  prompt: '**Claim:** any two arrows can be new axes.'
  reference_answer: 'New axes must be a basis: enough arrows, and none of them a spare.'
  difficulty: 2
  case_of: new-axes-claims
- key: new-axes-claims-4
  concept: change-of-basis
  kind: check
  dimension: application
  solved:
  - What moves, and what stays, when you turn the grid?
  - Try the axes [2, 0] and [0, 2].
  - One case that breaks it is enough for “not always”.
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Not always
    wrong:
    - t: Yes, always
      note: Look for one case that breaks it.
    reply: It’s handy, and not needed.
    inOrder:
    - Yes, always
    - Not always
  - kind: choice
    ask: Which pair works without one?
    right:
    - '[1, 0] and [1, 1]'
    wrong:
    - t: '[1, 0] and [0, 1]'
      note: These do stand at a right angle.
    - t: '[1, 1] and [2, 2]'
      note: These lie on one line, so they don’t work.
    reply: Two different directions reach everything, each spot in one way only.
  format: steps
  prompt: '**Claim:** new axes have to stand at a right angle.'
  reference_answer: All you need is one recipe for every spot.
  difficulty: 2
  case_of: new-axes-claims
- key: pick-the-axes
  concept: axes-for-the-job
  kind: check
  dimension: application
  solved:
  - What does the question ask about?
  - Which numbers have to be combined for it?
  - Put that combination on an axis of its own.
  parts:
  - kind: choice
    ask: Which two numbers would you keep?
    right:
    - Left + right, and left − right
    wrong:
    - t: Left, and right
      note: Then every change of loudness touches both numbers.
    - t: Left, and twice the left
      note: The second one says nothing new, and the right side is lost.
    reply: The sum is how loud. The difference is which side.
  - kind: number
    ask: Left is 7 and right is 3. What’s left − right?
    right: 4
    reply: She stands more to the left.
    slips:
    - t: 10
      note: That’s left + right.
  format: steps
  prompt: Two microphones record the same singer, from the left and from the right. You often change how loud she
    is, and how far to one side she stands.
  reference_answer: The sum is how loud. The difference is which side.
  difficulty: 2
- key: pick-the-axes-2
  concept: axes-for-the-job
  kind: check
  dimension: application
  solved:
  - What does the question ask about?
  - Which numbers have to be combined for it?
  - Put that combination on an axis of its own.
  parts:
  - kind: choice
    ask: Which two numbers would you keep?
    right:
    - The full price, and the discount
    wrong:
    - t: The full price, and the reduced price
      note: Then the boss has to subtract every time.
    - t: The discount, and twice the discount
      note: Then nobody knows the price any more.
    reply: The answer to the question is now one number.
  - kind: number
    ask: The full price is 50 and the reduced price 38. How big is the discount?
    right: 12
    reply: 50 − 38.
    slips:
    - t: 88
      note: That adds the two prices.
  format: steps
  prompt: 'A shop looks at two prices each week: with and without a discount. The boss keeps asking how big the
    discount is.'
  reference_answer: The answer to the question is now one number.
  difficulty: 2
  case_of: pick-the-axes
- key: pick-the-axes-3
  concept: axes-for-the-job
  kind: check
  dimension: application
  solved:
  - What does the question ask about?
  - Which numbers have to be combined for it?
  - Put that combination on an axis of its own.
  parts:
  - kind: choice
    ask: Which two numbers would you keep?
    right:
    - Blocks along one street, and along the other
    wrong:
    - t: Miles north, and miles east
      note: Every block changes both numbers.
    - t: Miles north, and miles south
      note: South is north with a minus. East is missing.
    reply: A trip is just two counts now.
  - kind: number
    ask: One block along Oak Street is [2, 1] on the map, one along Elm is [−1, 2]. A trip ends at [3, 4]. How many
      blocks along Oak?
    right: 2
    reply: 2 × [2, 1] + 1 × [−1, 2] = [3, 4].
    slips:
    - t: 3
      note: That’s how far east it is. Count the blocks.
    - t: 1
      note: That’s the blocks along Elm.
  format: steps
  prompt: In a city, all streets run at a slant to north. A courier plans trips along the streets.
  reference_answer: A trip is just two counts now.
  difficulty: 2
  case_of: pick-the-axes
- key: change-one-thing
  concept: axes-for-the-job
  kind: check
  dimension: application
  solved:
  - First get the new numbers.
  - Change only the one you care about.
  - 'Then go back: so many of the first axis, plus so many of the second.'
  parts:
  - kind: number
    ask: The film is [6, 2]. How much appeal is in it?
    right: 4
    reply: '[6, 2] is 4 × [1, 1] plus 2 × [1, −1].'
    slips:
    - t: 2
      note: That’s the lean.
    - t: 6
      note: That’s its first old number.
  - kind: number
    ask: Set the lean to 0 and go back. What’s the first old number now?
    right: 4
    reply: 4 × [1, 1] plus 0 × [1, −1] is [4, 4].
    slips:
    - t: 6
      note: That’s where it was.
  - kind: number
    ask: And the second?
    right: 4
    reply: The new film is [4, 4].
    slips:
    - t: 2
      note: That’s where it was. Both old numbers can change.
  format: steps
  prompt: The new axes are appeal, [1, 1], and lean, [1, −1]. Lean says how far a film tips toward action. The team
    wants the same film without any lean.
  reference_answer: On the new axes it’s [4, 2]. Make that [4, 0], go back, and it’s [4, 4].
  difficulty: 2
- key: change-one-thing-2
  concept: axes-for-the-job
  kind: check
  dimension: application
  solved:
  - First get the new numbers.
  - Change only the one you care about.
  - 'Then go back: so many of the first axis, plus so many of the second.'
  parts:
  - kind: number
    ask: The film is [5, 3]. How much appeal is in it?
    right: 4
    reply: '[5, 3] is 4 × [1, 1] plus 1 × [1, −1].'
    slips:
    - t: 1
      note: That’s the lean.
    - t: 5
      note: That’s its first old number.
  - kind: number
    ask: Set the lean to 3 and go back. What’s the first old number now?
    right: 7
    reply: 4 × [1, 1] plus 3 × [1, −1] is [7, 1].
    slips:
    - t: 5
      note: That’s where it was.
    - t: 4
      note: That’s a new number. Go back to the old axes.
  - kind: number
    ask: And the second?
    right: 1
    reply: The new film is [7, 1].
    slips:
    - t: 3
      note: That’s where it was. Both old numbers can change.
  format: steps
  prompt: The new axes are appeal, [1, 1], and lean, [1, −1]. Lean says how far a film tips toward action. The team
    wants more of it, and just as much appeal.
  reference_answer: On the new axes it’s [4, 1]. Make that [4, 3], go back, and it’s [7, 1].
  difficulty: 2
  case_of: change-one-thing
- key: change-one-thing-3
  concept: axes-for-the-job
  kind: check
  dimension: application
  solved:
  - First get the new numbers.
  - Change only the one you care about.
  - 'Then go back: so many of the first axis, plus so many of the second.'
  parts:
  - kind: number
    ask: The film is [5, 4]. How much story is in it?
    right: 2
    reply: '[5, 4] is 2 × [1, 2] plus 3 × [1, 0].'
    slips:
    - t: 3
      note: That’s the stunts.
    - t: 5
      note: That’s its first old number.
  - kind: number
    ask: Set the stunts to 1 and go back. What’s the first old number now?
    right: 3
    reply: 2 × [1, 2] plus 1 × [1, 0] is [3, 4].
    slips:
    - t: 5
      note: That’s where it was.
    - t: 2
      note: That’s a new number. Go back to the old axes.
  - kind: number
    ask: And the second?
    right: 4
    reply: The new film is [3, 4].
  format: steps
  prompt: The new axes are story, [1, 2], and stunts, [1, 0]. Every hour of story brings 1 action and 2 romance.
    Every stunt brings 1 action. The studio cuts the stunts to one.
  reference_answer: On the new axes it’s [2, 3]. Make that [2, 1], go back, and it’s [3, 4].
  difficulty: 2
  case_of: change-one-thing
- key: change-one-thing-4
  concept: axes-for-the-job
  kind: check
  dimension: application
  solved:
  - First get the new numbers.
  - Change only the one you care about.
  - 'Then go back: so many of the first axis, plus so many of the second.'
  parts:
  - kind: number
    ask: The film is [4, 5]. How much chase is in it?
    right: 2
    reply: '[4, 5] is 2 × [2, 1] plus 3 × [0, 1].'
    slips:
    - t: 3
      note: That’s the kiss.
    - t: 4
      note: That’s its first old number.
  - kind: number
    ask: Set the kiss to 1 and go back. What’s the first old number now?
    right: 4
    reply: 2 × [2, 1] plus 1 × [0, 1] is [4, 3].
    slips:
    - t: 2
      note: That’s a new number. Go back to the old axes.
  - kind: number
    ask: And the second?
    right: 3
    reply: The new film is [4, 3].
    slips:
    - t: 5
      note: That’s where it was. Both old numbers can change.
  format: steps
  prompt: The new axes are chase, [2, 1], and kiss, [0, 1]. Every chase brings 2 action and 1 romance. Every kiss
    brings 1 romance. The studio cuts the kisses to one.
  reference_answer: On the new axes it’s [2, 3]. Make that [2, 1], go back, and it’s [4, 3].
  difficulty: 2
  case_of: change-one-thing
- key: convert-in-code
  concept: change-of-basis
  kind: check
  dimension: application
  code:
  - 'film = np.array([3, 1])                  # old numbers'
  - 'P = np.column_stack([[1, 1], [1, -1]])   # the new axes'
  - new = P @ film
  - 'print(new)                               # [4 2]'
  solved:
  - Write next to each arrow whether its numbers are old or new.
  - P takes new numbers in and gives old ones back.
  - 'Check: does the answer describe the same film?'
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 3
    miss: The film is as given, and the axes stand upright in P. Which line converts?
    reply: Line 3 treats old numbers as if they were new.
  - kind: fix
    ask: Fix it.
    text: new = np.linalg.{{solve(P, film)}}
    tiles:
    - t: inv(P)
      note: That’s the matrix for the way back, and nothing has gone through it.
    - t: norm(film)
      note: That’s the length of the arrow.
    reply: 'Now it asks what has to go into P to get the film: [2, 1].'
    typed:
    - new = np.linalg.inv(P) @ film
    slips:
    - t: new = P.T @ film
      note: The flip isn’t the way back here. It gives [4, 2] again.
    - t: new = film @ P
      note: Still P, from the other side. It gives [4, 2] again.
    - t: new = film / P
      note: That divides number by number.
  - kind: choice
    ask: Why did it come out as [4, 2]?
    right:
    - It converted the wrong way
    wrong:
    - t: The new axes went in as rows
      note: The axes stand upright here, as columns.
    - t: The film was typed in wrong
      note: '[3, 1] is the film, as given.'
    - t: The two axes lie on one line
      note: The two axes go different ways.
    reply: P goes from new to old. The film was old already.
  format: steps
  prompt: '`new` should hold the film’s numbers on the new axes. It should be [2, 1], since 2 × [1, 1] + [1, −1]
    is the film.'
  reference_answer: To get from old to new, solve with P. A name like `old_from_new` for P makes this mistake hard
    to make.
  difficulty: 2
- key: convert-in-code-2
  concept: change-of-basis
  kind: check
  dimension: application
  code:
  - new = np.array([2, 3])
  - 'P = np.array([[1, 1], [0, 1]])   # the axes [1, 1] and [0, 1]'
  - old = P @ new
  - 'print(old)                       # [5 3]'
  solved:
  - Write next to each arrow whether its numbers are old or new.
  - P takes new numbers in and gives old ones back.
  - 'Check: does the answer describe the same film?'
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 2
    miss: Line 3 goes from new to old, and that’s right. What does P look like, read down its columns?
    reply: Its columns are [1, 0] and [1, 1]. Those aren’t the new axes.
  - kind: fix
    ask: Fix it.
    text: P = np.array([[1, 1], [0, 1]]){{.T}}
    tiles:
    - t: ' * 2'
      note: Twice as big, and still lying down.
    - t: '[0]'
      note: That’s only the first row.
    reply: 'Now the axes stand upright: 2 × [1, 1] + 3 × [0, 1] = [2, 5].'
    typed:
    - P = np.column_stack([[1, 1], [0, 1]])
    - P = np.transpose([[1, 1], [0, 1]])
    - P = np.array([[1, 0], [1, 1]])
    - P = np.array([[1, 1], [0, 1]]).transpose()
    slips:
    - t: P = np.vstack([[1, 1], [0, 1]])
      note: That lays them down as rows again.
    - t: P = np.array([[0, 1], [1, 1]])
      note: Its columns are the right axes, in the wrong order.
  - kind: choice
    ask: Why did it come out as [5, 3]?
    right:
    - The new axes went in as rows
    wrong:
    - t: It converted the wrong way
      note: The direction is right here.
    - t: It mixed old and new numbers
      note: New numbers go in and old ones come out, as they should.
    - t: The two axes lie on one line
      note: The two axes go different ways.
    reply: NumPy reads row by row, and the axes have to stand upright.
  format: steps
  prompt: The new axes are [1, 1] and [0, 1]. A film is [2, 3] on them, so it should be [2, 5] on the old ones.
  reference_answer: New axes go into the columns of P.
  difficulty: 2
  case_of: convert-in-code
- key: convert-in-code-3
  concept: change-of-basis
  kind: check
  dimension: application
  code:
  - 'P = np.column_stack([[1, 1], [1, -1]])   # the new axes'
  - 'new = np.linalg.solve(P, np.array([5, 1]))   # [3. 2.]'
  - 'new[1] = 0                               # no lean'
  - old = new
  - 'print(old)                               # [3. 0.]'
  solved:
  - Write next to each arrow whether its numbers are old or new.
  - P takes new numbers in and gives old ones back.
  - 'Check: does the answer describe the same film?'
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 4
    miss: 'Lines 2 and 3 work: [3, 2] becomes [3, 0], on the new axes. Which line should bring it back?'
    reply: Line 4 only gives the new numbers another name.
  - kind: fix
    ask: Fix it.
    text: old = {{P @ new}}
    tiles:
    - t: P + new
      note: Adding isn’t converting.
    - t: new @ new
      note: That’s one number, a score.
    reply: 3 × [1, 1] is [3, 3].
    typed:
    - old = P.dot(new)
    - old = np.dot(P, new)
    slips:
    - t: old = np.linalg.solve(P, new)
      note: That goes from old to new once more.
    - t: old = np.array([3, 3])
      note: Right for this film, wrong for the next.
  - kind: choice
    ask: Why is [3, 0] wrong?
    right:
    - It mixed old and new numbers
    wrong:
    - t: It converted the wrong way
      note: Line 2 goes the right way. The way back is missing.
    - t: The new axes went in as rows
      note: The axes stand upright here, as columns.
    - t: The two axes lie on one line
      note: The two axes go different ways.
    reply: 3 appeal and 0 lean is right, on the new axes. The team reads it as 3 action and 0 romance.
  format: steps
  prompt: The program should take the lean out of a film and hand back old numbers. For [5, 1] it should give [3,
    3].
  reference_answer: There, change, and back. Whatever you converted has to be converted back.
  difficulty: 2
  case_of: convert-in-code
- key: convert-in-code-4
  concept: change-of-basis
  kind: check
  dimension: application
  code:
  - 'P = np.column_stack([[1, 1], [1, -1]])   # the new axes'
  - film = np.array([4, 2])
  - new = np.linalg.solve(P, film)
  - 'print(new)                               # [3. 1.]'
  - 'print(P @ new)                           # [4. 2.]'
  solved:
  - Write next to each arrow whether its numbers are old or new.
  - P takes new numbers in and gives old ones back.
  - 'Check: does the answer describe the same film?'
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 0
    miss: It’s all in order this time. Check each line against the goal.
    reply: Nothing’s wrong here.
  - kind: choice
    ask: What does the last line prove?
    right:
    - It’s still the same film
    wrong:
    - t: The new axes are better
      note: Whether they help depends on the job.
    - t: The film has moved to [3, 1]
      note: It never moved. [3, 1] is its new description.
    reply: 3 × [1, 1] + 1 × [1, −1] is [4, 2]. Nothing got lost on the way.
  format: steps
  prompt: The program converts a film to the new axes and checks itself.
  reference_answer: There and back gives the film again, so the conversion is right.
  difficulty: 2
  case_of: convert-in-code
- key: basis-change-recall-1
  concept: change-of-basis
  kind: end_check
  stage: recall
  dimension: application
  groups:
    '`P @ x`':
    - 'x says: 2 of axis one, 1 of axis two'
    - x came out of `inv(P) @ film`
    '`inv(P) @ x`':
    - 'x says: 5 action, 1 romance'
  replies:
  - piece: x came out of `inv(P) @ film`
    note: The inverse made new numbers out of it. P takes them back.
  format: sort
  prompt: '`P` has the new axes as its columns. You want the other kind of numbers. Which one do you run?'
  reference_answer: P turns new numbers into old ones. Its inverse goes the other way.
  difficulty: 2
- key: basis-change-recall-2
  concept: change-of-basis
  kind: end_check
  stage: recall
  dimension: recall
  text: '[{{5}}, {{3}}]'
  decoys:
  - '2'
  - −1
  - '6'
  format: blanks
  prompt: The new axes are [1, 0] and [1, 1]. A film is [2, 3] on them. What are its old numbers?
  reference_answer: 2 × [1, 0] + 3 × [1, 1] = [5, 3].
  difficulty: 1
- key: basis-change-apply-1
  concept: change-of-basis
  kind: end_check
  stage: apply
  dimension: application
  answer: 5
  tolerance: 0
  format: numeric
  prompt: The new axes are [1, 1] and [1, −1]. A film is [8, 2] on the old ones. What is its **first** number on
    the new ones?
  reference_answer: a + b = 8 and a − b = 2, so a = 5.
  difficulty: 2
- key: basis-change-distinguish-1
  concept: change-of-basis
  kind: end_check
  stage: distinguish
  dimension: analysis
  groups:
    Can:
    - '[1, 2] and [2, 1]'
    - '[5, 0] and [0, 0.1]'
    - '[1, 1] and [1, 2]'
    Can’t:
    - '[1, 2] and [3, 6]'
    - '[0, 0] and [1, 0]'
  replies:
  - piece: '[5, 0] and [0, 0.1]'
    note: Long and short is fine. They go different ways.
  - piece: '[0, 0] and [1, 0]'
    note: '[0, 0] is no direction at all.'
  format: sort
  prompt: Which pairs can serve as new axes for every film?
  reference_answer: Two arrows that aren’t on one line. Nothing else is asked.
  difficulty: 2
- key: basis-change-transfer-1
  concept: change-of-basis
  kind: end_check
  stage: transfer
  dimension: application
  options:
  - text: '2'
    correct: true
  - text: '18'
    note: Longer marks fit fewer times.
  - text: '6'
    note: The length stays. The number doesn’t.
  format: choice
  prompt: A length is 6 on a ruler marked in inches. On a ruler whose marks are 3 inches apart, it is…
  reference_answer: A longer axis gives a smaller number, and the thing itself is unchanged.
  difficulty: 2
- key: axes-recall-1
  concept: axes-for-the-job
  kind: end_check
  stage: recall
  dimension: application
  answer: 3
  tolerance: 0
  format: numeric
  prompt: The new axes are [1, 1] and [1, −1]. The film [5, 1] is 3 of the first and 2 of the second. You set the
    second number to 0 and go back to old numbers. What’s the first one?
  reference_answer: '3 × [1, 1] + 0 × [1, −1] = [3, 3]. Going back is part of the job: 3 and 0 are still new numbers.'
  difficulty: 2
- key: axes-apply-1
  concept: axes-for-the-job
  kind: end_check
  stage: apply
  dimension: application
  answer: 5
  tolerance: 0
  format: numeric
  prompt: The axes are sum, [1, 1], and difference, [1, −1]. A pair is [7, 3]. Set the difference part to 0. What
    is the first old number then?
  reference_answer: '[7, 3] is 5 × [1, 1] + 2 × [1, −1]. Without the difference, [5, 5] is left.'
  difficulty: 3
- key: axes-distinguish-1
  concept: axes-for-the-job
  kind: end_check
  stage: distinguish
  dimension: analysis
  groups:
    Sum:
    - How warm is the room on average?
    - How much warmth do the two show together?
    Difference:
    - Do the sensors disagree?
    - Is one side warmer?
  replies:
  - piece: How warm is the room on average?
    note: The average is half the sum.
  format: sort
  prompt: Two sensors measure one room. Which question is about the sum, and which about the difference?
  reference_answer: Give each question an axis of its own, and you can answer it with one number.
  difficulty: 2
- key: axes-transfer-1
  concept: axes-for-the-job
  kind: end_check
  stage: transfer
  dimension: application
  options:
  - text: Trip there, and extra time home
    correct: true
  - text: Trip there, and trip home
    note: Then you have to subtract every time.
  - text: Extra time home, and its double
    note: The second one says nothing new.
  format: choice
  prompt: You keep asking how much longer the trip home takes than the trip there. Which two numbers would you write
    down each day?
  reference_answer: Put what you ask about on an axis of its own. The other number keeps the rest.
  difficulty: 2
- key: axes-connect-1
  concept: axes-for-the-job
  kind: end_check
  stage: connect
  dimension: synthesis
  code: true
  lines:
  - new = np.linalg.solve(P, film)
  - new[1] = 2 * new[1]
  - film = np.linalg.solve(P, new)
  wrong: 2
  fix: film = P @ new
  decoys:
  - film = new
  - film = 2 * P @ new
  replies:
  - piece: film = new
    note: Those are still new numbers.
  - piece: film = 2 * P @ new
    note: That doubles the appeal as well.
  format: fix
  prompt: This should give a film twice the lean and hand back old numbers. Fix the wrong line.
  reference_answer: '`solve` goes from old to new. The way back is `P @ new`.'
  difficulty: 3
---
## One film, two descriptions {#new-axes}
<!-- locator: Idea 1 -->
<!-- concept: change-of-basis -->
<!-- short -->

To CineMatch, a film is [action, romance]. The marketing team thinks in other terms: how much **appeal** it has, [1, 1], and how far it **leans** toward action, [1, −1].

CineMatch says that a film is [3, 1]. Marketing says [2, 1].

<!-- figure: 1 -->

### Build the film from the new axes
Turn the dials: so much appeal, so much lean.

<!-- figure: 2 -->

### Put the new axes into a matrix
P has the new axes as its columns: [1, 1] and [1, −1]. The arrow you drag is a film in **new** numbers. Watch where it lands.

<!-- figure: 3 -->

<!-- figure: 4 -->

<!-- task: read-the-new-numbers -->

<!-- task: there-or-back -->

<!-- task: new-axes-claims -->

## Pick axes that fit the job {#job}
<!-- locator: Idea 2 -->
<!-- concept: axes-for-the-job -->
<!-- short -->

### Touch one number instead of two
This film is 3 appeal and 2 lean. Marketing wants it without any lean. On the old axes, both numbers would have to change.

<!-- figure: 1 -->

<!-- task: change-one-thing -->

<!-- task: pick-the-axes -->

## Earlier ideas, mixed in {#warm-up}
<!-- locator: Idea 3 -->
<!-- concept: rank-and-null-space -->
<!-- short -->

<!-- task: back-to-the-blind-spot -->

<!-- task: back-to-all-the-answers -->

<!-- task: back-to-one-unknown -->

## Put it together {#together}
<!-- locator: Idea 4 -->
<!-- concept: change-of-basis -->
<!-- short -->

<!-- task: convert-in-code -->

### Tell a friend
The same arrow gets other numbers on other axes. The matrix with the new axes as its columns turns new into old, and solving takes you back.

Next time there are no new ideas: **two very different viewers get exactly the same score**, and you find out why.

## One film, two descriptions {#full-new-axes}
<!-- locator: Full text -->

20 °C and 68 °F are the same temperature. The number depends on the scale, and the weather doesn’t care. Arrows are like that too.

On the usual axes, a film is [3, 1]: 3 action, 1 romance. Now take two other axes: appeal, [1, 1], and lean, [1, −1]. Then the film is 2 × [1, 1] + 1 × [1, −1]. So on the new axes its numbers are [2, 1]. The film hasn’t moved.

Any **basis** can serve as axes: enough arrows to reach everything, and no spares. They don’t have to stand at a right angle or have the length 1.

Put the new axes into the columns of a matrix P. Then:

- **new to old:** `old = P @ new`. So many of each column, added up.
- **old to new:** `new = np.linalg.solve(P, old)`. What has to go in, so that this comes out?

Mixing the two up is the classic mistake, and there’s no error message, only wrong numbers. Programmers avoid it with names: call the matrix `old_from_new`. Then `old_from_new @ new` reads right, and `old_from_new @ old` looks wrong at once.

## Pick axes that fit the job {#full-job}
<!-- locator: Full text -->

Why bother? Because on the right axes, a hard job touches just one number.

Say you want the film [5, 1] without its lean toward action. On the old axes both numbers have to change, and it isn’t obvious how. On the new ones it’s [3, 2]. Set the lean to 0, and it’s [3, 0]. Go back, and it’s [3, 3].

**There, change, back.** You’ll meet that pattern everywhere:

- Sound engineers turn left and right into “middle” and “sides”. Then they can make a singer louder without touching the echo.
- Picture files store brightness apart from color. Your eyes are less picky about color, so that part can be saved more roughly.
- A map app can turn the map, so that your street points up.

To choose axes, ask what the job is about, and give that its own axis. The next unit looks for the best axes there are for a given matrix: the ones that it doesn’t turn.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Bases and coordinate systems](https://understandinglinearalgebra.org/sec-bases.html) in Understanding Linear Algebra by David Austin, a free textbook with exercises.
