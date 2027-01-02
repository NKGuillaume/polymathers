---
slug: do-we-need-all-three
title: Do we need all three?
objectives:
- Find the arrow that the others can already make
- Say why a spare gives many recipes for one spot
- Ask again after you drop one
concepts:
- linear-independence
retired:
- fine-on-paper
- one-too-many
- one-too-few
- nothing-is-lost
- basis-recall-1
- basis-apply-1
- basis-distinguish-1
- basis-transfer-1
- basis-connect-1
exercises:
- key: three-on-a-flat-map
  concept: linear-independence
  kind: check
  dimension: application
  plane:
    x: [-1, 4]
    y: [-1, 4]
    arrows:
    - at: [2, 1]
      t: '[2, 1]'
    - at: [1, 2]
      t: '[1, 2]'
    - at: [3, 3]
      t: '[3, 3]'
  confidence: true
  solved:
  - For two arrows, run the same-line test.
  - For three, try to mix one from the others.
  - If you can, there’s a spare.
  parts:
  - kind: choice
    ask: Are they independent, so that none is a mix of the others?
    right:
    - 'No: [3, 3] is the first two added'
    wrong:
    - t: 'Yes: they all point differently'
      note: So did date night, and it was a spare.
    - t: 'No: the arrows aren’t at right angles'
      note: Slanted arrows can be independent.
    reply: It’s a mix of the others, so it’s a spare.
  format: steps
  prompt: '[2, 1], [1, 2] and [3, 3]. No two share a line.'
  reference_answer: It’s a mix of the others, so it’s a spare.
  difficulty: 2
- key: three-on-a-flat-map-2
  concept: linear-independence
  kind: check
  dimension: application
  plane:
    x: [-1, 4]
    y: [-1, 3]
    arrows:
    - at: [1, 0]
      t: '[1, 0]'
    - at: [1, 2]
      t: '[1, 2]'
  confidence: true
  solved:
  - For two arrows, run the same-line test.
  - For three, try to mix one from the others.
  - If you can, there’s a spare.
  parts:
  - kind: choice
    ask: Are they independent, so that none is a mix of the others?
    right:
    - 'Yes: neither is a stretch of the other'
    wrong:
    - t: 'No: they lean the same way'
      note: Leaning together isn’t sharing a line.
    - t: 'No: one of them has a zero'
      note: A zero in one place is fine.
    reply: No amount of [1, 0] ever climbs.
  format: steps
  prompt: '[1, 0] and [1, 2].'
  reference_answer: No amount of [1, 0] ever climbs.
  difficulty: 2
  case_of: three-on-a-flat-map
- key: three-on-a-flat-map-3
  concept: linear-independence
  kind: check
  dimension: application
  plane:
    x: [-5, 4]
    y: [-3, 2]
    arrows:
    - at: [2, 1]
      t: '[2, 1]'
    - at: [-4, -2]
      t: '[−4, −2]'
  confidence: true
  solved:
  - For two arrows, run the same-line test.
  - For three, try to mix one from the others.
  - If you can, there’s a spare.
  parts:
  - kind: choice
    ask: Are they independent, so that none is a mix of the others?
    right:
    - 'No: the second is −2 of the first'
    wrong:
    - t: 'Yes: they point opposite ways'
      note: Opposite ways, one line.
    - t: 'Yes: two arrows for two numbers'
      note: The count is right and the directions repeat.
    reply: Backward along the same line is still the same line.
  format: steps
  prompt: '[2, 1] and [−4, −2].'
  reference_answer: Backward along the same line is still the same line.
  difficulty: 2
  case_of: three-on-a-flat-map
- key: three-on-a-flat-map-4
  concept: linear-independence
  kind: check
  dimension: application
  plane:
    x: [-1, 4]
    y: [-1, 4]
    arrows:
    - at: [1, 3]
      t: '[1, 3]'
    - at: [2, 0]
      t: '[2, 0]'
  confidence: true
  solved:
  - For two arrows, run the same-line test.
  - For three, try to mix one from the others.
  - If you can, there’s a spare.
  parts:
  - kind: choice
    ask: Are they independent, so that none is a mix of the others?
    right:
    - 'No: [0, 0] is a mix of the others'
    wrong:
    - t: 'Yes: [0, 0] takes no room'
      note: It takes a slot and adds no direction.
    - t: 'Yes: no two are doubles'
      note: '[0, 0] is 0 times each of them.'
    reply: Zero of each makes [0, 0], so it’s always a spare.
  format: steps
  prompt: '[1, 3], [2, 0] and [0, 0].'
  reference_answer: Zero of each makes [0, 0], so it’s always a spare.
  difficulty: 2
  case_of: three-on-a-flat-map
