---
slug: unstable-fits
title: 'Unstable fits: one star off'
objectives:
- Spot a fit that swings with a tiny change in the data
- Test a prediction by nudging or leaving out one rating
- Fix columns that say nearly the same
concepts:
- unstable-fits
exercises:
- key: back-to-one-number
  concept: least-squares-fit
  kind: check
  dimension: application
  solved:
  - Dot the two lists.
  - Divide by the action list dotted with itself.
  parts:
  - kind: number
    ask: The best k?
    right: 2
    reply: 20 / 10 = 2.
    slips:
    - t: 20
      note: Divide that by 10.
  format: steps
  prompt: 'The model is: points = k × action. The action list is [1, 3], the points above average are [2, 6]. Which
    k fits best?'
  reference_answer: 20 / 10 = 2.
  difficulty: 2
- key: back-to-one-number-2
  concept: least-squares-fit
  kind: check
  dimension: application
  solved:
  - Dot the two lists.
  - Divide by the action list dotted with itself.
  parts:
  - kind: number
    ask: The best k?
    right: 1
    reply: 5 / 5 = 1.
    slips:
    - t: 5
      note: Divide that by 5.
  format: steps
  prompt: 'The model is: points = k × action. The action list is [2, 1], the points above average are [3, −1]. Which
    k fits best?'
  reference_answer: 5 / 5 = 1.
  difficulty: 2
  case_of: back-to-one-number
- key: back-to-one-number-3
  concept: least-squares-fit
  kind: check
  dimension: application
  solved:
  - Dot the two lists.
  - Divide by the action list dotted with itself.
  parts:
  - kind: number
    ask: The best k?
    right: 3
    reply: 9 / 3 = 3.
    slips:
    - t: 9
      note: Divide that by 3.
  format: steps
  prompt: 'The model is: points = k × action. The action list is [1, 1, 1], the points above average are [4, 0,
    5]. Which k fits best?'
  reference_answer: 9 / 3 = 3.
  difficulty: 2
  case_of: back-to-one-number
- key: back-to-one-line
  concept: linear-independence
  kind: check
  dimension: application
  solved:
  - Is one a stretched copy of the other?
  - Cross-multiply to check.
  parts:
  - kind: choice
    ask: On one line?
    right:
    - 'Yes'
    wrong:
    - t: 'No'
      note: 'Cross-multiply: 2 × 6 and 4 × 3 are both 12.'
    reply: 3 / 2 = 6 / 4, so one is 1.5 times the other.
    inOrder:
    - 'Yes'
    - 'No'
  format: steps
  prompt: Do [2, 4] and [3, 6] lie on one line through [0, 0]?
  reference_answer: 3 / 2 = 6 / 4, so one is 1.5 times the other.
  difficulty: 2
- key: back-to-one-line-2
  concept: linear-independence
  kind: check
  dimension: application
  solved:
  - Is one a stretched copy of the other?
  - Cross-multiply to check.
  parts:
  - kind: choice
    ask: On one line?
    right:
    - 'No'
    wrong:
    - t: 'Yes'
      note: 'Cross-multiply: 1.1 and 1.'
    reply: Nearly, and nearly isn’t the same. 1 × 1.1 and 1 × 1 differ.
    inOrder:
    - 'Yes'
    - 'No'
  format: steps
  prompt: Do [1, 1] and [1, 1.1] lie on one line through [0, 0]?
  reference_answer: Nearly, and nearly isn’t the same. 1 × 1.1 and 1 × 1 differ.
  difficulty: 2
  case_of: back-to-one-line
- key: back-to-one-line-3
  concept: linear-independence
  kind: check
  dimension: application
  solved:
  - Is one a stretched copy of the other?
  - Cross-multiply to check.
  parts:
  - kind: choice
    ask: On one line?
    right:
    - 'Yes'
    wrong:
    - t: 'No'
      note: Pointing backward still counts as the same line.
    reply: The second is −2 times the first.
    inOrder:
    - 'Yes'
    - 'No'
  format: steps
  prompt: Do [3, 1] and [−6, −2] lie on one line through [0, 0]?
  reference_answer: The second is −2 times the first.
  difficulty: 2
  case_of: back-to-one-line
