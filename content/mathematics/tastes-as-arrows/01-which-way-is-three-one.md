---
slug: which-way-is-three-one
title: Which way is [3, 1]?
objectives:
- Read a list as an arrow, and an arrow as a list
- Add and stretch lists place by place
- Spot when two lists don’t mean the same thing in the same place
concepts:
- vector-arithmetic
- shared-order
exercises:
- key: busy-weekend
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
    - at: [5, 1]
      t: Maya
      tone: active
  confidence: true
  solved:
  - Do the adding first, place by place.
  - Then stretch every place by the same number.
  - 'Check: did both places change?'
  parts:
  - kind: choice
    ask: The new taste?
    right:
    - '[10, 8]'
    wrong:
    - t: '[5, 8]'
      note: Only romance got doubled. Stretching works on every place.
    - t: '[10, 5]'
      note: This doubles first and adds after. The romances came first.
    reply: Adding gives [5, 4]. Doubling both places gives [10, 8].
  format: steps
  prompt: Maya’s taste is [5, 1]. Three romances each add [0, 1]. Then the app doubles everything.
  reference_answer: Adding gives [5, 4]. Doubling both places gives [10, 8].
  difficulty: 2
- key: busy-weekend-2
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
    - at: [1, 4]
      t: Leo
      tone: active
  confidence: true
  solved:
  - Do the adding first, place by place.
  - Then stretch every place by the same number.
  - 'Check: did both places change?'
  parts:
  - kind: choice
    ask: The new taste?
    right:
    - '[9, 12]'
    wrong:
    - t: '[9, 4]'
      note: Only action got tripled. Romance stretches too.
    - t: '[5, 12]'
      note: This triples first and adds after.
    reply: Adding gives [3, 4]. Tripling both places gives [9, 12].
  format: steps
  prompt: Leo’s taste is [1, 4]. Two action films each add [1, 0]. Then the app triples everything.
  reference_answer: Adding gives [3, 4]. Tripling both places gives [9, 12].
  difficulty: 2
  case_of: busy-weekend
- key: busy-weekend-3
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
    - at: [2, 6]
      t: Iris
      tone: active
  confidence: true
  solved:
  - Do the adding first, place by place.
  - Then stretch every place by the same number.
  - 'Check: did both places change?'
  parts:
  - kind: choice
    ask: The new taste?
    right:
    - '[2, 4]'
    wrong:
    - t: '[2, 8]'
      note: Only action got halved.
    - t: '[3, 5]'
      note: This halves first and adds after.
    reply: Adding gives [4, 8]. Half of both places is [2, 4].
  format: steps
  prompt: Iris’s taste is [2, 6]. Two films each add [1, 1]. Then the app halves everything.
  reference_answer: Adding gives [4, 8]. Half of both places is [2, 4].
  difficulty: 2
  case_of: busy-weekend
- key: busy-weekend-4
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
    - at: [-1, 3]
      t: Omar
      tone: active
  confidence: true
  solved:
  - Do the adding first, place by place.
  - Then stretch every place by the same number.
  - 'Check: did both places change?'
  parts:
  - kind: choice
    ask: The new taste?
    right:
    - '[4, 6]'
    wrong:
    - t: '[4, 3]'
      note: Only action got doubled.
    - t: '[1, 6]'
      note: This doubles first and adds after.
    reply: Adding gives [2, 3]. Doubling both places gives [4, 6].
  format: steps
  prompt: 'Omar dislikes action: his taste is [−1, 3]. Three action films each add [1, 0]. Then the app doubles
    everything.'
  reference_answer: Adding gives [2, 3]. Doubling both places gives [4, 6].
  difficulty: 2
  case_of: busy-weekend
- key: land-the-taste
  concept: vector-arithmetic
  kind: check
  dimension: application
  plane:
    x: [-5, 6]
    y: [-4, 6]
    names:
    - action
    - romance
    arrows:
    - at: [2, 1]
      tone: quiet
  solved:
  - Start at the tip of the first arrow.
  - Move by the first number across, then by the second number up.
  - A minus sign means left, or down.
  parts:
  - kind: place
    ask: Drag the tip to the new taste.
    start: [2, 1]
    right: [3, 4]
    t: Maya
    reply: 2 + 1 is 3 across, and 1 + 3 is 4 up.
    slips:
    - t: [5, 2]
      note: That adds 3 across and 1 up. The film adds 1 across and 3 up.
    - t: [1, 3]
      note: That’s the film on its own. It adds to what she had.
  format: steps
  prompt: Maya’s taste is [2, 1]. She watches one film that adds [1, 3]. Where does her arrow point now?
  reference_answer: 2 + 1 is 3 across, and 1 + 3 is 4 up.
  difficulty: 2
- key: land-the-taste-2
  concept: vector-arithmetic
  kind: check
  dimension: application
  plane:
    x: [-5, 6]
    y: [-4, 6]
    names:
    - action
    - romance
    arrows:
    - at: [-1, 4]
      tone: quiet
  solved:
  - Start at the tip of the first arrow.
  - Move by the first number across, then by the second number up.
  - A minus sign means left, or down.
  parts:
  - kind: place
    ask: Drag the tip to the new taste.
    start: [-1, 4]
    right: [3, 2]
    t: Leo
    reply: −1 + 4 is 3 across, and 4 − 2 is 2 up.
    slips:
    - t: [3, 6]
      note: The film’s second number is −2, so go down 2.
    - t: [-3, 8]
      note: The places got swapped. Across changes by 4, up by −2.
    - t: [4, -2]
      note: That’s the week on its own. It adds to what he had.
  format: steps
  prompt: Leo’s taste is [−1, 4]. A week of car chases adds [4, −2]. Where does his arrow point now?
  reference_answer: −1 + 4 is 3 across, and 4 − 2 is 2 up.
  difficulty: 2
  case_of: land-the-taste
