---
slug: residuals
title: 'Residuals: how far off, and where'
objectives:
- Say how far off a prediction is, and where not to trust it
- Read the misses from left to right
- Tell a wrong shape from an odd dot
concepts:
- residuals
exercises:
- key: give-or-take
  concept: residuals
  kind: check
  dimension: application
  solved:
  - What does the line say there?
  - 'Typical miss: average the squares, then take the square root.'
  - Look at where the known films are.
  parts:
  - kind: number
    ask: What does the line say at action 3?
    right: 2.5
    reply: 0.5 × 3 + 1 = 2.5.
  - kind: number
    ask: What is the typical miss?
    right: 1
    reply: The squares average 1, and the square root of that is 1.
    slips:
    - t: 0
      note: The plain misses cancel out. Square them first.
  - kind: choice
    ask: What’s the honest thing to say?
    right:
    - “About 2.5, give or take 1”
    wrong:
    - t: “Exactly 2.5”
      note: The line has missed before, and it will miss again.
    - t: “2.5, and at action 40 it’s 21”
      note: No film with action 40 was ever rated. The line knows nothing about that.
    reply: A number with its typical miss.
  format: steps
  prompt: 'The line is: stars = 0.5 × action + 1. On films with action 0 to 6, it missed by 1, −1, −1, 1.'
  reference_answer: The line says 2.5, and it’s typically off by 1. Say both.
  difficulty: 2
- key: give-or-take-2
  concept: residuals
  kind: check
  dimension: application
  solved:
  - What does the line say there?
  - 'Typical miss: average the squares, then take the square root.'
  - Look at where the known films are.
  parts:
  - kind: number
    ask: What does the line say at action 5?
    right: 4
    reply: 0.4 × 5 + 2 = 4.
  - kind: number
    ask: What is the typical miss?
    right: 2
    reply: The squares average 4, and the square root of that is 2.
    slips:
    - t: 0
      note: The plain misses cancel out. Square them first.
    - t: 4
      note: That’s the average square. Take the root to get back to stars.
  - kind: choice
    ask: What’s the honest thing to say?
    right:
    - “About 4, give or take 2”
    wrong:
    - t: “Exactly 4”
      note: The line has missed before, and it will miss again.
    - t: “4, and at action 40 it’s 18”
      note: No film with action 40 was ever rated. The line knows nothing about that.
    reply: A number with its typical miss.
  format: steps
  prompt: 'The line is: stars = 0.4 × action + 2. On films with action 1 to 9, it missed by 2, −2, −2, 2.'
  reference_answer: The line says 4, and it’s typically off by 2. Say both.
  difficulty: 2
  case_of: give-or-take
- key: give-or-take-3
  concept: residuals
  kind: check
  dimension: application
  solved:
  - What does the line say there?
  - 'Typical miss: average the squares, then take the square root.'
  - Look at where the known films are.
  parts:
  - kind: number
    ask: What does the line say at action 4?
    right: 4
    reply: 1 × 4 + 0 = 4.
  - kind: number
    ask: What is the typical miss?
    right: 3
    reply: The squares average 9, and the square root of that is 3.
    slips:
    - t: 0
      note: The plain misses cancel out. Square them first.
    - t: 2.5
      note: That’s the average without the signs. Square first, and take the root at the end.
    - t: 9
      note: That’s the average square. Take the root to get back to stars.
  - kind: choice
    ask: What’s the honest thing to say?
    right:
    - “About 4, give or take 3”
    wrong:
    - t: “Exactly 4”
      note: The line has missed before, and it will miss again.
    - t: “4, and at action 40 it’s 40”
      note: No film with action 40 was ever rated. The line knows nothing about that.
    reply: A number with its typical miss.
  format: steps
  prompt: 'The line is: stars = 1 × action + 0. On films with action 1 to 8, it missed by 1, −5, 1, 3.'
  reference_answer: The line says 4, and it’s typically off by 3. Say both.
  difficulty: 2
  case_of: give-or-take