- key: back-to-flat-machines
  concept: matrix-determinant
  kind: check
  dimension: application
  solved:
  - Multiply the first number of the first column by the second number of the second.
  - Take away the other product.
  parts:
  - kind: number
    ask: The determinant?
    right: 0.1
    reply: 1 × 2.1 − 1 × 2 = 0.1.
    slips:
    - t: 4.1
      note: Take the second product away. Don’t add it.
  format: steps
  prompt: A matrix has the columns [1, 1] and [2, 2.1]. What is its determinant?
  reference_answer: 1 × 2.1 − 1 × 2 = 0.1.
  difficulty: 2
- key: back-to-flat-machines-2
  concept: matrix-determinant
  kind: check
  dimension: application
  solved:
  - Multiply the first number of the first column by the second number of the second.
  - Take away the other product.
  parts:
  - kind: number
    ask: The determinant?
    right: 1
    reply: 3 × 3 − 2 × 4 = 1.
    slips:
    - t: 17
      note: Take the second product away. Don’t add it.
  format: steps
  prompt: A matrix has the columns [3, 2] and [4, 3]. What is its determinant?
  reference_answer: 3 × 3 − 2 × 4 = 1.
  difficulty: 2
  case_of: back-to-flat-machines
- key: back-to-flat-machines-3
  concept: matrix-determinant
  kind: check
  dimension: application
  solved:
  - Multiply the first number of the first column by the second number of the second.
  - Take away the other product.
  parts:
  - kind: number
    ask: The determinant?
    right: 1
    reply: 2 × 1.5 − 1 × 2 = 1.
    slips:
    - t: 5
      note: Take the second product away. Don’t add it.
  format: steps
  prompt: A matrix has the columns [2, 1] and [2, 1.5]. What is its determinant?
  reference_answer: 2 × 1.5 − 1 × 2 = 1.
  difficulty: 2
  case_of: back-to-flat-machines
- key: one-star-more
  concept: unstable-fits
  kind: check
  dimension: application
  confidence: true
  solved:
  - 'Work out the slope: stars apart, divided by action apart.'
  - Go on from the second film to the one you’re asked about.
  - Do it again with the new rating.
  parts:
  - kind: number
    ask: What does the line say at action 7?
    right: 3
    reply: The slope is 0, so it’s 3.
  - kind: number
    ask: The second rating changes to 4. What does the line say at action 7 now?
    right: 8
    reply: The slope is 1 now, so it’s 8. One star moved it by 5.
    slips:
    - t: 4
      note: The dot moved by one star. The line turned around the other dot, so far away it moves by something else.
  - kind: choice
    ask: Why did it move by that much?
    right:
    - The films are close together, and action 7 is far away
    wrong:
    - t: The ratings are low, so one star counts for more
      note: Add a star to both of them, and it swings just as much.
    - t: With only two films, the line has to go through both
      note: 'It does. That isn’t why it swings: a line through two films far apart hits both as well, and it stays
        calm.'
    reply: The two films are 1 apart. Action 7 is 5 from the first one, so everything is 5 times as large.
  format: steps
  prompt: A film with action 2 got 3 stars, and one with action 3 got 3 stars. The line goes through both.
  reference_answer: It went from 3 to 8. The two films are 1 apart. Action 7 is 5 from the first one, so everything
    is 5 times as large.
  difficulty: 2
- key: one-star-more-2
  concept: unstable-fits
  kind: check
  dimension: application
  confidence: true
  solved:
  - 'Work out the slope: stars apart, divided by action apart.'
  - Go on from the second film to the one you’re asked about.
  - Do it again with the new rating.
  parts:
  - kind: number
    ask: What does the line say at action 7?
    right: 5
    reply: The slope is 0.5, so it’s 5.
  - kind: number
    ask: The second rating changes to 5. What does the line say at action 7 now?
    right: 6.5
    reply: The slope is 0.75 now, so it’s 6.5. One star moved it by 1.5.
    slips:
    - t: 6
      note: The dot moved by one star. The line turned around the other dot, so far away it moves by something else.
  - kind: choice
    ask: Why did it move by that much?
    right:
    - The films are far apart, and action 7 isn’t much further
    wrong:
    - t: One rating is high, and high ratings are steadier
      note: Take a star off both, and nothing changes about the swing.
    - t: One star is never much, whatever the films are
      note: It is when the films are close together.
    reply: The two films are 4 apart. Action 7 is 6 from the first one, so it’s only one and a half times as large.
  format: steps
  prompt: A film with action 1 got 2 stars, and one with action 5 got 4 stars. The line goes through both.
  reference_answer: It went from 5 to 6.5. The two films are 4 apart. Action 7 is 6 from the first one, so it’s
    only one and a half times as large.
  difficulty: 2
  case_of: one-star-more