- key: land-the-taste-3
  concept: vector-arithmetic
  kind: check
  dimension: application
  plane:
    x: [-5, 6]
    y: [-4, 6]
    names:
    - action
    - romance
    arrows:
    - at: [1, 2]
      tone: quiet
  solved:
  - “Twice as strong” means times 2.
  - Multiply the first number, then the second.
  - 'Count to the new spot: across, then up.'
  parts:
  - kind: place
    ask: Drag the tip to the new taste.
    start: [1, 2]
    right: [2, 4]
    t: Iris
    reply: Twice 1 across, twice 2 up. Same direction, double the length.
    slips:
    - t: [3, 4]
      note: That adds 2 to each place. Twice as strong means times 2.
    - t: [1, 4]
      note: Only romance got stretched. Both places stretch.
  format: steps
  prompt: Iris’s taste is [1, 2]. The app makes it twice as strong. Where does her arrow point now?
  reference_answer: Twice 1 across, twice 2 up. Same direction, double the length.
  difficulty: 2
  case_of: land-the-taste
- key: land-the-taste-4
  concept: vector-arithmetic
  kind: check
  dimension: application
  plane:
    x: [-5, 6]
    y: [-4, 6]
    names:
    - action
    - romance
    arrows:
    - at: [-2, 1]
      tone: quiet
  solved:
  - Multiply the first number by −1, then the second.
  - 'Times −1 flips the sign: 1 becomes −1, and −2 becomes 2.'
  - 'Count to the new spot: across, then up.'
  parts:
  - kind: place
    ask: Drag the tip to the new taste.
    start: [-2, 1]
    right: [2, -1]
    t: Omar
    reply: 'Times −1 in both places: the same line, the other way.'
    slips:
    - t: [2, 1]
      note: Only action flipped. Times −1 flips both places.
    - t: [1, -2]
      note: The places got swapped. Flip each sign where it stands.
  format: steps
  prompt: Omar’s taste is [−2, 1]. The app multiplies both places by −1. Where does his arrow point now?
  reference_answer: 'Times −1 in both places: the same line, the other way.'
  difficulty: 2
  case_of: land-the-taste
- key: which-arrow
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
    - at: [3, 1]
      t: A
    - at: [-1, 2]
      t: B
    - at: [0, -2]
      t: C
    - at: [2, -1]
      t: D
  solved:
  - 'Read the first number: right if positive, left if negative.'
  - 'Read the second: up if positive, down if negative.'
  - Put your finger on the tip. Does it match?
  parts:
  - kind: choice
    ask: Which arrow is [3, 1]?
    right:
    - A
    wrong:
    - t: B
      note: 'Count the steps again: across first, then up.'
    - t: C
      note: 'Count the steps again: across first, then up.'
    - t: D
      note: 'Count the steps again: across first, then up.'
    reply: '[3, 1] is arrow A.'
    inOrder:
    - A
    - B
    - C
    - D
  - kind: choice
    ask: Which arrow is [−1, 2]?
    right:
    - B
    wrong:
    - t: A
      note: 'Count the steps again: across first, then up.'
    - t: C
      note: 'Count the steps again: across first, then up.'
    - t: D
      note: 'D is [2, −1]: the same numbers with their places swapped.'
    reply: '[−1, 2] is arrow B.'
    inOrder:
    - A
    - B
    - C
    - D
  - kind: choice
    ask: Which arrow is [0, −2]?
    right:
    - C
    wrong:
    - t: A
      note: 'Count the steps again: across first, then up.'
    - t: B
      note: 'Count the steps again: across first, then up.'
    - t: D
      note: 'Count the steps again: across first, then up.'
    reply: '[0, −2] is arrow C.'
    inOrder:
    - A
    - B
    - C
    - D
  format: steps
  prompt: Match each list to its arrow. One arrow is left over.
  reference_answer: Across first, then up. A zero means no move that way.
  difficulty: 2
- key: which-arrow-2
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
    - at: [-2, 0]
      t: A
    - at: [2, -3]
      t: B
    - at: [-3, 2]
      t: C
    - at: [1, 2]
      t: D
  solved:
  - 'Read the first number: right if positive, left if negative.'
  - 'Read the second: up if positive, down if negative.'
  - Put your finger on the tip. Does it match?
  parts:
  - kind: choice
    ask: Which arrow is [2, −3]?
    right:
    - B
    wrong:
    - t: A
      note: 'Count the steps again: across first, then up.'
    - t: C
      note: C is [−3, 2]. Across comes first.
    - t: D
      note: 'Count the steps again: across first, then up.'
    reply: '[2, −3] is arrow B.'
    inOrder:
    - A
    - B
    - C
    - D
  - kind: choice
    ask: Which arrow is [1, 2]?
    right:
    - D
    wrong:
    - t: A
      note: 'Count the steps again: across first, then up.'
    - t: B
      note: 'Count the steps again: across first, then up.'
    - t: C
      note: 'Count the steps again: across first, then up.'
    reply: '[1, 2] is arrow D.'
    inOrder:
    - A
    - B
    - C
    - D
  - kind: choice
    ask: Which arrow is [−2, 0]?
    right:
    - A
    wrong:
    - t: B
      note: 'Count the steps again: across first, then up.'
    - t: C
      note: 'Count the steps again: across first, then up.'
    - t: D
      note: 'Count the steps again: across first, then up.'
    reply: '[−2, 0] is arrow A.'
    inOrder:
    - A
    - B
    - C
    - D
  format: steps
  prompt: Match each list to its arrow. One arrow is left over.
  reference_answer: A minus sign flips that one direction and leaves the other alone.
  difficulty: 2
  case_of: which-arrow