- key: read-the-misses
  concept: residuals
  kind: check
  dimension: application
  groups:
    A line fits:
    - 0.2, −0.3, 0.1, −0.2, 0.2
    It’s a curve:
    - −2, 1, 2, 1, −2
    - 3, 0, −2, −2, 1
    One odd dot:
    - 0.1, −0.2, 6, −0.1, 0.1
  replies:
  - piece: 3, 0, −2, −2, 1
    note: Above, then below, then above again, in one sweep.
  - piece: 0.2, −0.3, 0.1, −0.2, 0.2
    note: Small, and changing sides at random.
  format: sort
  prompt: Four lines, and their misses from left to right. What does each one tell you?
  reference_answer: Random misses mean that the line has done its job. A sweep means that a line is the wrong shape.
    Give the fit one more column, action × action, and it can bend.
  difficulty: 2
- key: read-the-misses-2
  concept: residuals
  kind: check
  dimension: application
  groups:
    It’s a curve:
    - −3, −1, 2, 3, 2, 0, −3
    Less sure on the right:
    - 0.1, −0.2, 1, −1, 3, −3
    One odd dot:
    - 0, 0.1, −0.1, 0, −5, 0.1
  replies:
  - piece: 0.1, −0.2, 1, −1, 3, −3
    note: They change sides, and they grow. One “give or take” for all would be wrong.
  format: sort
  prompt: Three lines, and their misses from left to right. What does each one tell you?
  reference_answer: Look at the sides and at the sizes.
  difficulty: 2
  case_of: read-the-misses
- key: read-the-misses-3
  concept: residuals
  kind: check
  dimension: application
  groups:
    Keep the line:
    - 1, −1, 1, 0, −1
    Try a curve:
    - 4, 1, −2, −3, −1, 2
    Look at that one rating:
    - 0.3, −0.1, −9, 0.2, 0.1
  replies:
  - piece: 0.3, −0.1, −9, 0.2, 0.1
    note: It may be a typo, a troll or a real surprise. Look before you delete.
  format: sort
  prompt: What would you do next, going by the misses?
  reference_answer: The average miss would hide all of this. The list shows it.
  difficulty: 2
  case_of: read-the-misses
- key: typical-miss
  concept: residuals
  kind: check
  dimension: application
  code:
  - misses = np.array([1, -1, -1, 1])
  - typical = misses.mean()
  - 'print(typical)            # 0.0'
  solved:
  - Say in words what the program should tell you.
  - Work it out on paper for these numbers.
  - Which line does something else?
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 2
    miss: The line misses every film by one star. Which line turns the misses into one number?
    reply: Line 2 averages pluses and minuses, and they cancel out.
  - kind: fix
    ask: Fix it.
    text: typical = np.sqrt(np.mean({{misses ** 2}}))
    tiles:
    - t: misses
      note: They still cancel out.
    - t: misses * 2
      note: Doubled, they still cancel out.
    reply: Squares are never negative. Typically off by 1 star.
    typed:
    - typical = np.sqrt((misses ** 2).mean())
    - typical = np.mean(misses ** 2) ** 0.5
    - typical = np.sqrt(misses @ misses / len(misses))
    slips:
    - t: typical = np.mean(misses ** 2) - 1
      note: That’s 1 − 1 = 0 again. Nothing should be taken away. Take the root.
    - t: typical = np.abs(misses).mean()
      note: That’s an honest number as well, and here it’s 1 too. Ours squares first, so that a big miss counts
        for more.
    - t: typical = np.mean(np.abs(misses))
      note: That’s an honest number as well, and here it’s 1 too. Ours squares first, so that a big miss counts
        for more.
    - t: typical = misses.sum()
      note: That’s 0 as well.
  - kind: choice
    ask: Why would it say 0 for **every** best line?
    right:
    - The misses of a best line add up to 0
    wrong:
    - t: Every best line is perfect
      note: This one misses all four films.
    - t: '`mean` always gives 0'
      note: The mean of [1, 2, 3] is 2.
    reply: Otherwise you could shift it and do better.
  format: steps
  prompt: This should say how far off the line usually is. It says 0, and that’s nonsense.
  reference_answer: Square, average, then take the root. Plain misses always cancel out.
  difficulty: 2