- key: one-star-more-3
  concept: unstable-fits
  kind: check
  dimension: application
  confidence: true
  solved:
  - 'Work out the slope: stars apart, divided by action apart.'
  - Go on from the second film to the one you’re asked about.
  - Do it again with the new rating.
  parts:
  - kind: number
    ask: What does the line say at action 0?
    right: 9
    reply: The slope is −1, so it’s 9.
  - kind: number
    ask: The second rating changes to 5. What does the line say at action 0 now?
    right: 5
    reply: The slope is 0 now, so it’s 5. One star moved it by 4.
    slips:
    - t: 10
      note: The dot moved by one star. The line turned around the other dot, so far away it moves by something else.
  - kind: choice
    ask: Why did it move by that much?
    right:
    - The films are close together, and action 0 is far away
    wrong:
    - t: The line went down before, so it had room to turn
      note: The direction doesn’t matter. The distances do.
    - t: A film with 0 action is a special case for a line
      note: It isn’t. The line would swing just as much at action 8.
    reply: The two films are 1 apart. Action 0 is 4 from the first one, so everything is 4 times as large.
  format: steps
  prompt: A film with action 4 got 5 stars, and one with action 5 got 4 stars. The line goes through both.
  reference_answer: It went from 9 to 5. The two films are 1 apart. Action 0 is 4 from the first one, so everything
    is 4 times as large.
  difficulty: 2
  case_of: one-star-more
- key: nearly-twins
  concept: unstable-fits
  kind: check
  dimension: application
  solved:
  - Take the first equation from the second. One unknown is gone.
  - Then do it again with the new number.
  parts:
  - kind: number
    ask: What is e?
    right: 2
    reply: 0.1 × e = 0.2, so e = 2, and a = 2.
  - kind: number
    ask: The last number changes from 4.2 to 4.3. What is e now?
    right: 3
    reply: 0.1 × e = 0.3, so e = 3, and a = 1.
    slips:
    - t: 2
      note: The right side is 4.3 now.
  - kind: choice
    ask: What stayed the same?
    right:
    - a + e, which is still 4
    wrong:
    - t: How much action matters
      note: a went from 2 to 1.
    - t: Nothing at all
      note: Add the two up, before and after.
    reply: For a film with as much of both, the prediction doesn’t move. Only the split between the two does.
  format: steps
  prompt: |-
    “Action” and “explosions” are nearly the same list. Fitting two films gives

    - a + e = 4
    - a + 1.1 × e = 4.2
  reference_answer: First a = 2, e = 2. Then a = 1, e = 3. The sum stays 4, and the split swings.
  difficulty: 2
- key: nearly-twins-2
  concept: unstable-fits
  kind: check
  dimension: application
  solved:
  - Take the first equation from the second. One unknown is gone.
  - Then do it again with the new number.
  parts:
  - kind: number
    ask: What is e?
    right: 1
    reply: 0.2 × e = 0.2, so e = 1, and a = 4.
  - kind: number
    ask: The last number changes from 5.2 to 5.8. What is e now?
    right: 4
    reply: 0.2 × e = 0.8, so e = 4, and a = 1.
    slips:
    - t: 1
      note: The right side is 5.8 now.
  - kind: choice
    ask: What stayed the same?
    right:
    - a + e, which is still 5
    wrong:
    - t: How much action matters
      note: a went from 4 to 1.
    - t: Nothing at all
      note: Add the two up, before and after.
    reply: For a film with as much of both, the prediction doesn’t move. Only the split between the two does.
  format: steps
  prompt: |-
    “Action” and “explosions” are nearly the same list. Fitting two films gives

    - a + e = 5
    - a + 1.2 × e = 5.2
  reference_answer: First a = 4, e = 1. Then a = 1, e = 4. The sum stays 5, and the split swings.
  difficulty: 2
  case_of: nearly-twins