- key: which-arrow-3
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
    - at: [0, 3]
      t: A
    - at: [3, 0]
      t: B
    - at: [-2, -1]
      t: C
    - at: [2, 1]
      t: D
  solved:
  - 'Read the first number: right if positive, left if negative.'
  - 'Read the second: up if positive, down if negative.'
  - Put your finger on the tip. Does it match?
  parts:
  - kind: choice
    ask: Which arrow is [−2, −1]?
    right:
    - C
    wrong:
    - t: A
      note: 'Count the steps again: across first, then up.'
    - t: B
      note: 'Count the steps again: across first, then up.'
    - t: D
      note: D is the same length and points the other way. Check the signs.
    reply: '[−2, −1] is arrow C.'
    inOrder:
    - A
    - B
    - C
    - D
  - kind: choice
    ask: Which arrow is [0, 3]?
    right:
    - A
    wrong:
    - t: B
      note: B is [3, 0], which goes across and never up.
    - t: C
      note: 'Count the steps again: across first, then up.'
    - t: D
      note: 'Count the steps again: across first, then up.'
    reply: '[0, 3] is arrow A.'
    inOrder:
    - A
    - B
    - C
    - D
  - kind: choice
    ask: Which arrow is [2, 1]?
    right:
    - D
    wrong:
    - t: A
      note: 'Count the steps again: across first, then up.'
    - t: B
      note: 'Count the steps again: across first, then up.'
    - t: C
      note: C is [−2, −1]. Check the signs.
    reply: '[2, 1] is arrow D.'
    inOrder:
    - A
    - B
    - C
    - D
  format: steps
  prompt: Match each list to its arrow. One arrow is left over.
  reference_answer: '[−2, −1] is [2, 1] turned around.'
  difficulty: 2
  case_of: which-arrow
- key: which-arrow-4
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
    - at: [1, -2]
      t: A
    - at: [3, 2]
      t: B
    - at: [-2, 1]
      t: C
    - at: [-3, 0]
      t: D
  solved:
  - 'Read the first number: right if positive, left if negative.'
  - 'Read the second: up if positive, down if negative.'
  - Put your finger on the tip. Does it match?
  parts:
  - kind: choice
    ask: Which arrow is [1, −2]?
    right:
    - A
    wrong:
    - t: B
      note: 'Count the steps again: across first, then up.'
    - t: C
      note: C is [−2, 1]. Across comes first.
    - t: D
      note: 'Count the steps again: across first, then up.'
    reply: '[1, −2] is arrow A.'
    inOrder:
    - A
    - B
    - C
    - D
  - kind: choice
    ask: Which arrow is [3, 2]?
    right:
    - B
    wrong:
    - t: A
      note: 'Count the steps again: across first, then up.'
    - t: C
      note: 'Count the steps again: across first, then up.'
    - t: D
      note: 'Count the steps again: across first, then up.'
    reply: '[3, 2] is arrow B.'
    inOrder:
    - A
    - B
    - C
    - D
  - kind: choice
    ask: Which arrow is [−3, 0]?
    right:
    - D
    wrong:
    - t: A
      note: 'Count the steps again: across first, then up.'
    - t: B
      note: 'Count the steps again: across first, then up.'
    - t: C
      note: 'Count the steps again: across first, then up.'
    reply: '[−3, 0] is arrow D.'
    inOrder:
    - A
    - B
    - C
    - D
  format: steps
  prompt: Match each list to its arrow. One arrow is left over.
  reference_answer: Three different directions, read one place at a time.
  difficulty: 2
  case_of: which-arrow
- key: keeps-its-way
  concept: vector-arithmetic
  kind: check
  dimension: application
  solved:
  - Say what each number stands for.
  - 'Try the odd cases: zero, a half, a negative.'
  - One case that breaks it is enough for “not always”.
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Not always
    wrong:
    - t: Yes, always
      note: Look for one case that breaks it.
    reply: One kind of number flips it.
    inOrder:
    - Yes, always
    - Not always
  - kind: choice
    ask: Which number breaks it?
    right:
    - −1
    wrong:
    - t: '0.5'
      note: Half as long, same direction.
    - t: '3'
      note: Three times as long, same direction.
    reply: 'It turns the arrow around: [3, 1] becomes [−3, −1].'
  format: steps
  prompt: '**Claim:** multiplying both places by one number keeps the arrow’s direction.'
  reference_answer: A positive number keeps the direction. A negative one turns the arrow around.
  difficulty: 2
- key: keeps-its-way-2
  concept: vector-arithmetic
  kind: check
  dimension: application
  solved:
  - Say what each number stands for.
  - 'Try the odd cases: zero, a half, a negative.'
  - One case that breaks it is enough for “not always”.
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Yes, always
    wrong:
    - t: Not always
      note: Try to break it. You can’t.
    reply: For any two arrows.
    inOrder:
    - Yes, always
    - Not always
  - kind: choice
    ask: What makes it true?
    right:
    - Each place is plain adding
    wrong:
    - t: Both arrows are equally long
      note: It works for any two lengths.
    - t: The longer arrow goes first
      note: Either one can go first. That’s the point.
    reply: 2 + 5 and 5 + 2 agree in every place, so the tips agree too.
  format: steps
  prompt: '**Claim:** adding two arrows in either order lands on the same spot.'
  reference_answer: Adding works place by place, and plain adding doesn’t care about order.
  difficulty: 2
  case_of: keeps-its-way
