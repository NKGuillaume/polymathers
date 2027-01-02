---
slug: do-we-need-all-three
title: Do we need all three?
objectives:
- Find the arrow that the others can already make
- Say why a spare gives many recipes for one spot
- Check that a set of features has no spare and no gap
concepts:
- linear-independence
- basis-and-dimension
exercises:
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
  - A basis on a flat map needs two different lines.
  - So the products must differ.
  parts:
  - kind: fix
    ask: Which piece goes in the gap?
    text: basis = v[0]*w[1] {{!=}} v[1]*w[0]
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
  prompt: '`v` and `w` are two arrows. Finish the line, so that it says True when they reach the whole map and False
    when one is a spare.'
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
  prompt: '[2, 5] and [4, ?] should fail as a basis.'
  reference_answer: 'They fail when they share a line: [4, 10] is [2, 5] doubled.'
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
  prompt: '[3, −1] and [?, 2] should fail as a basis.'
  reference_answer: 'They fail when they share a line: [−6, 2] is −2 times [3, −1].'
  difficulty: 2
  case_of: write-the-test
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

## One recipe for every spot {#basis}
<!-- locator: Idea 2 -->
<!-- concept: basis-and-dimension -->
<!-- short -->

### The weights that wouldn’t settle
Each night the app learns what Nia likes. Her taste hasn’t changed.

<!-- figure: 1 -->

### Ask each arrow one question
Can the others make you? If yes, drop it and ask again. Arrows that all answer no are called **independent**.

<!-- figure: 2 -->

<!-- task: fine-on-paper -->

## Earlier ideas, mixed in {#warm-up}
<!-- locator: Idea 3 -->
<!-- concept: vector-span -->
<!-- short -->

<!-- task: back-to-reach -->

<!-- task: back-to-search -->

<!-- task: back-to-always -->

## Put it together {#together}
<!-- locator: Idea 4 -->
<!-- concept: linear-independence -->
<!-- short -->

<!-- task: one-too-many -->

<!-- task: nothing-is-lost -->

<!-- task: one-too-few -->

### Every film has one address
No spares, and everything in reach: that’s a basis, and every spot gets one recipe.

Now every film has one address, and Maya has an arrow. How do two lists become one score?

## Spares, and why they cause trouble {#full-spare}
<!-- locator: Full text -->

CineMatch scores action [1, 0], romance [0, 1] and date night [1, 1]. Date night is action plus romance, so the other two can already make it. An arrow like that is a **spare**.

Arrows without a spare among them are called **independent**. To check:

- **Two arrows:** cross-multiply. If `v[0]*w[1]` equals `v[1]*w[0]`, they share a line and one is a spare.
- **Three or more:** try to mix each one from the others. Comparing them two at a time isn’t enough. No two of action, romance and date night share a line, and there’s a spare all the same.

The arrow [0, 0] is always a spare, because zero of everything makes it.

A spare looks harmless. It adds no reach, but it gives every spot endless recipes. Nia’s taste [3, 2] is 3 action and 2 romance. It’s also 1 action and 2 date night. A program that learns her taste can land on either one, so the amounts jump around from night to night while her taste stays put.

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

- [Linear independence](https://textbooks.math.gatech.edu/ila/linear-independence.html) in Interactive Linear Algebra by Dan Margalit and Joseph Rabinoff, an open textbook.
- [Basis and dimension](https://textbooks.math.gatech.edu/ila/dimension.html) in the same book.