- key: nearly-twins-3
  concept: unstable-fits
  kind: check
  dimension: application
  solved:
  - Take the first equation from the second. One unknown is gone.
  - Then do it again with the new number.
  parts:
  - kind: number
    ask: What is e?
    right: 0
    reply: 0.1 × e = 0, so e = 0, and a = 3.
  - kind: number
    ask: The last number changes from 3 to 3.3. What is e now?
    right: 3
    reply: 0.1 × e = 0.3, so e = 3, and a = 0.
    slips:
    - t: 0
      note: The right side is 3.3 now.
  - kind: choice
    ask: What stayed the same?
    right:
    - a + e, which is still 3
    wrong:
    - t: How much action matters
      note: a went from 3 to 0.
    - t: Nothing at all
      note: Add the two up, before and after.
    reply: For a film with as much of both, the prediction doesn’t move. Only the split between the two does.
  format: steps
  prompt: |-
    “Action” and “explosions” are nearly the same list. Fitting two films gives

    - a + e = 3
    - a + 1.1 × e = 3
  reference_answer: First a = 3, e = 0. Then a = 0, e = 3. The sum stays 3, and the split swings.
  difficulty: 2
  case_of: nearly-twins
- key: leave-one-out
  concept: unstable-fits
  kind: check
  dimension: application
  solved:
  - What’s the largest one, and what’s the smallest?
  - Is it one rating that makes the difference, or none?
  parts:
  - kind: number
    ask: How far apart are the largest and the smallest?
    right: 2.7
    reply: 4.2 − 1.5 = 2.7.
  - kind: choice
    ask: What do you make of the prediction?
    right:
    - It hangs on the third rating
    wrong:
    - t: It’s steady
      note: One of the five runs says 1.5.
    - t: The third rating is wrong
      note: It may be right. You only know that everything depends on it.
    reply: Without that one, it drops to 1.5. All the others hardly matter.
  format: steps
  prompt: 'With all her ratings, the model gives Tess’s next film 4 stars. Then it’s fitted again and again, each
    time without one rating: 4.1, 3.9, 1.5, 4, 4.2.'
  reference_answer: Without that one, it drops to 1.5. All the others hardly matter.
  difficulty: 2
- key: leave-one-out-2
  concept: unstable-fits
  kind: check
  dimension: application
  solved:
  - What’s the largest one, and what’s the smallest?
  - Is it one rating that makes the difference, or none?
  parts:
  - kind: number
    ask: How far apart are the largest and the smallest?
    right: 0.3
    reply: 3.7 − 3.4 = 0.3.
  - kind: choice
    ask: What do you make of the prediction?
    right:
    - It’s steady
    wrong:
    - t: It’s right
      note: Steady isn’t the same as right. All five runs could be wrong in the same way.
    - t: It hangs on the fourth rating
      note: Without that one it’s 3.7. That’s hardly a change.
    reply: Whichever rating is left out, it stays near 3.5.
  format: steps
  prompt: 'With all her ratings, the model gives Tess’s next film 3.5 stars. Then it’s fitted again and again, each
    time without one rating: 3.4, 3.6, 3.5, 3.7, 3.4.'
  reference_answer: Whichever rating is left out, it stays near 3.5.
  difficulty: 2
  case_of: leave-one-out
- key: leave-one-out-3
  concept: unstable-fits
  kind: check
  dimension: application
  solved:
  - What’s the largest one, and what’s the smallest?
  - Is it one rating that makes the difference, or none?
  parts:
  - kind: number
    ask: How far apart are the largest and the smallest?
    right: 4.2
    reply: 5 − 0.8 = 4.2.
  - kind: choice
    ask: What do you make of the prediction?
    right:
    - It’s shaky all over
    wrong:
    - t: It’s steady, since the middle is 3
      note: The middle hides how far apart they are.
    - t: It hangs on one rating
      note: Four of the five change it a lot.
    reply: Almost every rating moves it by more than a star.
  format: steps
  prompt: 'With all her ratings, the model gives Tess’s next film 3 stars. Then it’s fitted again and again, each
    time without one rating: 5, 1.2, 4.4, 0.8, 3.'
  reference_answer: Almost every rating moves it by more than a star.
  difficulty: 2
  case_of: leave-one-out