- key: keeps-its-way-3
  concept: vector-arithmetic
  kind: check
  dimension: application
  solved:
  - Say what each number stands for.
  - 'Try the odd cases: zero, a half, a negative.'
  - One case that breaks it is enough for “not always”.
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Not always
    wrong:
    - t: Yes, always
      note: Look for one case that breaks it.
    reply: A film can also cancel something.
    inOrder:
    - Yes, always
    - Not always
  - kind: choice
    ask: Maya is [3, 1]. Which film makes her arrow shorter?
    right:
    - '[−2, 0]'
    wrong:
    - t: '[0, 1]'
      note: '[3, 2] is a bit longer.'
    - t: '[1, 0]'
      note: '[4, 1] is longer.'
    reply: '[1, 1] is shorter than [3, 1].'
  format: steps
  prompt: '**Claim:** adding a film to a taste makes its arrow longer.'
  reference_answer: Adding moves the tip. It can move away from the middle, or back towards it.
  difficulty: 2
  case_of: keeps-its-way
- key: adds-up
  concept: shared-order
  kind: check
  dimension: application
  solved:
  - Say what each number stands for.
  - 'Try the odd cases: zero, a half, a negative.'
  - One case that breaks it is enough for “not always”.
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Not always
    wrong:
    - t: Yes, always
      note: Look for one case that breaks it.
    reply: A computer will add anything, meaning or not.
    inOrder:
    - Yes, always
    - Not always
  - kind: choice
    ask: Which pair breaks it?
    right:
    - Two zip codes
    wrong:
    - t: Minutes watched on two nights
      note: Minutes are amounts, so two nights add up fine.
    - t: Money earned and money owed
      note: Owing is a negative amount. The total is what you really have.
    reply: A zip code is a name made of digits. Adding two names gives no place.
  format: steps
  prompt: '**Claim:** two numbers of the same kind add up to something useful.'
  reference_answer: Ask what the number stands for. An amount can be added. A name made of digits can’t.
  difficulty: 2
- key: adds-up-2
  concept: shared-order
  kind: check
  dimension: application
  solved:
  - Say what each number stands for.
  - 'Try the odd cases: zero, a half, a negative.'
  - One case that breaks it is enough for “not always”.
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Not always
    wrong:
    - t: Yes, always
      note: Look for one case that breaks it.
    reply: Length isn’t meaning.
    inOrder:
    - Yes, always
    - Not always
  - kind: choice
    ask: Which pair breaks it?
    right:
    - '[action, romance] and [romance, action]'
    wrong:
    - t: Two [action, romance] lists
      note: Matching places mean the same thing, so this one’s fine.
    - t: A film list and its double
      note: Same order, same meaning. Fine.
    reply: Python will do it, and action lands on romance.
  format: steps
  prompt: '**Claim:** if two lists have the same length, you can add them.'
  reference_answer: Matching places have to mean the same thing before you add them.
  difficulty: 2
  case_of: adds-up
- key: adds-up-3
  concept: shared-order
  kind: check
  dimension: application
  solved:
  - Say what each number stands for.
  - 'Try the odd cases: zero, a half, a negative.'
  - One case that breaks it is enough for “not always”.
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Yes, always
    wrong:
    - t: Not always
      note: Try to break it. You can’t.
    reply: Whatever the amounts are.
    inOrder:
    - Yes, always
    - Not always
  - kind: choice
    ask: What makes it true?
    right:
    - Same places, and both are amounts
    wrong:
    - t: Python adds them without an error
      note: It adds [age, height] to [height, age] without an error too.
    - t: Both lists hold two numbers
      note: The same length isn’t the same meaning.
    reply: Rent adds to rent and food adds to food, and money adds up.
  format: steps
  prompt: '**Claim:** [rent, food] in May plus [rent, food] in June gives you two months of costs.'
  reference_answer: Matching places mean the same thing, and every place holds an amount. That’s all it takes.
  difficulty: 2
  case_of: adds-up
- key: amount-or-name
  concept: shared-order
  kind: check
  dimension: application
  groups:
    An amount, so add it:
    - minutes watched
    - tickets sold
    - money owed
    A name in digits:
    - a zip code
    - a phone number
    - a player’s shirt number
  replies:
  - piece: money owed
    note: Owing is a negative amount. It still adds up.
  - piece: a player’s shirt number
    note: Shirts 7 and 10 don’t make 17 of anything.
  format: sort
  prompt: Which of these can you add up, and which are just names made of digits?
  reference_answer: 'Ask: would the total mean something? Two phone numbers added up reach nobody.'
  difficulty: 2
- key: amount-or-name-2
  concept: shared-order
  kind: check
  dimension: application
  groups:
    An amount, so add it:
    - hours of sleep
    - steps walked
    - change in temperature
    A name in digits:
    - a bus line
    - a student number
    - a room number
  replies:
  - piece: change in temperature
    note: Up 3, then down 5, is down 2. That adds up.
  - piece: a room number
    note: Rooms 12 and 13 don’t make room 25.
  format: sort
  prompt: Which of these can you add up, and which are just names made of digits?
  reference_answer: Hours, steps and changes measure how much. The others only tell things apart.
  difficulty: 2
  case_of: amount-or-name