- key: write-the-test
  concept: linear-independence
  kind: check
  dimension: application
  solved:
  - Same line means the two products match.
  - Without a spare, two arrows lie on two different lines.
  - So the products must differ.
  parts:
  - kind: fix
    ask: Which piece goes in the gap?
    text: no_spare = v[0]*w[1] {{!=}} v[1]*w[0]
    tiles:
    - t: ==
      note: That says True when they share a line.
    - t: '>'
      note: Smaller is just as good as bigger. Only equal is bad.
    - t: +
      note: That adds the products. It never compares them.
    reply: Different products, different lines, so no spare.
  - kind: choice
    ask: What does it say for [1, 2] and [3, 6]?
    right:
    - 'False: 1 × 6 and 2 × 3 match'
    wrong:
    - t: 'True: the lists differ'
      note: Different lists can still share a line.
    reply: They share a line, so one of them is a spare.
  format: steps
  prompt: '`v` and `w` are two arrows. Finish the line, so that it says True when neither is a spare.'
  reference_answer: Matching products mean one line, and one line means a spare.
  difficulty: 2
- key: write-the-test-2
  concept: linear-independence
  kind: check
  dimension: application
  solved:
  - Same line means the two products match.
  - A spare on a flat map lies on the other arrow’s line.
  - So here the products must match.
  parts:
  - kind: fix
    ask: Which piece goes in the gap?
    text: spare = v[0]*w[1] == {{v[1]*w[0]}}
    tiles:
    - t: v[0]*w[0]
      note: That multiplies the two first numbers. Cross over instead.
    - t: v[1]*w[1]
      note: That multiplies the two second numbers. Cross over instead.
    reply: Matching products mean one line, so w adds nothing.
    typed:
    - spare = v[0]*w[1] == w[0]*v[1]
    - spare = v[1]*w[0] == v[0]*w[1]
    - spare = v[0]*w[1] - v[1]*w[0] == 0
    - spare = not v[0]*w[1] != v[1]*w[0]
  - kind: choice
    ask: What does it say for [2, 1] and [1, 2]?
    right:
    - 'False: 2 × 2 and 1 × 1 differ'
    wrong:
    - t: 'True: the same two numbers'
      note: Swapped places give a different line.
    reply: Two different lines, so w is needed.
  format: steps
  prompt: '`v` and `w` are two arrows. Finish the line, so that it says True when w is a spare.'
  reference_answer: 'Cross over: the first number of one with the second number of the other.'
  difficulty: 2
  case_of: write-the-test
- key: write-the-test-3
  concept: linear-independence
  kind: check
  dimension: application
  solved:
  - Same line means the two products match.
  - A spare on a flat map lies on the other arrow’s line.
  - So here the products must match.
  parts:
  - kind: number
    ask: What is the missing number?
    right: 10
    reply: '[4, 10] is [2, 5] doubled.'
    slips:
    - t: 7
      note: Adding 2 to both places tilts the arrow. Multiply instead.
  format: steps
  prompt: '[2, 5] and [4, ?] should hide a spare.'
  reference_answer: 'One is a spare when they share a line: [4, 10] is [2, 5] doubled.'
  difficulty: 2
  case_of: write-the-test
- key: write-the-test-4
  concept: linear-independence
  kind: check
  dimension: application
  solved:
  - Same line means the two products match.
  - A spare on a flat map lies on the other arrow’s line.
  - So here the products must match.
  parts:
  - kind: number
    ask: What is the missing number?
    right: -6
    reply: '[−6, 2] is −2 times [3, −1].'
    slips:
    - t: 6
      note: 'Check the signs: [6, 2] climbs and [3, −1] falls.'
  format: steps
  prompt: '[3, −1] and [?, 2] should hide a spare.'
  reference_answer: 'One is a spare when they share a line: [−6, 2] is −2 times [3, −1].'
  difficulty: 2
  case_of: write-the-test