- key: wobble-claims
  concept: unstable-fits
  kind: check
  dimension: application
  solved:
  - Think of two dots close together, and two far apart.
  - Nudge one of them.
  - One case that breaks it is enough for “not always”.
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Not always
    wrong:
    - t: Yes, always
      note: Look for one case that breaks it.
    reply: A perfect fit can still be shaky.
    inOrder:
    - Yes, always
    - Not always
  - kind: choice
    ask: Which line breaks it?
    right:
    - One through action 4 and 5, read at action 30
    wrong:
    - t: One through action 0 and 30, read at 15
      note: 'That one is steady: the dots stand on both sides.'
    - t: One through action 4 and 5, read at 4
      note: That’s one of the dots. It moves only when that dot does.
    reply: It hits both dots, and one star more moves the far end by 26.
  format: steps
  prompt: '**Claim:** if a line goes right through its dots, you can trust it anywhere.'
  reference_answer: Small misses say how well the line fits what it has seen. They don’t say how steady it is elsewhere.
  difficulty: 2
- key: wobble-claims-2
  concept: unstable-fits
  kind: check
  dimension: application
  solved:
  - Think of two dots close together, and two far apart.
  - Nudge one of them.
  - One case that breaks it is enough for “not always”.
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Not always
    wrong:
    - t: Yes, always
      note: Look for one case that breaks it.
    reply: Steady only means that it doesn’t swing.
    inOrder:
    - Yes, always
    - Not always
  - kind: choice
    ask: Which prediction is steady and wrong?
    right:
    - “Every film gets 3 stars”
    wrong:
    - t: The line through action 4 and 5, read at 30
      note: That one isn’t steady.
    - t: One that hangs on a single rating
      note: That’s the opposite of steady.
    reply: 'Change any rating you like: it still says 3.'
  format: steps
  prompt: '**Claim:** a steady prediction is a correct prediction.'
  reference_answer: 'Test both: does it swing, and does it miss?'
  difficulty: 2
  case_of: wobble-claims
- key: wobble-claims-3
  concept: unstable-fits
  kind: check
  dimension: application
  solved:
  - Think of two dots close together, and two far apart.
  - Nudge one of them.
  - One case that breaks it is enough for “not always”.
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Not always
    wrong:
    - t: Yes, always
      note: Look for one case that breaks it.
    reply: More ratings help, and spread helps more.
    inOrder:
    - Yes, always
    - Not always
  - kind: choice
    ask: What helps most for a slope between action 4 and 5?
    right:
    - Ratings at action 0 and 10
    wrong:
    - t: Ten more at action 4
      note: The other end still swings.
    - t: More exact stars, such as 4.25
      note: A small nudge is still made ten times as large far away.
    reply: They hold the line at both ends.
  format: steps
  prompt: '**Claim:** ten more ratings at the same two spots make the slope just as steady as spreading out.'
  reference_answer: 'It’s like holding a pole: two hands far apart hold it steadier than ten hands in one place.'
  difficulty: 2
  case_of: wobble-claims
- key: wobble-claims-4
  concept: unstable-fits
  kind: check
  dimension: application
  solved:
  - Think of two dots close together, and two far apart.
  - Nudge one of them.
  - One case that breaks it is enough for “not always”.
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Yes, always
    wrong:
    - t: Not always
      note: Try to break it. You can’t.
    reply: The model can’t tell them apart.
    inOrder:
    - Yes, always
    - Not always
  - kind: choice
    ask: What makes it true?
    right:
    - Any split between the two fits equally well
    wrong:
    - t: A copy makes the misses larger
      note: The misses stay just as they were.
    - t: The computer always stops
      note: Sometimes it does. `lstsq` quietly picks one of the splits.
    reply: '3 of the first and 1 of the second, or 1 and 3: the predictions are the same.'
  format: steps
  prompt: '**Claim:** if two columns are exact copies, there isn’t a single best answer.'
  reference_answer: 'That’s the spare arrow from the first unit: many recipes for one spot.'
  difficulty: 2
  case_of: wobble-claims