- key: amount-or-name-3
  concept: shared-order
  kind: check
  dimension: application
  groups:
    An amount, so add it:
    - goals in a season
    - grams of sugar
    - days off left
    A name in digits:
    - a barcode
    - a flight number
    - a locker number
  replies:
  - piece: a barcode
    note: It’s long and exact, and it still only names a product.
  format: sort
  prompt: Which of these can you add up, and which are just names made of digits?
  reference_answer: A barcode tells products apart. Grams tell you how much.
  difficulty: 2
  case_of: amount-or-name
- key: four-numbers
  concept: vector-arithmetic
  kind: check
  dimension: application
  code:
  - 'taste = [2, 5]     # [action, romance]'
  - 'film  = [1, 0]     # one action film'
  - taste = taste + film
  - 'print(taste)       # [2, 5, 1, 0]'
  solved:
  - Say what each place means, in each list.
  - Ask what the code did to each place.
  - The broken place shows you the reason.
  parts:
  - kind: line
    ask: Which line gives the wrong result?
    right: 3
    miss: Lines 1 and 2 hold what they should. Which line made four numbers out of two?
    reply: Line 3 made four numbers out of two.
  - kind: fix
    ask: Fix it.
    text: taste = {{np.array}}(taste) + film
    tiles:
    - t: list
      note: It already is a list. That’s the trouble.
    - t: sorted
      note: Sorting mixes up which place is which.
    reply: '`np.array` turns a plain list into a vector, and vectors add place by place.'
    typed:
    - taste = np.array(taste) + np.array(film)
    - taste = np.array(film) + np.array(taste)
    - taste = taste + np.array(film)
    - taste = np.add(taste, film)
    - taste = [taste[0] + film[0], taste[1] + film[1]]
    slips:
    - t: taste = (taste + film)[:2]
      note: That gives [2, 5]. The film never got added.
    - t: taste = sorted(taste + film)
      note: Sorting mixes up which place is which.
  - kind: choice
    ask: Why did line 3 fail?
    right:
    - Python joined the lists instead
    wrong:
    - t: The lists use different orders
      note: Both lists use the same order here.
    - t: Only one place was stretched
      note: Every place got the same treatment here.
    - t: Some numbers are names, not amounts
      note: Every number here measures an amount.
    - t: The arrows point different ways
      note: Arrows pointing any way can still be added.
    reply: For plain lists, `+` means “glue together”. For arrays, it adds place by place.
  format: steps
  prompt: One action film should turn [2, 5] into [3, 5].
  reference_answer: Plain lists get glued together by `+`. Turn them into arrays, and `+` adds place by place.
  difficulty: 2
- key: four-numbers-2
  concept: vector-arithmetic
  kind: check
  dimension: application
  code:
  - 'leo = np.array([1, 4])   # [action, romance]'
  - '# goal: twice as strong, same direction'
  - leo[1] = leo[1] * 2
  - 'print(leo)               # [1 8]'
  solved:
  - Say what each place means, in each list.
  - Ask what the code did to each place.
  - The broken place shows you the reason.
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 3
    miss: Compare line 4 with the goal in line 2. What changed it?
    reply: Line 3 only touches romance.
  - kind: fix
    ask: Fix it.
    text: leo = {{leo}} * 2
    tiles:
    - t: leo[1]
      note: That’s romance alone again.
    - t: '[1, 1]'
      note: That throws Leo’s taste away and doubles something else.
    reply: The whole arrow gets stretched, both places at once.
    typed:
    - leo = 2 * leo
    - leo = leo + leo
    - leo *= 2
    - leo += leo
    - leo = np.array([2, 8])
    slips:
    - t: leo = leo + 2
      note: That gives [3, 6], which leans more toward action.
    - t: leo[1] = leo[1] * 4
      note: That tilts the arrow even further.
  - kind: choice
    ask: Why did the arrow tilt?
    right:
    - Only one place was stretched
    wrong:
    - t: Python joined the lists instead
      note: There’s no `+` here, and only one list.
    - t: The lists use different orders
      note: There’s only one list here.
    - t: Some numbers are names, not amounts
      note: Every number here measures an amount.
    - t: The arrows point different ways
      note: Arrows pointing any way can still be added.
    reply: Stretching keeps the direction only when every place grows by the same factor.
  format: steps
  prompt: Leo’s taste should get twice as strong and stay the same kind.
  reference_answer: '[1, 4] became [1, 8], a steeper arrow. Doubling both places gives [2, 8].'
  difficulty: 2
  case_of: four-numbers