- key: who-can-go
  concept: linear-independence
  kind: check
  dimension: analysis
  solved:
  - 'Ask of each one: can the others rebuild it?'
  - After you drop one, ask again. The answers can change.
  - Stop when nobody left can be rebuilt.
  parts:
  - kind: choice
    ask: Which of the three is a spare?
    right:
    - Any one of them
    wrong:
    - t: Only the difference
      note: Sun and difference give you the shade too.
    - t: 'None: all three differ'
      note: Different isn’t the same as needed.
    reply: Any two of them rebuild the third, so you choose which one goes.
  - kind: choice
    ask: The difference gets deleted. Can one more go?
    right:
    - 'No: sun can’t rebuild shade'
    wrong:
    - t: 'Yes: shade, it’s the smaller one'
      note: Size never decides it. What would rebuild the shade?
    - t: 'Yes: either one of the two'
      note: That was true while the difference was there.
    reply: With the difference gone, both are needed.
  format: steps
  prompt: 'A weather station stores three numbers: the temperature in the sun, the temperature in the shade, and the
    difference between them.'
  reference_answer: Being a spare depends on who else is there. Drop one, then ask again.
  difficulty: 3
- key: who-can-go-2
  concept: linear-independence
  kind: check
  dimension: analysis
  solved:
  - 'Ask of each one: can the others rebuild it?'
  - After you drop one, ask again. The answers can change.
  - Stop when nobody left can be rebuilt.
  parts:
  - kind: choice
    ask: Which of the three is a spare?
    right:
    - Any one of them
    wrong:
    - t: Only how long it took
      note: Start and length give you the finish too.
    - t: Only the finish
      note: Start and finish give you the length too.
    reply: Any two of them rebuild the third.
  - kind: choice
    ask: The start gets deleted. Can one more go?
    right:
    - 'No: the length can’t rebuild the finish'
    wrong:
    - t: 'Yes: the length, it was worked out'
      note: Without the start, nothing else can work it out.
    - t: 'Yes: the finish'
      note: The length alone doesn’t say when the run ended.
    reply: Now both are needed.
  format: steps
  prompt: 'A running app stores three times: the start, the finish, and how long the run took.'
  reference_answer: Being a spare depends on who else is there. Drop one, then ask again.
  difficulty: 3
  case_of: who-can-go
- key: who-can-go-3
  concept: linear-independence
  kind: check
  dimension: analysis
  solved:
  - 'Ask of each one: can the others rebuild it?'
  - After you drop one, ask again. The answers can change.
  - Stop when nobody left can be rebuilt.
  parts:
  - kind: choice
    ask: Which of the three is a spare?
    right:
    - Any one of them
    wrong:
    - t: Only [1, 1, 2]
      note: Take [0, 1, 1] away from it, and you get [1, 0, 1].
    - t: 'None: no two share a line'
      note: Two at a time isn’t enough. Add the first two.
    reply: The third is the first two added, so any two rebuild the one that’s missing.
  - kind: choice
    ask: '[1, 1, 2] gets dropped. Can one more go?'
    right:
    - 'No: neither is a stretch of the other'
    wrong:
    - t: 'Yes: [0, 1, 1]'
      note: Which stretch of [1, 0, 1] would give it back?
    - t: 'Yes: either one'
      note: That was true while the third was there.
    reply: Two lines, two arrows, no spare.
  format: steps
  prompt: Your arrows are [1, 0, 1], [0, 1, 1] and [1, 1, 2].
  reference_answer: '[1, 1, 2] is the first two added. Once it’s gone, the other two are both needed.'
  difficulty: 3
  case_of: who-can-go
