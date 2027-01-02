---
slug: projection
title: 'Projection: the closest point'
objectives:
- Find the spot on a line that is closest to an arrow
- Check it with one dot product
- Say what a projection keeps and what it forgets
concepts:
- orthogonal-projection
exercises:
- key: back-to-right-angles
  concept: dot-product
  kind: check
  dimension: application
  plane:
    x: [-2, 4]
    y: [-1, 4]
    arrows:
    - at: [3, 1]
      t: '[3, 1]'
    - at: [-1, 3]
      t: '[−1, 3]'
  solved:
  - Multiply matching places and add.
  - A right angle gives exactly 0.
  parts:
  - kind: number
    ask: What is their dot product?
    right: 0
    reply: 3 × −1 + 1 × 3 = 0.
  - kind: choice
    ask: So, a right angle?
    right:
    - 'Yes'
    wrong:
    - t: No, one is tilted
      note: Both can be tilted. Only the angle between them counts.
    reply: 0 means a right angle, whatever the lengths.
  format: steps
  prompt: Do [3, 1] and [−1, 3] meet at a right angle?
  reference_answer: 3 × −1 + 1 × 3 = 0. 0 means a right angle, whatever the lengths.
  difficulty: 2
- key: back-to-right-angles-2
  concept: dot-product
  kind: check
  dimension: application
  plane:
    x: [-1, 3]
    y: [-1, 3]
    arrows:
    - at: [2, 1]
      t: '[2, 1]'
    - at: [1, 2]
      t: '[1, 2]'
  solved:
  - Multiply matching places and add.
  - A right angle gives exactly 0.
  parts:
  - kind: number
    ask: What is their dot product?
    right: 4
    reply: 2 × 1 + 1 × 2 = 4.
  - kind: choice
    ask: So, a right angle?
    right:
    - 'No'
    wrong:
    - t: Yes, the numbers trade places
      note: Traded places alone aren’t enough. One of them needs a minus as well.
    reply: Only 0 means a right angle.
  format: steps
  prompt: Do [2, 1] and [1, 2] meet at a right angle?
  reference_answer: 2 × 1 + 1 × 2 = 4. Only 0 means a right angle.
  difficulty: 2
  case_of: back-to-right-angles
- key: back-to-right-angles-3
  concept: dot-product
  kind: check
  dimension: application
  plane:
    x: [-1, 5]
    y: [-3, 3]
    arrows:
    - at: [4, -2]
      t: '[4, −2]'
    - at: [1, 2]
      t: '[1, 2]'
  solved:
  - Multiply matching places and add.
  - A right angle gives exactly 0.
  parts:
  - kind: number
    ask: What is their dot product?
    right: 0
    reply: 4 × 1 + −2 × 2 = 0.
  - kind: choice
    ask: So, a right angle?
    right:
    - 'Yes'
    wrong:
    - t: No, one points down
      note: Pointing down is fine. The dot product is 0.
    reply: 4 and −4 cancel out.
  format: steps
  prompt: Do [4, −2] and [1, 2] meet at a right angle?
  reference_answer: 4 × 1 + −2 × 2 = 0. 4 and −4 cancel out.
  difficulty: 2
  case_of: back-to-right-angles
- key: back-to-steps
  concept: vector-arithmetic
  kind: check
  dimension: application
  plane:
    x: [-1, 7]
    y: [-1, 6]
    arrows:
    - at: [3, 3]
      t: '[3, 3]'
      tone: quiet
    - at: [5, 1]
      t: '[5, 1]'
      tone: quiet
    - at: [5, 1]
      from: [3, 3]
      tone: active
  solved:
  - Where you want to be, minus where you are.
  - Place by place.
  parts:
  - kind: choice
    ask: The step?
    right:
    - '[2, −2]'
    wrong:
    - t: '[−2, 2]'
      note: That’s the way back.
    - t: '[8, 4]'
      note: That adds the two. A step is the difference.
    reply: '[5, 1] − [3, 3] = [2, −2].'
  format: steps
  prompt: You stand on [3, 3] and want to get to [5, 1]. Which step takes you there?
  reference_answer: '[5, 1] − [3, 3] = [2, −2].'
  difficulty: 2