- key: wrong-ad
  concept: shared-order
  kind: check
  dimension: application
  code:
  - 'maya = np.array([5, 1])   # [action, romance]'
  - 'ad   = np.array([4, 0])   # [romance, action]'
  - maya = maya + ad
  - 'print(maya)               # [9 1]'
  solved:
  - Say what each place means, in each list.
  - Ask what the code did to each place.
  - The broken place shows you the reason.
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 2
    miss: Line 3 adds correctly. Read the comments on the two lists it adds.
    reply: Line 2 puts romance first. Everyone else puts action first.
  - kind: fix
    ask: Fix it.
    text: ad = np.array([0, {{4}}])
    tiles:
    - t: '0'
      note: That makes an ad with nothing in it.
    - t: '-4'
      note: That turns a romance ad into a dislike of romance.
    reply: Now the 4 stands where romance belongs.
    typed:
    - ad = np.array([4, 0])[::-1]
    slips:
    - t: ad = np.array([2, 2])
      note: Half of it still counts as action. The ad has none.
    - t: ad = np.array([-4, 0])
      note: That turns a romance ad into a dislike of action.
  - kind: choice
    ask: Why did romance count as action?
    right:
    - The lists use different orders
    wrong:
    - t: Python joined the lists instead
      note: These are arrays, so `+` already adds them place by place.
    - t: Only one place was stretched
      note: Every place got the same treatment here.
    - t: Some numbers are names, not amounts
      note: Every number here measures an amount.
    - t: The arrows point different ways
      note: Arrows pointing any way can still be added.
    reply: The partner puts romance first. Adding trusts the place, not the comment.
  format: steps
  prompt: A partner’s romance ad raised Maya’s action score.
  reference_answer: Adding trusts the place. Put both lists in the same order first.
  difficulty: 2
- key: wrong-ad-2
  concept: shared-order
  kind: check
  dimension: application
  code:
  - 'a = np.array([20742, 118])  # [zip code, minutes]'
  - 'b = np.array([10001, 95])   # [zip code, minutes]'
  - total = a + b
  - 'print(total)                # [30743   213]'
  solved:
  - Say what each place means, in each list.
  - Ask what the code did to each place.
  - The broken place shows you the reason.
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 3
    miss: Lines 1 and 2 are fine as records. Which line treats the whole record as amounts?
    reply: Line 3 adds the zip codes too.
  - kind: fix
    ask: Fix it.
    text: total = a[1] + {{b[1]}}
    tiles:
    - t: b[0]
      note: That adds minutes to a zip code.
    - t: b
      note: That still drags the zip code along.
    reply: Only the minutes get added.
    typed:
    - total = b[1] + a[1]
    - total = (a + b)[1]
    slips:
    - t: total = (a + b) / 2
      note: An average zip code still isn’t a place.
    - t: total = list(a) + list(b)
      note: That glues them into four numbers.
  - kind: choice
    ask: Why is 30743 nonsense?
    right:
    - Some numbers are names, not amounts
    wrong:
    - t: Python joined the lists instead
      note: These are arrays, so `+` already adds them place by place.
    - t: The lists use different orders
      note: Both lists use the same order here.
    - t: Only one place was stretched
      note: Every place got the same treatment here.
    - t: The arrows point different ways
      note: Arrows pointing any way can still be added.
    reply: A zip code names a place. Only the second place holds an amount.
  format: steps
  prompt: This report should say how many minutes two people watched.
  reference_answer: A zip code is a name made of digits. Add the minutes and leave the names alone.
  difficulty: 2
  case_of: wrong-ad
- key: likes-to-dislikes
  concept: vector-arithmetic
  kind: check
  dimension: application
  code:
  - 'omar = np.array([-1, 3])   # [action, romance]'
  - omar = omar * -1
  - 'print(omar)                # [ 1 -3]'
  solved:
  - Say what each place means, in each list.
  - Ask what the code did to each place.
  - The broken place shows you the reason.
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 0
    miss: It’s all in order this time. Check each line against the goal.
    reply: Nothing’s wrong here.
  - kind: choice
    ask: How do you know it’s fine?
    right:
    - Both places flipped, sizes stayed
    wrong:
    - t: The code ran without an error
      note: So did every broken one you’ve seen.
    - t: The numbers are still small
      note: Small wrong numbers are common.
    reply: −1 times each place turns the arrow around and keeps its length.
  format: steps
  prompt: 'Omar’s taste should turn around: likes become dislikes.'
  reference_answer: Times −1 flips every place. The arrow turns around and keeps its length.
  difficulty: 2
- key: likes-to-dislikes-2
  concept: vector-arithmetic
  kind: check
  dimension: application
  code:
  - 'nia = np.array([2, -3])    # [action, romance]'
  - nia = nia - 1
  - 'print(nia)                 # [ 1 -4]'
  solved:
  - Say what each place means, in each list.
  - Ask what the code did to each place.
  - The broken place shows you the reason.
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 2
    miss: Line 1 is Nia’s taste, as given. Compare what line 3 prints with [−2, 3].
    reply: Line 2 takes 1 away from each place.
  - kind: fix
    ask: Fix it.
    text: nia = nia * {{-1}}
    tiles:
    - t: '1'
      note: Times 1 changes nothing.
    - t: '0'
      note: 'That wipes the taste out: [0, 0].'
    reply: 'Times −1 flips both signs: [−2, 3].'
    typed:
    - nia = -nia
    - nia = -1 * nia
    - nia *= -1
    - nia = 0 - nia
    - nia = np.array([-2, 3])
    slips:
    - t: nia = nia * -2
      note: It turns around, and it gets twice as long too.
    - t: nia = nia[::-1]
      note: That swaps the two places. It doesn’t turn the arrow around.
  - kind: choice
    ask: Why did line 2 fail?
    right:
    - Taking 1 away slides the tip
    wrong:
    - t: The places are in the wrong order
      note: Action comes first all the way through.
    - t: The taste had a negative in it
      note: Negatives are fine. Times −1, −3 becomes 3.
    reply: Turning around is a stretch by −1. Subtracting moves the tip somewhere else.
  format: steps
  prompt: 'Nia’s taste should turn around: likes become dislikes.'
  reference_answer: To turn an arrow around, multiply every place by −1.
  difficulty: 2
  case_of: likes-to-dislikes