- key: more-than-a-copy
  concept: linear-independence
  kind: check
  dimension: application
  code:
  - price = np.array([10, 20, 40])
  - ship = np.array([5, 3, 4])
  - total = np.array([15, 23, 44])
  - is_spare = all(total == price)
  - 'print(is_spare)      # False'
  solved:
  - What does the check compare, in plain words?
  - Name every way a column could be rebuilt.
  - Which of those ways would it miss?
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 4
    miss: The three columns are right. Which line decides what counts as a spare?
    reply: Line 4 only asks whether total is a copy of price.
  - kind: fix
    ask: Fix it.
    text: is_spare = all(total == {{price + ship}})
    tiles:
    - t: ship
      note: That’s looking for a copy again.
    - t: price * 2
      note: That gives [20, 40, 80]. It only tries one stretch.
    reply: Now it asks whether a mix gives total back.
    typed:
    - is_spare = all(total == ship + price)
    - is_spare = all(total - price == ship)
    - is_spare = all(total - ship == price)
  - kind: choice
    ask: What did the first check miss?
    right:
    - A mix of two columns
    wrong:
    - t: A column of zeros
      note: There are no zeros in this table.
    - t: A column that was too short
      note: All three columns have three numbers.
    reply: A copy is only the simplest kind of spare.
  format: steps
  prompt: This looks for a column that the others can rebuild. In every row, total is price plus shipping. The check
    finds nothing.
  reference_answer: A spare is any mix of the others. A copy is just one example.
  difficulty: 2
- key: more-than-a-copy-2
  concept: linear-independence
  kind: check
  dimension: application
  code:
  - minutes = np.array([90, 120, 100])
  - seconds = np.array([5400, 7200, 6000])
  - is_spare = all(seconds == minutes)
  - 'print(is_spare)      # False'
  solved:
  - What does the check compare, in plain words?
  - Name every way a column could be rebuilt.
  - Which of those ways would it miss?
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 3
    miss: Both columns are right. Which line decides what counts as a spare?
    reply: Line 3 only asks whether the two are equal.
  - kind: fix
    ask: Fix it.
    text: is_spare = all(seconds == {{minutes * 60}})
    tiles:
    - t: minutes + 60
      note: Adding 60 to each row isn’t a stretch. 90 would become 150.
    - t: minutes / 60
      note: That turns minutes into hours.
    reply: Every number is 60 times its partner, so one column is enough.
    typed:
    - is_spare = all(seconds == 60 * minutes)
    - is_spare = all(seconds / 60 == minutes)
    - is_spare = all(minutes == seconds / 60)
  - kind: choice
    ask: What did the first check miss?
    right:
    - A stretched copy
    wrong:
    - t: A mix of three columns
      note: There are only two columns here.
    - t: A rounding error
      note: These numbers divide evenly.
    reply: Two columns on one line hold the same news.
  format: steps
  prompt: This looks for a column that the other one can rebuild. The film lengths are stored twice, in minutes and in
    seconds. The check finds nothing.
  reference_answer: A stretched copy shares a line with the first column, so it’s a spare.
  difficulty: 2
  case_of: more-than-a-copy
- key: back-to-reach
  concept: vector-span
  kind: check
  dimension: application
  plane:
    x: [-1, 5]
    y: [-1, 5]
    arrows:
    - at: [1, 0]
      t: '[1, 0]'
    - at: [1, 2]
      t: '[1, 2]'
    stars:
    - at: [1, 4]
      t: '[1, 4]'
  solved:
  - 'Check: do the arrows share a line?'
  - If they don’t, find the amounts that land on the star.
  - Are those amounts allowed?
  parts:
  - kind: choice
    ask: Can you reach it?
    right:
    - 'No: [1, 0] must run backward'
    wrong:
    - t: 'Yes: they span the whole map'
      note: Only when amounts can be negative. Read the limit.
    - t: 'No: they share a line'
      note: One is flat and the other climbs.
    reply: It takes 2 of [1, 2], then −1 of [1, 0].
  format: steps
  prompt: These amounts can’t go below zero. Your moves are [1, 0] and [1, 2]. The star is at [1, 4].
  reference_answer: It takes 2 of [1, 2], then −1 of [1, 0].
  difficulty: 2