- key: back-to-steps-2
  concept: vector-arithmetic
  kind: check
  dimension: application
  plane:
    x: [-1, 7]
    y: [-1, 6]
    arrows:
    - at: [1, 4]
      t: '[1, 4]'
      tone: quiet
    - at: [6, 5]
      t: '[6, 5]'
      tone: quiet
    - at: [6, 5]
      from: [1, 4]
      tone: active
  solved:
  - Where you want to be, minus where you are.
  - Place by place.
  parts:
  - kind: choice
    ask: The step?
    right:
    - '[5, 1]'
    wrong:
    - t: '[−5, −1]'
      note: That’s the way back.
    - t: '[7, 9]'
      note: That adds the two. A step is the difference.
    reply: '[6, 5] − [1, 4] = [5, 1].'
  format: steps
  prompt: You stand on [1, 4] and want to get to [6, 5]. Which step takes you there?
  reference_answer: '[6, 5] − [1, 4] = [5, 1].'
  difficulty: 2
  case_of: back-to-steps
- key: back-to-steps-3
  concept: vector-arithmetic
  kind: check
  dimension: application
  plane:
    x: [-1, 7]
    y: [-1, 6]
    arrows:
    - at: [4, 2]
      t: '[4, 2]'
      tone: quiet
    - at: [1, 5]
      t: '[1, 5]'
      tone: quiet
    - at: [1, 5]
      from: [4, 2]
      tone: active
  solved:
  - Where you want to be, minus where you are.
  - Place by place.
  parts:
  - kind: choice
    ask: The step?
    right:
    - '[−3, 3]'
    wrong:
    - t: '[3, −3]'
      note: That’s the way back.
    - t: '[5, 7]'
      note: That adds the two. A step is the difference.
    reply: '[1, 5] − [4, 2] = [−3, 3].'
  format: steps
  prompt: You stand on [4, 2] and want to get to [1, 5]. Which step takes you there?
  reference_answer: '[1, 5] − [4, 2] = [−3, 3].'
  difficulty: 2
  case_of: back-to-steps
- key: back-to-a-line
  concept: vector-span
  kind: check
  dimension: application
  plane:
    x: [-1, 7]
    y: [-1, 6]
    arrows:
    - at: [2, 1]
      t: '[2, 1]'
  solved:
  - Spots on the line are stretched copies of the arrow.
  - Both places must be stretched by the same number.
  parts:
  - kind: choice
    ask: On the line?
    right:
    - '[6, 3]'
    wrong:
    - t: '[3, 2]'
      note: That adds 1 to both places. Stretching multiplies.
    - t: '[4, 3]'
      note: 4 is 2 × 2, and 3 isn’t 2 × 1.
    reply: 3 × [2, 1].
  format: steps
  prompt: Which of these lies on the line through [0, 0] and [2, 1]?
  reference_answer: '[6, 3] = 3 × [2, 1]. The other two leave the line.'
  difficulty: 2
- key: back-to-a-line-2
  concept: vector-span
  kind: check
  dimension: application
  plane:
    x: [-1, 7]
    y: [-1, 6]
    arrows:
    - at: [1, 2]
      t: '[1, 2]'
  solved:
  - Spots on the line are stretched copies of the arrow.
  - Both places must be stretched by the same number.
  parts:
  - kind: choice
    ask: On the line?
    right:
    - '[2.5, 5]'
    wrong:
    - t: '[2, 3]'
      note: That adds 1 to both places. Stretching multiplies.
    - t: '[4, 2]'
      note: That’s [2, 1] doubled. The places are swapped.
    reply: 2.5 × [1, 2].
  format: steps
  prompt: Which of these lies on the line through [0, 0] and [1, 2]?
  reference_answer: '[2.5, 5] = 2.5 × [1, 2]. A stretch doesn’t have to be a whole number.'
  difficulty: 2
  case_of: back-to-a-line
- key: back-to-a-line-3
  concept: vector-span
  kind: check
  dimension: application
  plane:
    x: [-1, 7]
    y: [-1, 6]
    arrows:
    - at: [3, 1]
      t: '[3, 1]'
  solved:
  - Spots on the line are stretched copies of the arrow.
  - Both places must be stretched by the same number.
  parts:
  - kind: choice
    ask: On the line?
    right:
    - '[6, 2]'
    wrong:
    - t: '[5, 3]'
      note: That adds 2 to both places. Stretching multiplies.
    - t: '[6, 1]'
      note: Only the first place was doubled.
    reply: 2 × [3, 1].
  format: steps
  prompt: Which of these lies on the line through [0, 0] and [3, 1]?
  reference_answer: '[6, 2] = 2 × [3, 1].'
  difficulty: 2
  case_of: back-to-a-line