- key: likes-to-dislikes-3
  concept: vector-arithmetic
  kind: check
  dimension: application
  code:
  - 'nia  = np.array([1, 2])    # [action, romance]'
  - nia  = nia + np.array([2, 0])
  - nia  = nia + np.array([0, 1])
  - 'print(nia)                 # [3 3]'
  solved:
  - Say what each place means, in each list.
  - Ask what the code did to each place.
  - The broken place shows you the reason.
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 0
    miss: It’s all in order this time. Check each line against the goal.
    reply: Nothing’s wrong here.
  - kind: choice
    ask: How do you know it’s fine?
    right:
    - 'Each place adds up: 1 + 2 and 2 + 1'
    wrong:
    - t: The code ran without an error
      note: So did every broken one you’ve seen.
    - t: Both places came out equal
      note: That’s a coincidence, not a check.
    reply: Three across, three up, just as it says.
  format: steps
  prompt: Two films should add to Nia’s taste, one after the other.
  reference_answer: 'Check it by hand: action 1 + 2 + 0 = 3, romance 2 + 0 + 1 = 3.'
  difficulty: 2
  case_of: likes-to-dislikes
- key: vectors-recall-1
  concept: vector-arithmetic
  kind: end_check
  stage: recall
  dimension: recall
  text: 3 × [2, −1] = [{{6}}, {{−3}}]
  decoys:
  - '5'
  - −1
  - '3'
  replies:
  - piece: −1
    gap: 2
    note: The second place gets stretched too.
  - piece: '5'
    gap: 1
    note: That adds 3. Stretching multiplies.
  format: blanks
  prompt: Work out 3 × [2, −1].
  reference_answer: 'Every place is multiplied by 3: 3 × 2 = 6 and 3 × −1 = −3.'
  difficulty: 1
- key: vectors-recall-2
  concept: vector-arithmetic
  kind: end_check
  stage: recall
  dimension: application
  text: Go {{2}} steps to the {{left}}, then {{4}} steps up.
  decoys:
  - right
  - '1'
  - '5'
  replies:
  - piece: right
    note: 1 is less than 3, so you go back.
    gap: 2
  - piece: '5'
    note: That’s where you end. You already start 1 up.
    gap: 3
  format: blanks
  prompt: You stand at [3, 1] and want to get to [1, 5]. Which arrow takes you there?
  reference_answer: 1 − 3 = −2, which is 2 to the left. 5 − 1 = 4, which is up.
  difficulty: 2
- key: vectors-apply-1
  concept: vector-arithmetic
  kind: end_check
  stage: apply
  dimension: application
  answer: 6
  tolerance: 0
  format: numeric
  prompt: A taste is [1, 5]. Two films each add [2, −1]. Then everything is doubled. What is the **second** number?
  reference_answer: 5 − 1 − 1 = 3, and doubled that is 6. The whole list is [10, 6].
  difficulty: 2
- key: vectors-distinguish-1
  concept: vector-arithmetic
  kind: end_check
  stage: distinguish
  dimension: analysis
  groups:
    Same direction:
    - × 3 in both places
    - × 0.5 in both places
    Turned around:
    - × −1 in both places
    Tilted:
    - + 3 in both places
    - × 3 in the first place only
  replies:
  - piece: + 3 in both places
    note: '[5, 7] is flatter than [2, 4]. Adding isn’t stretching.'
  format: sort
  prompt: Each change starts from [2, 4]. What does it do to the arrow?
  reference_answer: Only multiplying every place by one number keeps the arrow on its line.
  difficulty: 3
- key: vectors-transfer-1
  concept: vector-arithmetic
  kind: end_check
  stage: transfer
  dimension: application
  text: '[{{11}}, {{5}}]'
  decoys:
  - '12'
  - '6'
  - '7'
  - '9'
  format: blanks
  prompt: 'A recipe is [flour, water] in cups: [4, 2]. You make it three times and spill [1, 1] at the end. What
    is left?'
  reference_answer: Three recipes are [12, 6]. Take away [1, 1] and [11, 5] is left.
  difficulty: 3
- key: order-recall-1
  concept: shared-order
  kind: end_check
  stage: recall
  dimension: application
  answer: 9
  tolerance: 0
  format: numeric
  prompt: Ana writes [rent, food] = [5, 2]. Ben writes [food, rent] = [3, 4]. How much rent do they pay together?
  reference_answer: 'Ben’s rent stands second: 5 + 4 = 9. Adding place by place gives 8, which is rent plus food.'
  difficulty: 2
- key: order-apply-1
  concept: shared-order
  kind: end_check
  stage: apply
  dimension: application
  text: '[{{5}}, {{2}}]'
  decoys:
  - '3'
  - '7'
  format: blanks
  prompt: 'Our lists are [rooms, bathrooms]. A partner sends [bathrooms, rooms]: [2, 5]. Put their house in our
    order.'
  reference_answer: 'In our order, rooms come first: 5 rooms, 2 bathrooms.'
  difficulty: 2
- key: order-distinguish-1
  concept: shared-order
  kind: end_check
  stage: distinguish
  dimension: analysis
  groups:
    Means something:
    - '[wins, losses] + [wins, losses]'
    - '[rent, food] + [rent, food]'
    Means nothing:
    - '[age, height] + [height, age]'
    - '[zip code, minutes] + [zip code, minutes]'
  replies:
  - piece: '[zip code, minutes] + [zip code, minutes]'
    note: The minutes add up, but the zip codes turn into nonsense.
  format: sort
  prompt: Each sum runs without an error. Which results mean something?
  reference_answer: 'Same order isn’t enough: every place also has to hold an amount.'
  difficulty: 3