- key: back-to-search
  concept: vector-span
  kind: check
  dimension: application
  code:
  - v, w, goal = [1, 1], [1, -1], [6, 0]
  - amounts = range(-4, 3)
  - found = search(v, w, goal, amounts)
  - 'print(found)         # False'
  solved:
  - Draw the arrows. Do they share a line?
  - Work out the amounts the goal needs.
  - Does the code allow those amounts?
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 2
    miss: The arrows and the goal are given. Which line decides what gets tried?
    reply: Line 2 stops at 2.
  - kind: fix
    ask: Fix it.
    text: amounts = range(-4, {{4}})
    tiles:
    - t: '3'
      note: So close. `range` stops one before its last number.
    - t: '0'
      note: That only tries negative amounts.
    reply: 3 is the largest amount it needs, and `range` stops one before its last number.
    typed:
    - amounts = range(0, 4)
    - amounts = range(0, 5)
    - amounts = range(0, 6)
    - amounts = range(0, 7)
    - amounts = range(0, 10)
    - amounts = range(0, 11)
    - amounts = range(0, 20)
    - amounts = range(0, 21)
    - amounts = range(0, 100)
    - amounts = range(0, 101)
    - amounts = range(1, 4)
    - amounts = range(1, 5)
    - amounts = range(1, 6)
    - amounts = range(1, 7)
    - amounts = range(1, 10)
    - amounts = range(1, 11)
    - amounts = range(1, 20)
    - amounts = range(1, 21)
    - amounts = range(1, 100)
    - amounts = range(1, 101)
    - amounts = range(2, 4)
    - amounts = range(2, 5)
    - amounts = range(2, 6)
    - amounts = range(2, 7)
    - amounts = range(2, 10)
    - amounts = range(2, 11)
    - amounts = range(2, 20)
    - amounts = range(2, 21)
    - amounts = range(2, 100)
    - amounts = range(2, 101)
    - amounts = range(3, 4)
    - amounts = range(3, 5)
    - amounts = range(3, 6)
    - amounts = range(3, 7)
    - amounts = range(3, 10)
    - amounts = range(3, 11)
    - amounts = range(3, 20)
    - amounts = range(3, 21)
    - amounts = range(3, 100)
    - amounts = range(3, 101)
    - amounts = range(-1, 4)
    - amounts = range(-1, 5)
    - amounts = range(-1, 6)
    - amounts = range(-1, 7)
    - amounts = range(-1, 10)
    - amounts = range(-1, 11)
    - amounts = range(-1, 20)
    - amounts = range(-1, 21)
    - amounts = range(-1, 100)
    - amounts = range(-1, 101)
    - amounts = range(-2, 4)
    - amounts = range(-2, 5)
    - amounts = range(-2, 6)
    - amounts = range(-2, 7)
    - amounts = range(-2, 10)
    - amounts = range(-2, 11)
    - amounts = range(-2, 20)
    - amounts = range(-2, 21)
    - amounts = range(-2, 100)
    - amounts = range(-2, 101)
    - amounts = range(-3, 4)
    - amounts = range(-3, 5)
    - amounts = range(-3, 6)
    - amounts = range(-3, 7)
    - amounts = range(-3, 10)
    - amounts = range(-3, 11)
    - amounts = range(-3, 20)
    - amounts = range(-3, 21)
    - amounts = range(-3, 100)
    - amounts = range(-3, 101)
    - amounts = range(-4, 4)
    - amounts = range(-4, 5)
    - amounts = range(-4, 6)
    - amounts = range(-4, 7)
    - amounts = range(-4, 10)
    - amounts = range(-4, 11)
    - amounts = range(-4, 20)
    - amounts = range(-4, 21)
    - amounts = range(-4, 100)
    - amounts = range(-4, 101)
    - amounts = range(-5, 4)
    - amounts = range(-5, 5)
    - amounts = range(-5, 6)
    - amounts = range(-5, 7)
    - amounts = range(-5, 10)
    - amounts = range(-5, 11)
    - amounts = range(-5, 20)
    - amounts = range(-5, 21)
    - amounts = range(-5, 100)
    - amounts = range(-5, 101)
    - amounts = range(-6, 4)
    - amounts = range(-6, 5)
    - amounts = range(-6, 6)
    - amounts = range(-6, 7)
    - amounts = range(-6, 10)
    - amounts = range(-6, 11)
    - amounts = range(-6, 20)
    - amounts = range(-6, 21)
    - amounts = range(-6, 100)
    - amounts = range(-6, 101)
    - amounts = range(-9, 4)
    - amounts = range(-9, 5)
    - amounts = range(-9, 6)
    - amounts = range(-9, 7)
    - amounts = range(-9, 10)
    - amounts = range(-9, 11)
    - amounts = range(-9, 20)
    - amounts = range(-9, 21)
    - amounts = range(-9, 100)
    - amounts = range(-9, 101)
    - amounts = range(-10, 4)
    - amounts = range(-10, 5)
    - amounts = range(-10, 6)
    - amounts = range(-10, 7)
    - amounts = range(-10, 10)
    - amounts = range(-10, 11)
    - amounts = range(-10, 20)
    - amounts = range(-10, 21)
    - amounts = range(-10, 100)
    - amounts = range(-10, 101)
    - amounts = range(-20, 4)
    - amounts = range(-20, 5)
    - amounts = range(-20, 6)
    - amounts = range(-20, 7)
    - amounts = range(-20, 10)
    - amounts = range(-20, 11)
    - amounts = range(-20, 20)
    - amounts = range(-20, 21)
    - amounts = range(-20, 100)
    - amounts = range(-20, 101)
    - amounts = range(-100, 4)
    - amounts = range(-100, 5)
    - amounts = range(-100, 6)
    - amounts = range(-100, 7)
    - amounts = range(-100, 10)
    - amounts = range(-100, 11)
    - amounts = range(-100, 20)
    - amounts = range(-100, 21)
    - amounts = range(-100, 100)
    - amounts = range(-100, 101)
    - amounts = range(4)
    - amounts = range(5)
    - amounts = range(6)
    - amounts = range(10)
    - amounts = range(11)
    - amounts = range(20)
    - amounts = range(100)
  format: steps
  prompt: This search says [6, 0] can’t be reached. Work it out by hand, then find the line.
  reference_answer: 3 × [1, 1] + 3 × [1, −1] = [6, 0]. The search never tried 3.
  difficulty: 2