- key: closest-spot
  concept: orthogonal-projection
  kind: check
  dimension: application
  plane:
    x: [-1, 5]
    y: [-1, 8]
    arrows:
    - at: [1, 1]
      t: '[1, 1]'
    - at: [1, 7]
      t: '[1, 7]'
    trails:
    - [[0, 0], [5.6, 5.6]]
  confidence: true
  solved:
  - Multiply matching places of the line’s arrow and the other arrow, and add.
  - Do the same with the line’s arrow and itself.
  - Divide the first by the second. That’s how many of the line’s arrow you take.
  parts:
  - kind: number
    ask: What is [1, 1] · [1, 7]?
    right: 8
    reply: 1 × 1 + 1 × 7 = 8.
  - kind: number
    ask: And [1, 1] · [1, 1]?
    right: 2
    reply: 1 × 1 + 1 × 1 = 2.
  - kind: choice
    ask: So the closest spot is?
    right:
    - '[4, 4]'
    wrong:
    - t: '[8, 8]'
      note: That’s 8 × [1, 1]. Divide by 2 first.
    - t: '[1, 1]'
      note: That spot has the same first number. It’s still 6 away.
    reply: 8 / 2 = 4, and 4 × [1, 1] = [4, 4].
  format: steps
  prompt: A line runs from [0, 0] through [1, 1]. Which spot on it is closest to [1, 7]?
  reference_answer: 8 / 2 = 4, so the closest spot is [4, 4]. What’s left over is [−3, 3], and [−3, 3] · [1, 1]
    = 0.
  difficulty: 2
- key: closest-spot-2
  concept: orthogonal-projection
  kind: check
  dimension: application
  plane:
    x: [-1, 6]
    y: [-1, 3]
    arrows:
    - at: [2, 1]
      t: '[2, 1]'
    - at: [5, 0]
      t: '[5, 0]'
    trails:
    - [[0, 0], [5.6, 2.8]]
  confidence: true
  solved:
  - Multiply matching places of the line’s arrow and the other arrow, and add.
  - Do the same with the line’s arrow and itself.
  - Divide the first by the second. That’s how many of the line’s arrow you take.
  parts:
  - kind: number
    ask: What is [2, 1] · [5, 0]?
    right: 10
    reply: 2 × 5 + 1 × 0 = 10.
  - kind: number
    ask: And [2, 1] · [2, 1]?
    right: 5
    reply: 2 × 2 + 1 × 1 = 5.
    slips:
    - t: 3
      note: Multiply each place by itself, then add.
  - kind: choice
    ask: So the closest spot is?
    right:
    - '[4, 2]'
    wrong:
    - t: '[20, 10]'
      note: That’s 10 × [2, 1]. Divide by 5 first.
    - t: '[2, 1]'
      note: That’s one of the line’s arrow. 10 / 5 says two.
    reply: 10 / 5 = 2, and 2 × [2, 1] = [4, 2].
  format: steps
  prompt: A line runs from [0, 0] through [2, 1]. Which spot on it is closest to [5, 0]?
  reference_answer: 10 / 5 = 2, so the closest spot is [4, 2]. What’s left over is [1, −2], and [1, −2] · [2, 1]
    = 0.
  difficulty: 2
  case_of: closest-spot
- key: closest-spot-3
  concept: orthogonal-projection
  kind: check
  dimension: application
  plane:
    x: [-1, 3]
    y: [-1, 6]
    arrows:
    - at: [1, 2]
      t: '[1, 2]'
    - at: [0, 5]
      t: '[0, 5]'
    trails:
    - [[0, 0], [2.8, 5.6]]
  confidence: true
  solved:
  - Multiply matching places of the line’s arrow and the other arrow, and add.
  - Do the same with the line’s arrow and itself.
  - Divide the first by the second. That’s how many of the line’s arrow you take.
  parts:
  - kind: number
    ask: What is [1, 2] · [0, 5]?
    right: 10
    reply: 1 × 0 + 2 × 5 = 10.
  - kind: number
    ask: And [1, 2] · [1, 2]?
    right: 5
    reply: 1 × 1 + 2 × 2 = 5.
    slips:
    - t: 3
      note: Multiply each place by itself, then add.
  - kind: choice
    ask: So the closest spot is?
    right:
    - '[2, 4]'
    wrong:
    - t: '[10, 20]'
      note: That’s 10 × [1, 2]. Divide by 5 first.
    - t: '[1, 2]'
      note: That’s one of the line’s arrow. 10 / 5 says two.
    reply: 10 / 5 = 2, and 2 × [1, 2] = [2, 4].
  format: steps
  prompt: A line runs from [0, 0] through [1, 2]. Which spot on it is closest to [0, 5]?
  reference_answer: 10 / 5 = 2, so the closest spot is [2, 4]. What’s left over is [−2, 1], and [−2, 1] · [1, 2]
    = 0.
  difficulty: 2
  case_of: closest-spot