- key: the-twin-column
  concept: unstable-fits
  kind: check
  dimension: application
  code:
  - action = np.array([1, 2, 3])
  - booms = np.array([1, 2, 3.1])
  - stars = np.array([2, 4, 6.5])
  - A = np.column_stack([action, booms])
  - 'print(np.linalg.lstsq(A, stars)[0])   # [-3.  5.]'
  solved:
  - Which columns does the model get?
  - Nudge one number and fit again.
  - Which line lets the answer swing?
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 4
    miss: All three lists are right. Which line hands the model two columns that it can’t tell apart?
    reply: Line 4 gives it action twice, in a slightly different spelling.
  - kind: fix
    ask: Fix it.
    text: A = np.column_stack([{{action}}])
    tiles:
    - t: action, action
      note: 'Exact copies are even worse: every split fits.'
    - t: booms, action
      note: The same two, in another order.
    reply: 'One number comes out, 2.11: about 2 points for each action.'
    typed:
    - A = np.column_stack([booms])
    - A = np.column_stack([action + booms])
    - A = np.column_stack([(action + booms) / 2])
    slips:
    - t: A = np.column_stack([action, booms, stars])
      note: Now it may use the answer to predict the answer.
  - kind: choice
    ask: Why −3 and 5?
    right:
    - The tiny differences got blown up
    wrong:
    - t: Leo dislikes action
      note: He gives more stars for more action. Look at the list.
    - t: The lists are too short
      note: Three films are enough for one column. It’s the second one that makes trouble.
    reply: −3 + 5 is 2, and that part is right. The split between the two is noise.
  format: steps
  prompt: “booms” counts explosions. Since it was added, the model says that action is **bad** for Leo. He loves
    it.
  reference_answer: 'Two columns that say nearly the same: keep one of them, or mix them into one.'
  difficulty: 2
- key: the-twin-column-2
  concept: unstable-fits
  kind: check
  dimension: application
  code:
  - seen = np.array([4, 5])
  - 'def is_safe(action):'
  - '    return action > 0'
  - 'print(is_safe(30))        # True'
  solved:
  - Which films has Leo rated?
  - Try a film below them, one between them and one above.
  - Which line decides what is safe?
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 3
    miss: Line 1 is what Leo has rated. Which line decides what counts as safe?
    reply: Line 3 only asks whether it’s above 0, and 30 is.
  - kind: fix
    ask: Fix it.
    text: return {{seen.min() <= action <= seen.max()}}
    tiles:
    - t: action in seen
      note: That refuses 4.5, which lies right between them.
    - t: action < 100
      note: 30 is still allowed, and so is 99.
    reply: 30 is far outside 4 to 5, so it says False.
    typed:
    - return seen.max() >= action >= seen.min()
    - return 4 <= action <= 5
    - return bool(seen.min() <= action <= seen.max())
    slips:
    - t: return action <= seen.max()
      note: That keeps 30 out, and lets 0 in.
  - kind: choice
    ask: Why is far away dangerous?
    right:
    - Small errors grow with the distance
    wrong:
    - t: Films with action 30 are bad
      note: They may be great. The line just doesn’t know.
    - t: The line ends at 5
      note: A line goes on. That’s the trouble.
    reply: One star between 4 and 5 becomes 26 stars at 30.
  format: steps
  prompt: Leo rated films with action 4 and 5 only. The program should say no to any film outside of what he has
    rated, on either side.
  reference_answer: Between the known films, a nudge stays small. Outside, it grows.
  difficulty: 2
  case_of: the-twin-column
- key: unstable-recall-1
  concept: unstable-fits
  kind: end_check
  stage: recall
  dimension: application
  groups:
    Unstable:
    - One rating moves by 0.1, and the prediction by 3
    - Without one of 40 ratings, 4 stars become 1
    Steady:
    - One rating moves by 1, and the prediction by 0.1
    - 'Whichever rating you leave out: 3.9 to 4.1 stars'
  replies:
  - piece: One rating moves by 1, and the prediction by 0.1
    note: That’s a large nudge with hardly any effect.
  format: sort
  prompt: Which of these predictions come from an unstable fit?
  reference_answer: Compare what changed in the data with what changed in the answer.
  difficulty: 2
- key: unstable-recall-2
  concept: unstable-fits
  kind: end_check
  stage: recall
  dimension: application
  answer: 6
  tolerance: 0.001
  format: numeric
  prompt: The model predicts 3.2 stars. You raise one rating by 0.5 and fit again. Now it says 6.2. By how much
    does the prediction move for each star on that rating?
  reference_answer: 3 stars for half a star makes 6 for a whole one. A prediction like that hangs on one rating.
  difficulty: 2
- key: unstable-apply-1
  concept: unstable-fits
  kind: end_check
  stage: apply
  dimension: application
  answer: 10
  tolerance: 0
  format: numeric
  prompt: A line goes through [1, 3] and [2, 3]. The second dot moves up to [2, 4]. By how much does the line move
    at 11?
  reference_answer: The slope goes from 0 to 1, and 11 is 10 to the right of the first dot.
  difficulty: 2