- key: back-to-always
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
    reply: One arrow has nowhere to go.
    inOrder:
    - Yes, always
    - Not always
  - kind: choice
    ask: Which arrow breaks it?
    right:
    - '[0, 0]'
    wrong:
    - t: '[−3, 1]'
      note: '[−6, 2] is twice as far out.'
    - t: '[0.5, 0]'
      note: '[1, 0] is twice as far out.'
    reply: Twice nothing is still nothing.
  format: steps
  prompt: '**Claim:** stretching an arrow by 2 moves its tip further from the middle.'
  reference_answer: Every arrow doubles its length, and twice 0 is 0.
  difficulty: 2
- key: back-to-reach-2
  concept: vector-span
  kind: check
  dimension: application
  plane:
    x: [-3, 3]
    y: [-5, 3]
    arrows:
    - at: [1, 2]
      t: '[1, 2]'
    - at: [-2, -4]
      t: '[−2, −4]'
    stars:
    - at: [2, 1]
      t: '[2, 1]'
  solved:
  - 'Check: do the arrows share a line?'
  - If they don’t, find the amounts that land on the star.
  - Are those amounts allowed?
  parts:
  - kind: choice
    ask: Can you reach it?
    right:
    - 'No: they share a line'
    wrong:
    - t: 'Yes: two arrows reach everything'
      note: Not these two. They share a line.
    - t: 'Yes: one of them points backward'
      note: Backward along the same line is still the same line.
    reply: The second is −2 of the first, and [2, 1] is off that line.
  format: steps
  prompt: Any amount is allowed. Your moves are [1, 2] and [−2, −4]. The star is at [2, 1].
  reference_answer: The second is −2 of the first, and [2, 1] is off that line.
  difficulty: 2
  case_of: back-to-reach