- key: typical-miss-2
  concept: residuals
  kind: check
  dimension: application
  code:
  - slope, start = 0.5, 1
  - 'def predict(action):'
  - '    stars = slope * action + start'
  - '    return stars, "give or take 1"'
  - 'print(predict(40))        # (21.0, ''give or take 1'')'
  solved:
  - Say in words what the program should tell you.
  - Work it out on paper for these numbers.
  - Which line does something else?
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 4
    miss: Line 3 is the line, and the line is fine. Where does the program promise more than it knows?
    reply: Line 4 promises the same “give or take” everywhere, even where nobody ever rated a film.
  - kind: fix
    ask: Fix it.
    text: return stars, "give or take 1" if {{0 <= action <= 6}} else "no idea"
    tiles:
    - t: stars > 0
      note: 21 is above 0. The question is whether films like that were ever rated.
    - t: action > 0
      note: 40 is above 0 as well.
    reply: 21 stars, and it now admits that it has no idea.
    typed:
    - return stars, "no idea" if action > 6 or action < 0 else "give or take 1"
    slips:
    - t: return min(stars, 5), "give or take 1"
      note: Now it says 5 stars, and it’s just as sure as before.
  - kind: choice
    ask: What does the typical miss tell you about action 40?
    right:
    - Nothing
    wrong:
    - t: It’s 1 there too
      note: Nobody has checked. The line could be off by 20.
    - t: It’s 21
      note: That’s the prediction, not the miss.
    reply: It was measured on films with action 0 to 6.
  format: steps
  prompt: Films with action 0 to 6 were rated. The program should warn when it’s asked about something else.
  reference_answer: A typical miss only counts for films like the ones it was measured on.
  difficulty: 2
  case_of: typical-miss
- key: typical-miss-3
  concept: residuals
  kind: check
  dimension: application
  code:
  - misses = np.array([0, 3, -4, 0, 1])
  - squares = misses ** 2
  - 'print(squares.sum())      # 26'
  - 'print(np.sqrt(squares.mean()).round(2))   # 2.28'
  solved:
  - Say in words what the program should tell you.
  - Work it out on paper for these numbers.
  - Which line does something else?
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 0
    miss: It’s all in order this time. Check each line against the goal.
    reply: Nothing’s wrong here.
  - kind: choice
    ask: Which of the two numbers would you tell a user?
    right:
    - 'The second: about 2.3 stars'
    wrong:
    - t: 'The first: 26'
      note: 26 what? It’s squared stars, and with more films it gets larger.
    - t: 'Neither: the misses cancel out'
      note: They’d add up to 0. But these are squares.
    reply: It’s in stars, and it doesn’t grow just because more films are added.
  format: steps
  prompt: The goal is the typical miss of a line on five films.
  reference_answer: The sum of squares is for comparing lines. The root of the average square is for people.
  difficulty: 2
  case_of: typical-miss
- key: back-to-one-miss
  concept: least-squares-fit
  kind: check
  dimension: application
  solved:
  - What does the line say there?
  - The miss is what they gave, minus what the line said.
  parts:
  - kind: number
    ask: The miss?
    right: 2
    reply: The line says 3, and 5 − 3 = 2.
    slips:
    - t: -2
      note: Start from the stars they gave, and take the line’s number away.
  format: steps
  prompt: 'The line is: stars = 0.5 × action + 1. A film with action 4 got 5 stars. By how much did the line miss
    it?'
  reference_answer: The line says 3, so the miss is 2.
  difficulty: 2
- key: back-to-one-miss-2
  concept: least-squares-fit
  kind: check
  dimension: application
  solved:
  - What does the line say there?
  - The miss is what they gave, minus what the line said.
  parts:
  - kind: number
    ask: The miss?
    right: -1
    reply: The line says 2, and 1 − 2 = −1.
    slips:
    - t: 1
      note: Start from the stars they gave, and take the line’s number away.
  format: steps
  prompt: 'The line is: stars = 1 × action − 1. A film with action 3 got 1 star. By how much did the line miss it?'
  reference_answer: The line says 2, so the miss is −1.
  difficulty: 2
  case_of: back-to-one-miss
- key: back-to-one-miss-3
  concept: least-squares-fit
  kind: check
  dimension: application
  solved:
  - What does the line say there?
  - The miss is what they gave, minus what the line said.
  parts:
  - kind: number
    ask: The miss?
    right: -3
    reply: The line says 4, and 1 − 4 = −3.
    slips:
    - t: 3
      note: Start from the stars they gave, and take the line’s number away.
  format: steps
  prompt: 'The line is: stars = 2 × action + 0. A film with action 2 got 1 star. By how much did the line miss it?'
  reference_answer: The line says 4, so the miss is −3.
  difficulty: 2
  case_of: back-to-one-miss