- key: unstable-distinguish-1
  concept: unstable-fits
  kind: end_check
  stage: distinguish
  dimension: analysis
  groups:
    Nearly twins:
    - Height in inches, height in feet
    - Runtime, runtime with credits
    Fine together:
    - Action, romance
    - Price, color
  replies:
  - piece: Runtime, runtime with credits
    note: They differ by a few minutes on every film.
  format: sort
  prompt: Each pair is two columns for a model. Which pairs make trouble?
  reference_answer: Twins say the same thing twice, and the model splits the credit almost at random.
  difficulty: 2
- key: unstable-transfer-1
  concept: unstable-fits
  kind: end_check
  stage: transfer
  dimension: application
  options:
  - text: Two counts side by side, and a year far away
    correct: true
  - text: Counting people is never exact
    note: True, and with counts from 1950 on, small errors wouldn’t matter much.
  - text: Two counts can’t make a line
    note: They can. That’s how they got the prediction.
  format: choice
  prompt: A town counted its people in 2024 and in 2025, and predicts the year 2100 from that. What’s the trouble?
  reference_answer: One hundred people more or less in 2025 become thousands in 2100.
  difficulty: 3
---
## One star more {#swing}
<!-- locator: Idea 1 -->
<!-- concept: unstable-fits -->
<!-- short -->

Leo rated two films. Action 4 got 4 stars, and action 5 got 4 stars too. So CineMatch says 4 stars for a film with action 8.

Then Leo changes his mind: the second film gets **5** stars.

<!-- figure: 1 -->

### Nudge one rating
The line follows the two dots by itself. Watch the ring at action 8.

<!-- figure: 2 -->

### Two hands on a pole
Hold a pole with two hands side by side, and its far end swings around. Hold it with your hands far apart, and it stays calm.

<!-- figure: 3 -->

<!-- task: one-star-more -->

### Twins are bunched too
Give a model two columns that say nearly the same, such as action and explosions. It can hardly tell them apart, so it splits the credit almost at random.

<!-- task: nearly-twins -->

<!-- task: leave-one-out -->

<!-- task: wobble-claims -->

## Earlier ideas, mixed in {#warm-up}
<!-- locator: Idea 2 -->
<!-- concept: least-squares-fit -->
<!-- short -->

<!-- task: back-to-one-number -->

<!-- task: back-to-one-line -->

<!-- task: back-to-flat-machines -->

## Put it together {#together}
<!-- locator: Idea 3 -->
<!-- concept: unstable-fits -->
<!-- short -->

<!-- task: the-twin-column -->

### Tell a friend
Before you trust a fit, nudge one number. If the answer jumps, it hangs on that number alone.

Next puzzle: Ana has rated a single film. You can’t ask for more. **How do you keep one rating from shouting?**

## One star more {#full-swing}
<!-- locator: Full text -->

Two ratings, at action 4 and action 5, and a question about action 8. One star more on the second film moves the answer from 4 stars to 8. Nothing is broken here. The arithmetic is right, and the prediction is worthless.

The reason is in the distances. The two dots are 1 apart, and action 8 is 4 away from the first one. So whatever happens between the dots happens 4 times as strongly out there. Dots that stand far apart hold a line steady, like two hands far apart on a pole.

**The same thing happens with columns.** Say a model gets “action” and “explosions”, and the two lists are nearly the same. Then a + e is settled, but the split between a and e isn’t. A tiny change in one rating turns “2 and 2” into “1 and 3”, or into “−3 and 5”. The columns lie almost on one line, and `A.T @ A` is almost flat: its determinant is nearly 0.

**The nudge test.** You don’t need theory to find out. Change one rating by a little, or leave one out, and fit again. If the answer hardly moves, it’s steady. If it jumps, say so, or don’t show it.

Steady isn’t the same as right. “Everybody gives 3 stars” is perfectly steady. So test both: does it swing, and does it miss?

What helps:

- ratings that are spread out,
- one column in place of two twins,
- staying near the films you know,
- a small pull toward the average, called ridge regression. That’s the next lesson.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Multicollinearity](https://en.wikipedia.org/wiki/Multicollinearity) on Wikipedia: that’s what people call columns that say nearly the same.