- key: back-to-search-2
  concept: vector-span
  kind: check
  dimension: application
  code:
  - v, w, goal = [1, 1], [1, 0], [0, 4]
  - amounts = range(0, 5)
  - found = search(v, w, goal, amounts)
  - 'print(found)         # False'
  solved:
  - Draw the arrows. Do they share a line?
  - Work out the amounts the goal needs.
  - Does the code allow those amounts?
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 2
    miss: The arrows and the goal are given. Which line decides what gets tried?
    reply: Line 2 starts at 0, and one amount has to be negative.
  - kind: fix
    ask: Fix it.
    text: amounts = range({{-4}}, 5)
    tiles:
    - t: '0'
      note: That’s where it started before.
    - t: '-1'
      note: One step back isn’t enough. It takes −4.
    reply: It takes 4 of [1, 1] and −4 of [1, 0].
    typed:
    - amounts = range(-4, 5)
    - amounts = range(-4, 6)
    - amounts = range(-4, 7)
    - amounts = range(-4, 10)
    - amounts = range(-4, 11)
    - amounts = range(-4, 20)
    - amounts = range(-4, 21)
    - amounts = range(-4, 100)
    - amounts = range(-4, 101)
    - amounts = range(-5, 5)
    - amounts = range(-5, 6)
    - amounts = range(-5, 7)
    - amounts = range(-5, 10)
    - amounts = range(-5, 11)
    - amounts = range(-5, 20)
    - amounts = range(-5, 21)
    - amounts = range(-5, 100)
    - amounts = range(-5, 101)
    - amounts = range(-6, 5)
    - amounts = range(-6, 6)
    - amounts = range(-6, 7)
    - amounts = range(-6, 10)
    - amounts = range(-6, 11)
    - amounts = range(-6, 20)
    - amounts = range(-6, 21)
    - amounts = range(-6, 100)
    - amounts = range(-6, 101)
    - amounts = range(-9, 5)
    - amounts = range(-9, 6)
    - amounts = range(-9, 7)
    - amounts = range(-9, 10)
    - amounts = range(-9, 11)
    - amounts = range(-9, 20)
    - amounts = range(-9, 21)
    - amounts = range(-9, 100)
    - amounts = range(-9, 101)
    - amounts = range(-10, 5)
    - amounts = range(-10, 6)
    - amounts = range(-10, 7)
    - amounts = range(-10, 10)
    - amounts = range(-10, 11)
    - amounts = range(-10, 20)
    - amounts = range(-10, 21)
    - amounts = range(-10, 100)
    - amounts = range(-10, 101)
    - amounts = range(-20, 5)
    - amounts = range(-20, 6)
    - amounts = range(-20, 7)
    - amounts = range(-20, 10)
    - amounts = range(-20, 11)
    - amounts = range(-20, 20)
    - amounts = range(-20, 21)
    - amounts = range(-20, 100)
    - amounts = range(-20, 101)
    - amounts = range(-100, 5)
    - amounts = range(-100, 6)
    - amounts = range(-100, 7)
    - amounts = range(-100, 10)
    - amounts = range(-100, 11)
    - amounts = range(-100, 20)
    - amounts = range(-100, 21)
    - amounts = range(-100, 100)
    - amounts = range(-100, 101)
    slips:
    - t: amounts = range(0, 100)
      note: More of the same. None of them runs backward.
  format: steps
  prompt: This search says [0, 4] can’t be reached. Work it out by hand, then find the line.
  reference_answer: 4 × [1, 1] − 4 × [1, 0] = [0, 4]. The search never went below zero.
  difficulty: 2
  case_of: back-to-search
- key: back-to-always-2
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
    reply: For any arrow.
    inOrder:
    - Yes, always
    - Not always
  - kind: choice
    ask: What makes it true?
    right:
    - Each number plus itself is twice it
    wrong:
    - t: Both arrows start in the middle
      note: Every arrow does. That alone proves nothing.
    - t: The numbers are positive
      note: It works for negative ones too.
    reply: It holds in every place, so it holds for the arrow.
  format: steps
  prompt: '**Claim:** adding an arrow to itself gives the same as stretching it by 2.'
  reference_answer: 3 + 3 is 2 × 3, in every place.
  difficulty: 2
  case_of: back-to-always
- key: spare-recall-1
  concept: linear-independence
  kind: end_check
  stage: recall
  dimension: recall
  groups:
    Has a spare:
    - '[1, 0], [0, 1], [2, 3]'
    - '[1, 2], [2, 4]'
    No spare:
    - '[1, 0], [0, 1]'
    - '[1, 1], [1, −1]'
  replies:
  - piece: '[1, 0], [0, 1], [2, 3]'
    note: Two of the first and three of the second make [2, 3].
  format: sort
  prompt: Which sets have a spare?
  reference_answer: On a flat map, a third arrow is always a mix of two that reach everything.
  difficulty: 1