- key: closest-spot-4
  concept: orthogonal-projection
  kind: check
  dimension: application
  plane:
    x: [-1, 4]
    y: [-1, 5]
    arrows:
    - at: [3, 1]
      t: '[3, 1]'
    - at: [2, 4]
      t: '[2, 4]'
    trails:
    - [[0, 0], [4.2, 1.4]]
  confidence: true
  solved:
  - Multiply matching places of the line’s arrow and the other arrow, and add.
  - Do the same with the line’s arrow and itself.
  - Divide the first by the second. That’s how many of the line’s arrow you take.
  parts:
  - kind: number
    ask: What is [3, 1] · [2, 4]?
    right: 10
    reply: 3 × 2 + 1 × 4 = 10.
  - kind: number
    ask: And [3, 1] · [3, 1]?
    right: 10
    reply: 3 × 3 + 1 × 1 = 10.
    slips:
    - t: 4
      note: Multiply each place by itself, then add.
  - kind: choice
    ask: So the closest spot is?
    right:
    - '[3, 1]'
    wrong:
    - t: '[30, 10]'
      note: That’s 10 × [3, 1]. Divide by 10 first.
    - t: '[6, 2]'
      note: That’s two of the line’s arrow. 10 / 10 says one.
    reply: 10 / 10 = 1, and 1 × [3, 1] = [3, 1].
  format: steps
  prompt: A line runs from [0, 0] through [3, 1]. Which spot on it is closest to [2, 4]?
  reference_answer: 10 / 10 = 1, so the closest spot is [3, 1]. What’s left over is [−1, 3], and [−1, 3] · [3, 1]
    = 0.
  difficulty: 2
  case_of: closest-spot
- key: check-the-program
  concept: orthogonal-projection
  kind: check
  dimension: application
  solved:
  - Take the spot away from the arrow. That’s what is left over.
  - Dot the leftover with the line’s arrow.
  - 0 means a right angle. Above 0, some of the line’s direction is still in it.
  parts:
  - kind: choice
    ask: What is left over?
    right:
    - '[3, −1]'
    wrong:
    - t: '[9, 5]'
      note: That adds them. Take the spot away.
    - t: '[−3, 1]'
      note: Start from the arrow and take the spot away.
    reply: '[6, 2] − [3, 3] = [3, −1].'
  - kind: number
    ask: What is [3, −1] · [1, 1]?
    right: 2
    reply: 3 × 1 + −1 × 1 = 2.
  - kind: choice
    ask: Is the program right?
    right:
    - No, go further along
    wrong:
    - t: Yes, it’s the closest
      note: Then the dot product would be 0.
    - t: No, it went too far
      note: Then the dot product would be below 0.
    reply: 'Above 0: part of the leftover still runs along the line.'
  format: steps
  prompt: 'A program says: “On the line through [1, 1], the spot closest to [6, 2] is [3, 3].”'
  reference_answer: 'The leftover is [3, −1], and its dot product with [1, 1] is 2. Above 0: part of the leftover
    still runs along the line.'
  difficulty: 2
- key: check-the-program-2
  concept: orthogonal-projection
  kind: check
  dimension: application
  solved:
  - Take the spot away from the arrow. That’s what is left over.
  - Dot the leftover with the line’s arrow.
  - 0 means a right angle. Above 0, some of the line’s direction is still in it.
  parts:
  - kind: choice
    ask: What is left over?
    right:
    - '[−1, 2]'
    wrong:
    - t: '[3, 4]'
      note: That adds them. Take the spot away.
    - t: '[1, −2]'
      note: Start from the arrow and take the spot away.
    reply: '[1, 3] − [2, 1] = [−1, 2].'
  - kind: number
    ask: What is [−1, 2] · [2, 1]?
    right: 0
    reply: −1 × 2 + 2 × 1 = 0.
  - kind: choice
    ask: Is the program right?
    right:
    - Yes, it’s the closest
    wrong:
    - t: No, go further along
      note: Going on would only add to the leftover.
    - t: No, it went too far
      note: Then the dot product would be below 0.
    reply: 0, so the leftover crosses the line at a right angle.
  format: steps
  prompt: 'A program says: “On the line through [2, 1], the spot closest to [1, 3] is [2, 1].”'
  reference_answer: The leftover is [−1, 2], and its dot product with [2, 1] is 0. 0, so the leftover crosses the
    line at a right angle.
  difficulty: 2
  case_of: check-the-program