- key: back-to-squared-leftovers
  concept: orthogonal-projection
  kind: check
  dimension: application
  solved:
  - Take the spot away from the arrow.
  - Square both numbers and add.
  parts:
  - kind: number
    ask: Squared length?
    right: 8
    reply: '[5, 1] − [3, 3] = [2, −2], and 2 × 2 + −2 × −2 = 8.'
    slips:
    - t: 0
      note: Square both numbers first, then add.
  format: steps
  prompt: The spot on a line closest to [5, 1] is [3, 3]. How long is what’s left over, **squared**?
  reference_answer: What’s left over is [2, −2], and its squared length is 8.
  difficulty: 2
- key: back-to-squared-leftovers-2
  concept: orthogonal-projection
  kind: check
  dimension: application
  solved:
  - Take the spot away from the arrow.
  - Square both numbers and add.
  parts:
  - kind: number
    ask: Squared length?
    right: 18
    reply: '[1, 7] − [4, 4] = [−3, 3], and −3 × −3 + 3 × 3 = 18.'
    slips:
    - t: 0
      note: Square both numbers first, then add.
  format: steps
  prompt: The spot on a line closest to [1, 7] is [4, 4]. How long is what’s left over, **squared**?
  reference_answer: What’s left over is [−3, 3], and its squared length is 18.
  difficulty: 2
  case_of: back-to-squared-leftovers
- key: back-to-squared-leftovers-3
  concept: orthogonal-projection
  kind: check
  dimension: application
  solved:
  - Take the spot away from the arrow.
  - Square both numbers and add.
  parts:
  - kind: number
    ask: Squared length?
    right: 5
    reply: '[5, 5] − [6, 3] = [−1, 2], and −1 × −1 + 2 × 2 = 5.'
    slips:
    - t: 1
      note: Square both numbers first, then add.
  format: steps
  prompt: The spot on a line closest to [5, 5] is [6, 3]. How long is what’s left over, **squared**?
  reference_answer: What’s left over is [−1, 2], and its squared length is 5.
  difficulty: 2
  case_of: back-to-squared-leftovers
- key: miss-claims
  concept: residuals
  kind: check
  dimension: application
  solved:
  - Write down three or four misses.
  - Work out their typical miss.
  - One case that breaks it is enough for “not always”.
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Not always
    wrong:
    - t: Yes, always
      note: Look for one case that breaks it.
    reply: It’s a kind of average.
    inOrder:
    - Yes, always
    - Not always
  - kind: choice
    ask: Which misses show it?
    right:
    - 0, 0, 0, 2
    wrong:
    - t: 1, −1, 1, −1
      note: The typical miss is 1, and no film is off by more.
    - t: 0, 0, 0, 0
      note: The typical miss is 0 here.
    reply: The squares add up to 4, so the average is 1. And one film is off by 2.
  format: steps
  prompt: '**Claim:** if the typical miss is 1 star, no film is missed by more than 1 star.'
  reference_answer: Many small misses and a few large ones can give the same typical miss. So look at the list too.
  difficulty: 2
- key: miss-claims-2
  concept: residuals
  kind: check
  dimension: application
  solved:
  - Write down three or four misses.
  - Work out their typical miss.
  - One case that breaks it is enough for “not always”.
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Not always
    wrong:
    - t: Yes, always
      note: Look for one case that breaks it.
    reply: Pluses and minuses cancel out.
    inOrder:
    - Yes, always
    - Not always
  - kind: choice
    ask: Which misses show it?
    right:
    - 4, −4, 4, −4
    wrong:
    - t: 0.1, −0.1, 0.1, −0.1
      note: They add up to 0, and here the line really is good.
    - t: 3, 3, 3, 3
      note: These add up to 12.
    reply: They add up to 0, and the line is off by 4 stars each time.
  format: steps
  prompt: '**Claim:** if the misses add up to 0, the line is a good one.'
  reference_answer: For any best line, the misses add up to 0. It says nothing about how large they are.
  difficulty: 2
  case_of: miss-claims