- key: spare-recall-2
  concept: linear-independence
  kind: end_check
  stage: recall
  dimension: application
  groups:
    Proves them wrong:
    - The third is the first plus the second
    - One is −2 times another
    Doesn’t:
    - One is much longer than the others
    - Two of them cross at a right angle
  replies:
  - piece: One is −2 times another
    note: Backward on the same line is still a stretch of it.
  - piece: One is much longer than the others
    note: Length doesn’t matter. Can the others make it?
  format: sort
  prompt: 'Someone says: “None of my three arrows is a spare.” Which findings prove them wrong?'
  reference_answer: A spare is an arrow that the others can make. Length and angle don’t decide that.
  difficulty: 2
- key: spare-apply-1
  concept: linear-independence
  kind: end_check
  stage: apply
  dimension: application
  answer: 6
  tolerance: 0
  format: numeric
  prompt: '[3, 2] and [9, ?] share a line. What is the missing number?'
  reference_answer: '[9, 6] is 3 times [3, 2].'
  difficulty: 2
- key: spare-distinguish-1
  concept: linear-independence
  kind: end_check
  stage: distinguish
  dimension: analysis
  options:
  - text: '[1, 1, 1]'
    correct: true
  - text: '[2, 5, 0]'
    note: Two of the first and five of the second.
  - text: '[−1, 1, 0]'
    note: Minus one of the first and one of the second.
  format: choice
  prompt: 'Three features: [1, 0, 0], [0, 1, 0] and a third one. Which third one is **not** a spare?'
  reference_answer: Only [1, 1, 1] has something in the third place, and no mix of the first two does.
  difficulty: 3
- key: spare-transfer-1
  concept: linear-independence
  kind: end_check
  stage: transfer
  dimension: application
  options:
  - text: 'Age: birth year gives it back'
    correct: true
  - text: 'Height: it changes slowly'
    note: Nothing else on the form can rebuild it.
  - text: 'None: all three are different'
    note: Different isn’t the same as needed.
  format: choice
  prompt: A form stores **birth year**, **age this year** and **height**. Which field can go, if you know what year
    it is?
  reference_answer: Age can be worked out from the birth year. Height can’t be worked out from either.
  difficulty: 3
---
## Do we need all three? {#spare}
<!-- locator: Idea 1 -->
<!-- concept: linear-independence -->
<!-- short -->

Two arrows on one line wasted a slot. CineMatch now scores **three** things: action, romance and date night, which is action plus romance.

<!-- figure: 1 -->

### Two recipes, one taste
Nia’s taste is the star at [3, 2]. Each dial adds some of one arrow.

<!-- figure: 2 -->

### One recipe or endless
With all three switched on, the recipes never ran out. With two, there was one.

<!-- figure: 3 -->

<!-- task: three-on-a-flat-map -->

<!-- task: write-the-test -->

## Earlier ideas, mixed in {#warm-up}
<!-- locator: Idea 2 -->
<!-- concept: vector-span -->
<!-- short -->

<!-- task: back-to-reach -->

<!-- task: back-to-search -->

<!-- task: back-to-always -->

## Put it together {#together}
<!-- locator: Idea 3 -->
<!-- concept: linear-independence -->
<!-- short -->

<!-- task: more-than-a-copy -->

<!-- task: who-can-go -->

### Tell a friend
A spare is an arrow that the others can make. Drop it, and nothing is lost. Then ask the rest again.

Next puzzle: Nia’s taste hasn’t changed, and the app learns a different recipe for it every night. **Why?**

## Spares, and why they cause trouble {#full-spare}
<!-- locator: Full text -->

CineMatch scores action [1, 0], romance [0, 1] and date night [1, 1]. Date night is action plus romance, so the other two can already make it. An arrow like that is a **spare**.

Arrows without a spare among them are called **independent**. To check:

- **Two arrows:** cross-multiply. If `v[0]*w[1]` equals `v[1]*w[0]`, they share a line and one is a spare.
- **Three or more:** try to mix each one from the others. Comparing them two at a time isn’t enough. No two of action, romance and date night share a line, and there’s a spare all the same.

The arrow [0, 0] is always a spare, because zero of everything makes it.

A spare looks harmless. It adds no reach, but it gives every spot endless recipes. Nia’s taste [3, 2] is 3 action and 2 romance. It’s also 1 action and 2 date night. A program that learns her taste can land on either one, so the amounts jump around from night to night while her taste stays put.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Linear independence](https://textbooks.math.gatech.edu/ila/linear-independence.html) in Interactive Linear Algebra by Dan Margalit and Joseph Rabinoff, an open textbook.