- key: check-the-program-3
  concept: orthogonal-projection
  kind: check
  dimension: application
  solved:
  - Take the spot away from the arrow. That’s what is left over.
  - Dot the leftover with the line’s arrow.
  - 0 means a right angle. Above 0, some of the line’s direction is still in it.
  parts:
  - kind: choice
    ask: What is left over?
    right:
    - '[1, −3]'
    wrong:
    - t: '[7, 3]'
      note: That adds them. Take the spot away.
    - t: '[−1, 3]'
      note: Start from the arrow and take the spot away.
    reply: '[4, 0] − [3, 3] = [1, −3].'
  - kind: number
    ask: What is [1, −3] · [1, 1]?
    right: -2
    reply: 1 × 1 + −3 × 1 = −2.
  - kind: choice
    ask: Is the program right?
    right:
    - No, it went too far
    wrong:
    - t: Yes, it’s the closest
      note: Then the dot product would be 0.
    - t: No, go further along
      note: Then the dot product would be above 0.
    reply: 'Below 0: the leftover points back along the line.'
  format: steps
  prompt: 'A program says: “On the line through [1, 1], the spot closest to [4, 0] is [3, 3].”'
  reference_answer: 'The leftover is [1, −3], and its dot product with [1, 1] is −2. Below 0: the leftover points
    back along the line.'
  difficulty: 2
  case_of: check-the-program
- key: shadow-claims
  concept: orthogonal-projection
  kind: check
  dimension: application
  solved:
  - Draw a line and one arrow.
  - Now tilt the arrow, or swing it all the way around.
  - One case that breaks it is enough for “not always”.
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Yes, always
    wrong:
    - t: Not always
      note: Try to break it. You can’t.
    reply: At most it’s just as long.
    inOrder:
    - Yes, always
    - Not always
  - kind: choice
    ask: What makes it true?
    right:
    - The arrow is the slanted side of a right triangle
    wrong:
    - t: The line is always longer than the arrow
      note: A line has no length. It goes on forever.
    - t: Shadows are always half as long
      note: On its own line, an arrow’s shadow is the arrow itself.
    reply: The shadow and the leftover are the two short sides.
  format: steps
  prompt: '**Claim:** a shadow is never longer than the arrow that casts it.'
  reference_answer: Shadow and leftover meet at a right angle, so the arrow is the longest side.
  difficulty: 2
- key: shadow-claims-2
  concept: orthogonal-projection
  kind: check
  dimension: application
  solved:
  - Draw a line and one arrow.
  - Now tilt the arrow, or swing it all the way around.
  - One case that breaks it is enough for “not always”.
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Not always
    wrong:
    - t: Yes, always
      note: Look for one case that breaks it.
    reply: The line is the same line.
    inOrder:
    - Yes, always
    - Not always
  - kind: choice
    ask: Which numbers show it?
    right:
    - '[3, 1] on [1, 1] and on [2, 2]'
    wrong:
    - t: '[3, 1] on [1, 1] and on [1, 0]'
      note: Those are two different lines.
    - t: '[3, 1] and [6, 2] on [1, 1]'
      note: There the arrow doubled, not the line’s arrow.
    reply: 4 / 2 × [1, 1] = [2, 2], and 8 / 8 × [2, 2] = [2, 2].
  format: steps
  prompt: '**Claim:** draw the line with an arrow twice as long, and the shadow gets twice as long.'
  reference_answer: Dividing by a · a takes the length of the line’s arrow out again.
  difficulty: 2
  case_of: shadow-claims
- key: shadow-claims-3
  concept: orthogonal-projection
  kind: check
  dimension: application
  solved:
  - Draw a line and one arrow.
  - Now tilt the arrow, or swing it all the way around.
  - One case that breaks it is enough for “not always”.
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Not always
    wrong:
    - t: Yes, always
      note: Look for one case that breaks it.
    reply: It can be as long as you like.
    inOrder:
    - Yes, always
    - Not always
  - kind: choice
    ask: Which arrow breaks it on the line through [1, 1]?
    right:
    - '[4, −4]'
    wrong:
    - t: '[4, 4]'
      note: It lies on the line, so its shadow is itself.
    - t: '[4, 0]'
      note: Its shadow is [2, 2].
    reply: 4 − 4 = 0. It stands at a right angle to the line.
  format: steps
  prompt: '**Claim:** if the shadow is [0, 0], there was no arrow.'
  reference_answer: An arrow at a right angle to the line has nothing along it.
  difficulty: 2
  case_of: shadow-claims