- key: miss-claims-3
  concept: residuals
  kind: check
  dimension: application
  solved:
  - Write down three or four misses.
  - Work out their typical miss.
  - One case that breaks it is enough for “not always”.
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Yes, always
    wrong:
    - t: Not always
      note: Try to break it. You can’t.
    reply: The root undoes the squaring.
    inOrder:
    - Yes, always
    - Not always
  - kind: choice
    ask: Which numbers show it?
    right:
    - Misses 1, −1 and then 2, −2
    wrong:
    - t: Misses 1, −1 and then 4, −4
      note: That’s four times as large, and so is the typical miss.
    - t: Misses 1, −1 and then 1, −1, 1, −1
      note: That’s more misses, not larger ones. It stays at 1.
    reply: The typical miss goes from 1 to 2.
  format: steps
  prompt: '**Claim:** make every miss twice as large, and the typical miss is twice as large.'
  reference_answer: The average square gets 4 times as large, and the root of 4 is 2. That’s why the typical miss
    is in stars again.
  difficulty: 2
  case_of: miss-claims
- key: find-the-odd-one
  concept: residuals
  kind: check
  dimension: application
  code:
  - films = ["Crash", "June", "Chase"]
  - misses = np.array([0.5, -4.0, 1.0])
  - worst = np.argmax(misses)
  - 'print(films[worst])       # Chase'
  solved:
  - Which film is furthest from the line?
  - Does the sign matter for that?
  - Compare with what the program prints.
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 3
    miss: 'The lists are right: June is off by 4. Which line picks the film?'
    reply: Line 3 looks for the largest number, and −4 is the smallest.
  - kind: fix
    ask: Fix it.
    text: worst = np.argmax({{np.abs(misses)}})
    tiles:
    - t: -misses
      note: That finds June here, and misses a film that’s 4 **above** the line.
    - t: misses - misses.mean()
      note: Everything moves by the same amount, so Chase still wins.
    reply: '0.5, 4 and 1: June it is.'
    typed:
    - worst = np.argmax(misses ** 2)
    - worst = np.argmax(abs(misses))
    - worst = np.abs(misses).argmax()
    slips:
    - t: worst = np.argmin(misses)
      note: That finds June here, and misses a film that’s 4 **above** the line.
  - kind: choice
    ask: What should happen to June now?
    right:
    - Someone looks at it
    wrong:
    - t: It gets deleted
      note: Then nobody finds out what was wrong. It may be the most useful rating of all.
    - t: The line gets redrawn through June
      note: Then it misses the other two.
    reply: It may be a typo, or a film that the model doesn’t understand.
  format: steps
  prompt: The program should show the film that the line misses by the most, above or below.
  reference_answer: Far off counts in both directions. So take the sign away first, or square.
  difficulty: 2
- key: find-the-odd-one-2
  concept: residuals
  kind: check
  dimension: application
  code:
  - action = np.array([5, 1, 3])
  - misses = np.array([-2, -1, 3])
  - order = np.argsort(action)
  - 'print(misses[order])      # [-1  3 -2]'
  solved:
  - Which film is furthest from the line?
  - Does the sign matter for that?
  - Compare with what the program prints.
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 0
    miss: It’s all in order this time. Check each line against the goal.
    reply: Nothing’s wrong here.
  - kind: choice
    ask: Why sort by action before you read them?
    right:
    - A curve only shows if the dots come in order
    wrong:
    - t: The typical miss gets smaller
      note: The order changes nothing about its size.
    - t: '`argsort` removes the odd ones'
      note: It only says in which order to take them.
    reply: 'Below, above, below: that’s a sweep. In the old order, nobody would see it.'
  format: steps
  prompt: A teammate sorts the films by action first, and then prints the misses.
  reference_answer: Read the misses from left to right. Out of order, a sweep looks like noise.
  difficulty: 2
  case_of: find-the-odd-one
- key: far-off-recall-1
  concept: residuals
  kind: end_check
  stage: recall
  dimension: application
  answer: 5
  tolerance: 0
  format: numeric
  prompt: A model missed twice, by 1 and by −7. A program averages the misses and says −3. What’s the typical miss?
  reference_answer: 'Square first: 1 and 49. The average is 25, and the root of that is 5.'
  difficulty: 2
- key: far-off-apply-1
  concept: residuals
  kind: end_check
  stage: apply
  dimension: application
  answer: 13
  tolerance: 0
  format: numeric
  prompt: A line misses by 5, −1, −5 and 1. What is the average of the squares?
  reference_answer: 25 + 1 + 25 + 1 = 52, and 52 / 4 = 13. The typical miss is about 3.6.
  difficulty: 2