- key: order-transfer-1
  concept: shared-order
  kind: end_check
  stage: transfer
  dimension: application
  options:
  - text: '[3, 5] and [5, 3]'
    correct: true
  - text: '[3, 5] and [3, 5]'
    note: Then both forms would use the same order.
  - text: '[5, 3] and [5, 3]'
    note: Then both forms would put the month first.
  format: choice
  prompt: A form saves dates as [day, month]. A second form saves them as [month, day]. Both write 3 May. Which
    pair of lists do you find in the file?
  reference_answer: The same day, two lists. Without the agreement next to it, nobody can tell which is which.
  difficulty: 3
- key: order-connect-1
  concept: shared-order
  kind: end_check
  stage: connect
  dimension: synthesis
  code: true
  lines:
  - '# order: [action, romance]'
  - rain = np.array([4, 1])
  - rain = rain * 2
  wrong: 1
  fix: rain = np.array([1, 4])
  decoys:
  - rain = np.array([4, 1]) * -1
  - rain = np.array([4, 4])
  replies:
  - piece: rain = np.array([4, 4])
    note: It has 1 action, not 4.
  format: fix
  prompt: Paris Rain has 1 action and 4 romance. The program should make it twice as strong. It comes out as a car
    chase. Fix the wrong line.
  reference_answer: 'The agreement says action first: 1, then 4. Doubled, that’s [2, 8].'
  difficulty: 3
---
## Which way is [3, 1]? {#arrows}
<!-- locator: Idea 1 -->
<!-- concept: vector-arithmetic -->
<!-- short -->

A café is 3 blocks east and 1 north. CineMatch lists films the same way: [action, romance].

Crash Street is [3, 1]. Letters to June is [1, 3].

<!-- figure: 1 -->

### Grab the tip
This is Crash Street. Its list changes as you move it.

<!-- figure: 2 -->

### What the order did
Here they are together: [3, 1] and [1, 3].

<!-- figure: 3 -->

<!-- task: busy-weekend -->

<!-- task: land-the-taste -->

<!-- task: which-arrow -->

<!-- task: keeps-its-way -->

## Everyone needs the same order {#order}
<!-- locator: Idea 2 -->
<!-- concept: shared-order -->
<!-- short -->

### The love story action fans got
Letters to June is a love story. Somebody typed romance first.

<!-- figure: 1 -->

### Same slip, in code
`np.array` turns a plain list into a vector that Python can do math with. It prints without commas: `[3 1]`.

<!-- figure: 2 -->

<!-- task: adds-up -->

<!-- task: amount-or-name -->

## Put it together {#together}
<!-- locator: Idea 3 -->
<!-- concept: vector-arithmetic -->
<!-- short -->

### It ran. It’s wrong.
From here on, each program runs without an error. Find the line that breaks it, fix that line, then say why. Sometimes nothing’s wrong.

<!-- task: four-numbers -->

<!-- task: wrong-ad -->

<!-- task: likes-to-dislikes -->

### Tell a friend
A vector is an ordered list drawn as an arrow, and every place keeps its own job.

Next puzzle: stretch and add only these two arrows. Can you land on **any** spot on the map?

<!-- figure: 4 -->

## Lists that point somewhere {#full-arrows}
<!-- locator: Full text -->

CineMatch gives every film a list of two numbers: how much **action**, then how much **romance**. Crash Street is [3, 1]. Letters to June is [1, 3].

Draw a list as an arrow. Start in the middle of the grid. The first number says how far to go across, and the second says how far to go up. A minus sign means left, or down. So [3, 1] leans to the right, and [1, 3] climbs.

A list like this is called a **vector**. The order is part of what it says. Swap the two numbers and you have a different film.

**Adding** works place by place: [1, 3] + [3, 1] = [4, 4]. On the map, you walk the second arrow from the tip of the first. Either one can go first, and you end up on the same spot.

**Stretching** multiplies every place by the same number: 2 × [4, 4] = [8, 8]. The arrow gets longer and keeps its direction. A number between 0 and 1 makes it shorter. A negative number turns it around. Stretch only one place and the arrow tilts, so it now stands for a different taste.

## Everyone needs the same order {#full-order}
<!-- locator: Full text -->

Letters to June is a love story. Someone typed it as [3, 1], with romance first. The app has no idea what that person meant. It only sees places, and the first place means action. So June landed exactly on top of Crash Street, and action fans got a love story.

Three questions catch most mistakes of this kind:

1. **What does each place stand for?** Write it down next to the list: `# [action, romance]`.
2. **Do both lists use that order?** Python adds [action, romance] to [romance, action] without a word.
3. **Is every number an amount?** Minutes, money and changes add up. Zip codes and phone numbers are names made of digits, and adding two names means nothing.

One more trap waits in Python itself. For plain lists, `+` glues them together: `[2, 5] + [1, 0]` is `[2, 5, 1, 0]`. Turn them into arrays with `np.array`, and `+` adds place by place.

A program that runs without an error has only shown that the shapes fit. Whether the answer means something is for you to check.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Vectors and linear combinations](https://understandinglinearalgebra.org/sec-vectors-lin-combs.html) in Understanding Linear Algebra by David Austin, an open textbook.
- [Vectors](https://textbooks.math.gatech.edu/ila/vectors.html) in Interactive Linear Algebra by Dan Margalit and Joseph Rabinoff, an open textbook with pictures you can turn.