- key: shadow-claims-4
  concept: orthogonal-projection
  kind: check
  dimension: application
  solved:
  - Draw a line and one arrow.
  - Now tilt the arrow, or swing it all the way around.
  - One case that breaks it is enough for “not always”.
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Yes, always
    wrong:
    - t: Not always
      note: Try to break it. You can’t.
    reply: Many can.
    inOrder:
    - Yes, always
    - Not always
  - kind: choice
    ask: Which two do, on the line through [1, 1]?
    right:
    - '[5, 1] and [2, 4]'
    wrong:
    - t: '[5, 1] and [5, 2]'
      note: '6 and 7: one lands on [3, 3], the other on [3.5, 3.5].'
    - t: '[1, 0] and [2, 0]'
      note: They land on [0.5, 0.5] and [1, 1].
    reply: Both add up to 6, so both land on [3, 3].
  format: steps
  prompt: '**Claim:** two different arrows can have the same shadow.'
  reference_answer: A shadow forgets how far the arrow was from the line.
  difficulty: 2
  case_of: shadow-claims
- key: longer-than-maya
  concept: orthogonal-projection
  kind: check
  dimension: application
  code:
  - 'a = np.array([2, 1])      # the line'
  - b = np.array([5, 0])
  - spot = (a @ b) / (b @ b) * a
  - 'print(spot)               # [0.8 0.4]'
  solved:
  - Work out one shadow on paper.
  - Dot what’s left over with the line’s arrow.
  - If that isn’t 0, find the line that did it.
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 3
    miss: The two arrows are typed right. Which line makes the shadow?
    reply: Line 3 divides by 25. That’s about `b`, not about the line.
  - kind: fix
    ask: Fix it.
    text: spot = (a @ b) / {{(a @ a)}} * a
    tiles:
    - t: (a @ b)
      note: That’s 10 / 10 = 1, whatever the arrow is.
    - t: (a @ a + b @ b)
      note: That mixes both lengths, 5 + 25. Only the line’s arrow counts.
    reply: 10 / 5 = 2, so the spot is [4, 2].
    typed:
    - spot = a * (a @ b) / (a @ a)
    - spot = (b @ a) / (a @ a) * a
    - spot = (a @ b) * a / (a @ a)
    - spot = np.dot(a, b) / np.dot(a, a) * a
    slips:
    - t: spot = (a @ b) / (b @ b) * b
      note: 'That’s the other shadow: `a` cast on the line of `b`.'
    - t: spot = (a @ b) * a
      note: 'Now nothing is divided at all: [20, 10].'
  - kind: choice
    ask: Why is the spot too close to [0, 0]?
    right:
    - It divided by the wrong arrow
    wrong:
    - t: The length of `a` was counted twice
      note: Then the spot would be too far out, not too close.
    - t: Two slanted lines share something
      note: There’s only one line here.
    - t: The leftover was never taken
      note: The leftover is fine here.
    reply: You ask how many of the line’s arrow fit. So measure with the line’s arrow.
  format: steps
  prompt: On the line through [2, 1], the spot closest to [5, 0] is [4, 2]. This program finds another one.
  reference_answer: Divide by the arrow you project **onto**.
  difficulty: 2
- key: longer-than-maya-2
  concept: orthogonal-projection
  kind: check
  dimension: application
  code:
  - 'a = np.array([1, 1])      # crowd-pleasers'
  - 'b = np.array([4, 2])      # Maya'
  - spot = (a @ b) * a
  - 'print(spot)               # [6 6]'
  solved:
  - Work out one shadow on paper.
  - Dot what’s left over with the line’s arrow.
  - If that isn’t 0, find the line that did it.
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 3
    miss: '`a` and `b` are as they should be. Which line makes the shadow?'
    reply: Line 3 takes 6 of `a`. Only 3 fit.
  - kind: fix
    ask: Fix it.
    text: spot = (a @ b) / {{(a @ a)}} * a
    tiles:
    - t: (b @ b)
      note: That’s 20, the length of Maya squared. It has nothing to do with the line.
    - t: (a @ b)
      note: 6 / 6 = 1, so that’s always the arrow [1, 1] itself.
    reply: 6 / 2 = 3, so the spot is [3, 3].
    typed:
    - spot = a * (a @ b) / (a @ a)
    - spot = (b @ a) / (a @ a) * a
    - spot = (a @ b) * a / (a @ a)
    - spot = np.dot(a, b) / np.dot(a, a) * a
    slips:
    - t: spot = (a @ b) / np.linalg.norm(a) * a
      note: That divides by the length once. It’s in there twice.
    - t: spot = a @ b / a @ a
      note: Python reads this from left to right, so it doesn’t divide by `a @ a`.
  - kind: choice
    ask: Why did it come out too long?
    right:
    - The length of `a` was counted twice
    wrong:
    - t: It divided by the wrong arrow
      note: It didn’t divide at all.
    - t: Two slanted lines share something
      note: There’s only one line here.
    - t: The leftover was never taken
      note: The leftover is fine here.
    reply: '`a @ b` grows with the length of `a`, and then it’s multiplied by `a` again.'
  format: steps
  prompt: This should find the crowd-pleaser closest to Maya. It gives an arrow that’s longer than she is.
  reference_answer: '`(a @ b) * a` has the length of `a` in it twice. Dividing by `a @ a` takes both out.'
  difficulty: 2
  case_of: longer-than-maya