- key: far-off-distinguish-1
  concept: residuals
  kind: end_check
  stage: distinguish
  dimension: analysis
  groups:
    Give or take the typical miss:
    - A phone for 500 dollars
    - A phone for 250 dollars
    No idea:
    - A phone for 9,000 dollars
  format: sort
  prompt: A line was fitted on phones from 100 to 900 dollars. How far can you trust it?
  reference_answer: The typical miss was only measured between 100 and 900.
  difficulty: 2
- key: far-off-transfer-1
  concept: residuals
  kind: end_check
  stage: transfer
  dimension: application
  options:
  - text: How far off is it on a normal day?
    correct: true
  - text: How many decimals does it have?
    note: More decimals don’t make it better.
  - text: Is June a warm month?
    note: That doesn’t tell you about its misses.
  format: choice
  prompt: A weather app says 21 degrees every day in June. On average it’s exactly right. What would you ask?
  reference_answer: Too warm and too cold cancel out in the average. The typical miss shows both.
  difficulty: 3
- key: far-off-connect-1
  concept: residuals
  kind: end_check
  stage: connect
  dimension: synthesis
  options:
  - text: No, a line is the wrong shape
    correct: true
  - text: Yes, more data is always better
    note: The new dots would follow the same curve.
  - text: Yes, the misses will cancel out
    note: They cancel out already. That isn’t the goal.
  format: choice
  prompt: A team fits a line, and the misses go −4, −1, 3, 4, 2, −1, −5 from left to right. They want to collect
    more ratings of the same kind. Will that fix it?
  reference_answer: 'One sweep from below to above and back again: the dots bend, and a line can’t.'
  difficulty: 3
---
## Warm up {#warm-up}
<!-- locator: Idea 1 -->
<!-- concept: least-squares-fit -->
<!-- short -->

<!-- task: back-to-one-miss -->

<!-- task: back-to-squared-leftovers -->

## How far off? {#how-far}
<!-- locator: Idea 2 -->
<!-- concept: residuals -->
<!-- short -->

For Maya’s four films, the best line is 0.5 × action + 1. A new film has action 5, so the line says **3.5 stars**.

On the four films she rated, the line was off by 1 star each time.

<!-- figure: 1 -->

### Misses have a name
What a fit leaves over for each dot is called its **residual**. We’ll go on saying miss. A line is only half the answer: the misses are the other half.

<!-- figure: 2 -->

### The typical miss
Square the misses, take their average, then the square root. For 1, −1, −1 and 1, that’s 1 star.

Without the squares, they’d cancel out, and the average would say 0.

<!-- task: give-or-take -->

## And where? {#where}
<!-- locator: Idea 3 -->
<!-- concept: residuals -->
<!-- short -->

### One number hides a lot
Three fits, all with a typical miss of 1 star. Go through them, and look at **where** the dots are.

<!-- figure: 3 -->

<!-- figure: 4 -->

<!-- task: read-the-misses -->

<!-- task: miss-claims -->

## Put it together {#together}
<!-- locator: Idea 4 -->
<!-- concept: residuals -->
<!-- short -->

<!-- task: typical-miss -->

<!-- task: find-the-odd-one -->

### Tell a friend
Say the prediction with its typical miss, and read the misses from left to right before you trust the line.

Next puzzle: Leo changes one rating by one star. A prediction jumps from 4 stars to 8. **How can that happen?**

## How far off, and where? {#full-how-far}
<!-- locator: Full text -->

What a fit leaves over for each dot is called its **residual**, or simply the miss.

The best line is the best **line**. It may still be a bad prediction. Two habits keep you honest.

**Say how far off.** Square the misses, take the average, take the square root. That’s the typical miss, in stars. “3.5, give or take 1” is a useful sentence. “3.5” alone sounds like a promise.

**Look at where.** One number hides a lot, so read the misses from left to right:

- Small and changing sides at random: the line has done its job.
- Below, above, below, in one sweep: the dots follow a curve, and a line is the wrong shape. To let it bend, give the fit one more column: action × action. With only a few dots, a sweep can be chance. Maya’s four misses, 1, −1, −1, 1, make one.
- One huge miss among small ones: look at that rating. It may be a typo. It may also be the most interesting film in the list.

And stay where the dots are. A line drawn through films with action 0 to 6 will happily tell you about action 40: 21 stars. The typical miss was never measured out there, so it means nothing there.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Errors and residuals](https://en.wikipedia.org/wiki/Errors_and_residuals) on Wikipedia, with the names that statisticians use: our typical miss is close to their root mean square error.