- key: one-line-test
  concept: orthogonal-projection
  kind: check
  dimension: application
  code:
  - a = np.array([1, 2])
  - b = np.array([5, 5])
  - spot = (a @ b) / (a @ a) * a
  - left = b - spot
  - 'print(left @ a)           # 0.0'
  solved:
  - Work out one shadow on paper.
  - Dot what’s left over with the line’s arrow.
  - If that isn’t 0, find the line that did it.
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 0
    miss: It’s all in order this time. Check each line against the goal.
    reply: Nothing’s wrong here.
  - kind: choice
    ask: What does the 0 prove?
    right:
    - The leftover crosses the line at a right angle
    wrong:
    - t: '`b` lies on the line'
      note: Then `left` itself would be [0, 0].
    - t: The line goes through [0, 0]
      note: It always does here. The 0 says more than that.
    reply: 15 / 5 = 3, so the spot is [3, 6] and the leftover [2, −1]. 2 − 2 = 0.
  format: steps
  prompt: A teammate added one line to test the shadow.
  reference_answer: The leftover has nothing of the line’s direction in it. So no other spot on the line is closer.
  difficulty: 2
- key: one-line-test-2
  concept: orthogonal-projection
  kind: check
  dimension: application
  code:
  - a = np.array([1, 2])
  - b = np.array([5, 5])
  - spot = (a @ b) / (a @ a) * a
  - left = b - spot
  - 'print(left @ b)           # 5.0'
  solved:
  - Work out one shadow on paper.
  - Dot what’s left over with the line’s arrow.
  - If that isn’t 0, find the line that did it.
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 5
    miss: 15 / 5 = 3, so the spot is [3, 6], and line 4 leaves [2, −1]. All good so far.
    reply: Line 5 tests the leftover against the wrong arrow.
  - kind: fix
    ask: Fix it.
    text: print(left @ {{a}})
    tiles:
    - t: left
      note: That’s its length squared, 5. It’s only 0 if nothing is left over.
    - t: (b - a)
      note: That’s one more arrow which isn’t the line.
    reply: 2 − 2 = 0. The leftover crosses the line at a right angle.
    typed:
    - print(a @ left)
    - print(np.dot(left, a))
    - print(np.dot(a, left))
    - print(left @ spot)
    - print(spot @ left)
    slips:
    - t: print(left - a)
      note: That’s an arrow, not a test. A right angle shows in a dot product.
  - kind: choice
    ask: What should the leftover be at a right angle to?
    right:
    - The line
    wrong:
    - t: The arrow `b`
      note: The leftover is a part of `b`, so they rarely cross at a right angle.
    - t: The page
      note: Everything here lies on the page.
    reply: Its direction is `a`.
  format: steps
  prompt: The test at the end should print 0. It doesn’t, though the spot is right.
  reference_answer: The leftover meets the **line** at a right angle. Test it against `a`.
  difficulty: 2
  case_of: one-line-test
- key: projection-recall-3
  concept: orthogonal-projection
  kind: end_check
  stage: recall
  dimension: application
  answer: 5
  tolerance: 0
  format: numeric
  prompt: 'Someone says that [2, 1] is the closest spot to [3, 4] on the line of [2, 1]. Test it: dot what’s left
    over with the line’s arrow. What do you get?'
  reference_answer: '[3, 4] − [2, 1] = [1, 3], and [1, 3] · [2, 1] = 5. At the closest spot it would be 0. So go
    further along, to [4, 2].'
  difficulty: 2
- key: projection-recall-4
  concept: orthogonal-projection
  kind: end_check
  stage: recall
  dimension: application
  text: '{{12}} / {{4}} of a'
  decoys:
  - '40'
  - '2'
  replies:
  - piece: '40'
    note: b is the one that throws the shadow. Divide by the line’s own arrow.
  - piece: '2'
    note: That’s the length of a. Here you need a · a.
  format: blanks
  prompt: You want the shadow of b on the line of a. You know that a · b = 12, a · a = 4 and b · b = 40. How much
    of a is it?
  reference_answer: Divide by the arrow whose line it is. The shadow is 3 × a.
  difficulty: 2
- key: projection-apply-3
  concept: orthogonal-projection
  kind: end_check
  stage: apply
  dimension: application
  text: '[{{2}}, {{4}}]'
  decoys:
  - '10'
  - '3'
  - '5'
  format: blanks
  prompt: What is the shadow of [4, 3] on the line through [1, 2]?
  reference_answer: 10 / 5 = 2, so it’s 2 × [1, 2].
  difficulty: 2
- key: projection-distinguish-2
  concept: orthogonal-projection
  kind: end_check
  stage: distinguish
  dimension: analysis
  groups:
    On [3, 0]:
    - '[3, 7]'
    - '[3, −1]'
    On [0, 0]:
    - '[0, 5]'
    On [7, 0]:
    - '[7, 3]'
  replies:
  - piece: '[3, −1]'
    note: Only the part along the line counts, and that’s 3.
  format: sort
  prompt: The line runs through [2, 0]. Where do the shadows of these arrows fall?
  reference_answer: On a flat line, the shadow keeps the first number and drops the second.
  difficulty: 2
- key: projection-transfer-2
  concept: orthogonal-projection
  kind: end_check
  stage: transfer
  dimension: application
  options:
  - text: At a right angle to the coast
    correct: true
  - text: Straight to [0, 0]
    note: That’s one spot on the coast, and not the closest.
  - text: Straight down
    note: Down isn’t special here. The coast is tilted.
  format: choice
  prompt: A ship is at [2, 9], and the coast runs straight through [0, 0] and [1, 3]. The captain wants the shortest
    way to land. Which course is it?
  reference_answer: The shortest way to a line meets it at a right angle.
  difficulty: 3
---
## Warm up {#warm-up}
<!-- locator: Idea 1 -->
<!-- concept: dot-product -->
<!-- short -->

<!-- task: back-to-right-angles -->

<!-- task: back-to-steps -->

<!-- task: back-to-a-line -->

## The closest spot {#closest}
<!-- locator: Idea 2 -->
<!-- concept: orthogonal-projection -->
<!-- short -->

CineMatch’s front page has room for one kind of film: **crowd-pleasers**, with as much action as romance. That’s [1, 1], [2, 2], [3, 3] and everything between.

Maya likes [5, 1].

<!-- figure: 1 -->

### Slide along the line
The dashed part is what’s left over: the step from the spot to Maya.

<!-- figure: 2 -->

### A corner like in a book
At [3, 3], the leftover meets the line at a right angle. Every other spot makes a slanted step.

<!-- figure: 3 -->

### Without the sliding
How many of `a` fit under `b`? `a @ b` seems to say it, but it grows when `a` is drawn longer. The line stays the same.

<!-- figure: 4 -->

<!-- task: closest-spot -->

<!-- task: check-the-program -->

<!-- figure: 5 -->

<!-- task: shadow-claims -->

## Put it together {#together}
<!-- locator: Idea 3 -->
<!-- concept: orthogonal-projection -->
<!-- short -->

<!-- task: longer-than-maya -->

<!-- task: one-line-test -->

### Tell a friend
The closest spot on a line is a projection. What’s left over crosses the line at a right angle.

Next puzzle: one projection forgets how far Maya was from the line. **Could two of them bring her back?**

## The closest spot {#full-closest}
<!-- locator: Full text -->

You want the spot on a line that is closest to an arrow b. Think of a lamp shining straight at the line: the spot is where b’s **shadow** ends. Its proper name is the **projection** of b onto the line.

The rule that settles it: what’s left over, b minus the shadow, crosses the line at a right angle. If it didn’t, you could slide along the line and get closer.

Say the line runs through a. The shadow is some number of a’s, and the right angle tells you how many:

(a · b) / (a · a) × a

For Maya, [5, 1], on the line of [1, 1]: a · b = 6 and a · a = 2, so three of [1, 1] fit. The shadow is [3, 3].

**Why divide by a · a?** Because a · b grows when a is drawn longer, and then you multiply by a once more. The division takes both out. Draw the line with [1, 1] or with [10, 10], and the shadow stays the same.

**The one-line test.** Work out `left = b - shadow` and look at `left @ a`. If it’s 0, up to rounding, the shadow is right. Above 0 means that the spot has to move on, the way a points. Below 0, it has to go the other way.

A shadow forgets. [5, 1] and [2, 4] both land on [3, 3]. From the shadow alone, nobody can tell which one it was.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Orthogonal projection](https://textbooks.math.gatech.edu/ila/projections.html) in Interactive Linear Algebra by Dan Margalit and Joseph Rabinoff, an open textbook with pictures you can move.
