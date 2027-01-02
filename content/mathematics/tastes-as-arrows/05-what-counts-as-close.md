---
slug: what-counts-as-close
title: What counts as close?
objectives:
- Measure two lists by angle and by distance
- Choose the measure from the job, before you compute
- Name what a list leaves out
concepts:
- distance-or-angle
- what-a-measure-misses
exercises:
- key: back-to-zero
  concept: dot-product
  kind: check
  dimension: application
  plane:
    x: [-1, 4]
    y: [-4, 3]
    names:
    - action
    - romance
    arrows:
    - at: [1, -3]
      t: Ivo
    - at: [3, 1]
      t: film
  solved:
  - Multiply each pair of places first, and look at both results.
  - Then add them.
  - Zero can mean “nothing there” or “it cancels out”.
  parts:
  - kind: choice
    ask: What does that tell you?
    right:
    - A like and a dislike cancel out
    wrong:
    - t: Nothing in it matters to Ivo
      note: Both places matter. They just add to zero.
    - t: Ivo would hate it
      note: Hating it would be below zero.
    reply: Action gives 3 and romance gives −3.
  format: steps
  prompt: Ivo’s taste is [1, −3]. The film is [3, 1]. The score is 0.
  reference_answer: Action gives 3 and romance gives −3.
  difficulty: 2
- key: back-to-dividing
  concept: cosine-similarity
  kind: check
  dimension: application
  solved:
  - Multiply matching places and add.
  - 'Find each length: square, add, take the root.'
  - Divide the first number by both lengths.
  parts:
  - kind: number
    ask: What is the dot product?
    right: 8
    reply: 0 × 3 + 2 × 4 = 8.
    slips:
    - t: 9
      note: That adds everything up. Multiply matching places first.
  - kind: number
    ask: They are 2 and 5 long. What is the similarity?
    right: 0.8
    reply: 8 / (2 × 5) = 0.8.
    tolerance: 0.005
    slips:
    - t: 4
      note: That divides by one length. Divide by both.
    - t: 1.6
      note: That divides by one length. Divide by both.
  format: steps
  prompt: How similar are [0, 2] and [3, 4]?
  reference_answer: 8 / (2 × 5) = 0.8.
  difficulty: 2
- key: back-to-directions
  concept: vector-span
  kind: check
  dimension: application
  solved:
  - Count the directions the map has.
  - Count the different directions your arrows give.
  - Is anything in the target that no arrow has?
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Not always
    wrong:
    - t: Yes, always
      note: Look for one case that breaks it.
    reply: Count directions, not arrows.
    inOrder:
    - Yes, always
    - Not always
  - kind: choice
    ask: Which four reach only a line?
    right:
    - '[1, 1], [2, 2], [3, 3], [−1, −1]'
    wrong:
    - t: '[1, 0], [0, 1], [1, 1], [2, 1]'
      note: The first two already reach the whole map.
    - t: '[1, 2], [2, 1], [3, 3], [0, 1]'
      note: The first two already reach the whole map.
    reply: Four stretches of one arrow, one line.
  format: steps
  prompt: '**Claim:** four arrows always reach more than two.'
  reference_answer: Four copies of one direction are still one direction.
  difficulty: 2
- key: back-to-zero-2
  concept: dot-product
  kind: check
  dimension: application
  plane:
    x: [-1, 6]
    y: [-1, 3]
    names:
    - action
    - romance
    arrows:
    - at: [0, 2]
      t: Lena
    - at: [5, 0]
      t: film
  solved:
  - Multiply each pair of places first, and look at both results.
  - Then add them.
  - Zero can mean “nothing there” or “it cancels out”.
  parts:
  - kind: choice
    ask: What does that tell you?
    right:
    - The film has nothing Lena cares about
    wrong:
    - t: A like and a dislike cancel out
      note: Both products are 0, so there’s nothing to cancel.
    - t: Lena would hate it
      note: Hating it would be below zero.
    reply: Lena is about romance, the film is all action. Nothing overlaps.
  format: steps
  prompt: Lena’s taste is [0, 2]. The film is [5, 0]. The score is 0.
  reference_answer: Lena is about romance, the film is all action. Nothing overlaps.
  difficulty: 2
  case_of: back-to-zero
- key: back-to-dividing-2
  concept: cosine-similarity
  kind: check
  dimension: application
  solved:
  - Multiply matching places and add.
  - 'Find each length: square, add, take the root.'
  - Divide the first number by both lengths.
  parts:
  - kind: number
    ask: What is the dot product?
    right: 6
    reply: 4 × 0 + 3 × 2 = 6.
    slips:
    - t: 9
      note: That adds everything up. Multiply matching places first.
  - kind: number
    ask: They are 5 and 2 long. What is the similarity?
    right: 0.6
    reply: 6 / (5 × 2) = 0.6.
    tolerance: 0.005
    slips:
    - t: 3
      note: That divides by one length. Divide by both.
    - t: 1.2
      note: That divides by one length. Divide by both.
  format: steps
  prompt: How similar are [4, 3] and [0, 2]?
  reference_answer: 6 / (5 × 2) = 0.6.
  difficulty: 2
  case_of: back-to-dividing
- key: back-to-directions-2
  concept: vector-span
  kind: check
  dimension: application
  solved:
  - Count the directions the map has.
  - Count the different directions your arrows give.
  - Is anything in the target that no arrow has?
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Yes, always
    wrong:
    - t: Not always
      note: Try to break it. You can’t.
    reply: Any amount is allowed, so length doesn’t matter.
    inOrder:
    - Yes, always
    - Not always
  - kind: choice
    ask: What makes it true?
    right:
    - Two lines give two directions
    wrong:
    - t: Two arrows always reach everything
      note: '[1, 1] and [2, 2] only reach a line.'
    - t: Short arrows are easier to add
      note: Length doesn’t matter. The lines do.
    reply: A flat map has just two, and you can stretch each arrow as far as you like.
  format: steps
  prompt: '**Claim:** two arrows on different lines reach the whole flat map, however short they are.'
  reference_answer: What counts is the line each arrow lies on, not its length.
  difficulty: 2
  case_of: back-to-directions
- key: the-heavy-watcher-plan
  concept: distance-or-angle
  kind: check
  dimension: application
  plane:
    x: [-1, 7]
    y: [-1, 7]
    names:
    - action
    - romance
    arrows:
    - at: [5, 5]
      t: Ben
    - at: [1, 1]
      t: Ana
    - at: [6, 3]
      t: Gus
  confidence: true
  solved:
  - What should count as a match?
  - For hours in each genre, compare the tips.
  - If only the mix matters, use the angle.
  parts:
  - kind: choice
    ask: Who?
    right:
    - Gus, [6, 3]
    wrong:
    - t: Ana, [1, 1]
      note: Same mix, a fifth of the hours. Compare the gap in each genre.
    - t: They tie
      note: 'Not by ruler: 2.2 against 5.7.'
    reply: Gus is 2.2 away. Ana is 5.7 away, and hours matter here.
  format: steps
  prompt: Ben watches [5, 5] hours. CineMatch needs a viewer whose hours in each genre are closest to Ben’s. Who fits?
  reference_answer: Gus is 2.2 away. Ana is 5.7 away, and hours matter here.
  difficulty: 2
- key: the-heavy-watcher-plan-2
  concept: distance-or-angle
  kind: check
  dimension: application
  plane:
    x: [-1, 7]
    y: [-1, 7]
    names:
    - action
    - romance
    arrows:
    - at: [5, 5]
      t: Ben
    - at: [1, 1]
      t: Ana
    - at: [6, 3]
      t: Gus
  confidence: true
  solved:
  - What should count as a match?
  - For hours in each genre, compare the tips.
  - If only the mix matters, use the angle.
  parts:
  - kind: choice
    ask: Who?
    right:
    - Ana, [1, 1]
    wrong:
    - t: Gus, [6, 3]
      note: Gus is nearer by hours, but leans toward action.
    - t: 'Neither: their hours differ'
      note: Picking a film together doesn’t need equal hours.
    reply: Half and half, just like Ben.
  format: steps
  prompt: Ben, [5, 5], wants someone to pick films with. Who shares his mix?
  reference_answer: Half and half, just like Ben.
  difficulty: 2
  case_of: the-heavy-watcher-plan
- key: the-heavy-watcher-plan-3
  concept: distance-or-angle
  kind: check
  dimension: application
  plane:
    x: [-1, 9]
    y: [-1, 9]
    names:
    - action
    - romance
    arrows:
    - at: [2, 8]
      t: Finn
    - at: [1, 4]
      t: Dee
    - at: [3, 7]
      t: Eli
  confidence: true
  solved:
  - What should count as a match?
  - For hours in each genre, compare the tips.
  - If only the mix matters, use the angle.
  parts:
  - kind: choice
    ask: Who?
    right:
    - Dee’s, [1, 4]
    wrong:
    - t: Eli’s, [3, 7]
      note: Eli is nearer by ruler, but the mix isn’t the same.
    - t: Either one
      note: Only Dee’s arrow points exactly Finn’s way.
    reply: Four parts romance to one part action, like Finn.
  format: steps
  prompt: CineMatch suggests playlists by mix. Finn watches [2, 8]. Whose playlist suits him?
  reference_answer: Four parts romance to one part action, like Finn.
  difficulty: 2
  case_of: the-heavy-watcher-plan
- key: the-heavy-watcher-plan-4
  concept: distance-or-angle
  kind: check
  dimension: application
  plane:
    x: [-1, 9]
    y: [-1, 9]
    names:
    - action
    - romance
    arrows:
    - at: [2, 8]
      t: Finn
    - at: [1, 4]
      t: Dee
    - at: [3, 7]
      t: Eli
  confidence: true
  solved:
  - What should count as a match?
  - For hours in each genre, compare the tips.
  - If only the mix matters, use the angle.
  parts:
  - kind: choice
    ask: Who?
    right:
    - Eli’s, [3, 7]
    wrong:
    - t: Dee’s, [1, 4]
      note: Same mix, half the hours. This job is about hours.
    - t: Either one
      note: Dee watches five hours and Finn watches ten.
    reply: Eli is 1.4 away, and watches the same ten hours.
  format: steps
  prompt: Finn watches [2, 8] hours. Which home needs the closest number of hours of video in each genre?
  reference_answer: Eli is 1.4 away, and watches the same ten hours.
  difficulty: 2
  case_of: the-heavy-watcher-plan
- key: mix-or-amount
  concept: distance-or-angle
  kind: check
  dimension: application
  groups:
    The mix:
    - Suggest a genre
    - Pick a film for two
    The amount:
    - Choose a plan size
    - Estimate a bill charged per hour
  replies:
  - piece: Pick a film for two
    note: Doubling the hours doesn’t change what they’d enjoy.
  format: sort
  prompt: Lists are hours, [action, romance]. Does each job need the mix or the amount?
  reference_answer: Double someone’s hours and the genre stays put. The bill doesn’t.
  difficulty: 2
- key: mix-or-amount-2
  concept: distance-or-angle
  kind: check
  dimension: application
  groups:
    The mix:
    - Taste the same
    - Match the color
    The amount:
    - Fit in the jug
    - Buy enough syrup
  replies:
  - piece: Taste the same
    note: Twice as much of the same drink tastes the same.
  format: sort
  prompt: Lists are cups, [syrup, water]. Does each job need the mix or the amount?
  reference_answer: Double the drink and it tastes the same, but it needs a bigger jug.
  difficulty: 2
  case_of: mix-or-amount
- key: mix-or-amount-3
  concept: distance-or-angle
  kind: check
  dimension: application
  groups:
    The mix:
    - Name their favorite sport
    - Draw a pie chart
    The amount:
    - Plan a rest day
    - Book pool time
  replies:
  - piece: Draw a pie chart
    note: A pie shows shares. Double everything and it’s the same pie.
  format: sort
  prompt: Lists are minutes, [running, swimming]. Does each job need the mix or the amount?
  reference_answer: A pie chart looks the same for one hour or ten.
  difficulty: 2
  case_of: mix-or-amount
- key: mix-or-amount-4
  concept: distance-or-angle
  kind: check
  dimension: application
  groups:
    The mix:
    - Sort sports from politics
    - Find stories on one topic
    The amount:
    - Guess the reading time
    - Fill one page
  replies:
  - piece: Find stories on one topic
    note: A long story and a short one can share a topic.
  format: sort
  prompt: Lists are word counts, [“goal”, “election”], for news stories. Mix or amount?
  reference_answer: A long sports story and a short one point the same way.
  difficulty: 2
  case_of: mix-or-amount
- key: a-perfect-match
  concept: what-a-measure-misses
  kind: check
  dimension: application
  solved:
  - Say what the list counts.
  - Then say what it leaves out.
  - Could something left out change the answer?
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Not always
    wrong:
    - t: Yes, always
      note: Look for one case that breaks it.
    reply: A list only knows what’s in it.
    inOrder:
    - Yes, always
    - Not always
  - kind: choice
    ask: Which fact breaks it?
    right:
    - One is only free on Mondays
    wrong:
    - t: Both watch six hours
      note: 'That’s already in the list: 5 + 1.'
    - t: Both lean toward action
      note: That’s already in the list too.
    reply: Free evenings aren’t in the list, so neither tool could see it.
  format: steps
  prompt: '**Claim:** two people are both [5, 1]. Distance 0, angle 0, so they’re a perfect match.'
  reference_answer: Equal lists are equal in what they count, and silent about everything else.
  difficulty: 2
- key: a-perfect-match-2
  concept: what-a-measure-misses
  kind: check
  dimension: application
  solved:
  - Say what the list counts.
  - Then say what it leaves out.
  - Could something left out change the answer?
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Not always
    wrong:
    - t: Yes, always
      note: Look for one case that breaks it.
    reply: The units are part of the list too.
    inOrder:
    - Yes, always
    - Not always
  - kind: choice
    ask: What breaks it?
    right:
    - Writing Ben’s hours as minutes
    wrong:
    - t: Measuring from Ben to Ana instead
      note: The ruler reads the same from both ends.
    - t: Checking again tomorrow
      note: Same lists, same distance.
    reply: '[5, 5] becomes [300, 300], and suddenly Ben is far from everyone.'
  format: steps
  prompt: '**Claim:** if nobody’s habits change, the distances don’t either.'
  reference_answer: A distance depends on the units. The same life in minutes is a different list.
  difficulty: 2
  case_of: a-perfect-match
- key: a-perfect-match-3
  concept: what-a-measure-misses
  kind: check
  dimension: application
  solved:
  - Say what the list counts.
  - Then say what it leaves out.
  - Could something left out change the answer?
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Yes, always
    wrong:
    - t: Not always
      note: Try to break it. You can’t.
    reply: For any two lists.
    inOrder:
    - Yes, always
    - Not always
  - kind: choice
    ask: What makes it true?
    right:
    - Turning an arrow keeps its length
    wrong:
    - t: They watch the same mix
      note: It’s true for any two people.
    - t: Distance is always positive
      note: True, but two positive numbers can still differ.
    reply: '`ana - ben` and `ben - ana` point opposite ways and are equally long.'
  format: steps
  prompt: '**Claim:** Ana to Ben is the same distance as Ben to Ana.'
  reference_answer: The arrow between two tips is equally long whichever way you walk it.
  difficulty: 2
  case_of: a-perfect-match
- key: a-perfect-match-4
  concept: what-a-measure-misses
  kind: check
  dimension: application
  solved:
  - Say what the list counts.
  - Then say what it leaves out.
  - Could something left out change the answer?
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Not always
    wrong:
    - t: Yes, always
      note: Look for one case that breaks it.
    reply: It depends on the job.
    inOrder:
    - Yes, always
    - Not always
  - kind: choice
    ask: For which job does it break?
    right:
    - Choosing a plan size
    wrong:
    - t: Suggesting a genre
      note: Only the mix matters there.
    - t: Picking one film together
      note: Only the mix matters there.
    reply: Angle 0 can hide five times the hours.
  format: steps
  prompt: '**Claim:** angle 0 means you can treat two people the same.'
  reference_answer: Angle leaves out the amount. For some jobs that’s the part that counts.
  difficulty: 2
  case_of: a-perfect-match
- key: wrong-tool
  concept: distance-or-angle
  kind: check
  dimension: application
  code:
  - '# Job: find a show with the same mix as Noor'
  - 'noor = [2, 2]        # hours of [news, comedy]'
  - show = closest(noor, by="distance")
  - 'print(show)          # Daily Brief [3, 1]'
  solved:
  - Read the job in line 1 again.
  - Does it need the mix, the amount, or something else?
  - Is that what the code measured?
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 3
    miss: The job is fine and Noor’s list is right. Which line chose the tool?
    reply: Line 3 measures with a ruler.
  - kind: fix
    ask: Fix it.
    text: show = closest(noor, by={{"angle"}})
    tiles:
    - t: '"hours"'
      note: Hours are exactly what got in the way.
    - t: '"length"'
      note: That finds a show with as many hours, not the same mix.
    reply: Angle compares the mix, and that’s the job.
  - kind: choice
    ask: Why did Daily Brief win?
    right:
    - The hours outweighed the mix
    wrong:
    - t: The measure ignored the amount
      note: The amount was counted. That’s what went wrong.
    - t: The lists use different units
      note: Both lists use the same unit here.
    - t: The deciding fact wasn’t measured
      note: Everything this job needs is in the lists.
    - t: Both arrows need equal lengths
      note: You can compare arrows of any length.
    reply: Its hours are near Noor’s. Its mix is quite different.
  format: steps
  prompt: Noor likes half news, half comedy. The app picked a show that’s mostly news.
  reference_answer: The job asks for the same mix, so use the angle.
  difficulty: 2
- key: wrong-tool-2
  concept: distance-or-angle
  kind: check
  dimension: application
  code:
  - '# Job: find the rise in total hours'
  - 'march, april = [2, 2], [10, 10]  # hours a week'
  - change = 1 - cosine(march, april)
  - 'print(round(change, 2))  # 0.0, so no warning'
  solved:
  - Read the job in line 1 again.
  - Does it need the mix, the amount, or something else?
  - Is that what the code measured?
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 3
    miss: The lists show the jump clearly. Which line lost it?
    reply: Line 3 only looks at the mix.
  - kind: fix
    ask: Fix it.
    text: change = {{sum}}(april) - sum(march)
    tiles:
    - t: cosine
      note: Cosine needs two lists. Which operation adds the hours in one list?
    - t: angle
      note: An angle cannot tell you how many hours someone watched.
    reply: April totals 20 hours and March totals 4. The rise is 16 hours.
    typed:
    - change = sum(april)-sum(march)
    slips:
    - t: change = distance(march, april)
      note: The gap between tips is about 11.3. Add each month’s hours first.
    - t: change = length(april) - length(march)
      note: The length of [2, 2] is about 2.8. How many hours did March actually have?
    - t: change = 1 + cosine(march, april)
      note: Now it’s 2 for everyone who keeps their mix.
  - kind: choice
    ask: Why did it see no change?
    right:
    - The measure ignored the amount
    wrong:
    - t: The hours outweighed the mix
      note: The hours are what this job cares about, and they were lost.
    - t: The lists use different units
      note: Both lists use the same unit here.
    - t: The deciding fact wasn’t measured
      note: The jump is right there in the two lists.
    - t: Both arrows need equal lengths
      note: You can compare arrows of any length.
    reply: The mix stayed half and half, and angle only looks at the mix.
  format: steps
  prompt: One viewer went from 4 hours a week to 20. No warning came.
  reference_answer: Add the hours for each month, then subtract. The mix stayed the same while the total rose by 16.
  difficulty: 2
  case_of: wrong-tool
- key: never-measured
  concept: what-a-measure-misses
  kind: check
  dimension: application
  code:
  - '# Job: pick something a 7-year-old can watch'
  - 'taste, film = [4, 1], [4, 1]  # [action, romance]'
  - rating = 17
  - ok = distance(taste, film) < 1
  - 'print(ok)            # True'
  solved:
  - Read the job in line 1 again.
  - Does it need the mix, the amount, or something else?
  - Is that what the code measured?
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 4
    miss: The film’s rating is known. Which line decided without it?
    reply: Line 4 only looks at taste.
  - kind: fix
    ask: Fix it.
    text: ok = distance(taste, film) < 1 and {{rating <= 7}}
    tiles:
    - t: rating >= 7
      note: 17 is at least 7, so the film still passes.
    - t: rating > 0
      note: Every rating passes that.
    reply: Taste and age both have to fit.
    typed:
    - ok = rating <= 7 and distance(taste, film) < 1
    - ok = distance(taste, film) < 1 and rating < 8
    - ok = distance(taste, film) < 1 and 7 >= rating
    - ok = rating < 8 and distance(taste, film) < 1
    slips:
    - t: ok = distance(taste, film) < 0.1
      note: The distance is 0. Being stricter about taste won’t help.
    - t: ok = cosine(taste, film) == 1
      note: Another tool, the same blind spot.
  - kind: choice
    ask: Why did a 17+ film pass?
    right:
    - The deciding fact wasn’t measured
    wrong:
    - t: The hours outweighed the mix
      note: The hours aren’t what tipped this one.
    - t: The measure ignored the amount
      note: Distance already counts the amount.
    - t: The lists use different units
      note: Both lists use the same unit here.
    - t: Both arrows need equal lengths
      note: You can compare arrows of any length.
    reply: Taste matched perfectly. Age was never part of the measure.
  format: steps
  prompt: The app picked a film for a 7-year-old. The film is rated 17 and over.
  reference_answer: No measure of taste can see an age. Check it on its own.
  difficulty: 2
- key: never-measured-2
  concept: what-a-measure-misses
  kind: check
  dimension: application
  code:
  - '# Job: match hours by genre'
  - 'dana = [2, 1]        # hours'
  - 'raj  = [180, 60]     # minutes'
  - 'print(round(distance(dana, raj), 1))  # 187.5'
  solved:
  - Read the job in line 1 again.
  - Does it need the mix, the amount, or something else?
  - Is that what the code measured?
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 3
    miss: Distance is the right tool here. Which list would you read twice?
    reply: Line 3 is in minutes.
  - kind: fix
    ask: Fix it.
    text: raj = [180 / {{60}}, 60 / 60]
    tiles:
    - t: '10'
      note: Dividing by 10 makes it smaller, not hours.
    - t: '180'
      note: That makes 1 hour of action. Raj watches 3.
    reply: In hours Raj is [3, 1], one hour from Dana.
    typed:
    - raj = [3, 1]
    - raj = [3.0, 1.0]
    - raj = [180/60, 1]
    - raj = np.array([180, 60]) / 60
    slips:
    - t: raj = [18, 6]
      note: Dividing by 10 makes it smaller, not hours.
    - t: raj = [2, 1]
      note: That copies Dana. Raj watches 3 hours of action.
  - kind: choice
    ask: Why is the gap so big?
    right:
    - The lists use different units
    wrong:
    - t: The hours outweighed the mix
      note: The hours aren’t what tipped this one.
    - t: The measure ignored the amount
      note: Distance already counts the amount.
    - t: The deciding fact wasn’t measured
      note: Everything this job needs is in the lists.
    - t: Both arrows need equal lengths
      note: You can compare arrows of any length.
    reply: Raj’s list is in minutes. In hours it’s [3, 1], one hour from Dana.
  format: steps
  prompt: Dana and Raj watch about the same. The app says they’re 187 apart.
  reference_answer: Put both lists in the same unit before you measure.
  difficulty: 2
  case_of: never-measured
- key: big-pot-small-pot
  concept: distance-or-angle
  kind: check
  dimension: application
  code:
  - '# Job: same taste?  spoons of [chili, cumin]'
  - big_pot, small_pot = [12, 4], [3, 1]
  - same = cosine(big_pot, small_pot) > 0.95
  - 'print(same)          # True'
  solved:
  - Read the job in line 1 again.
  - Does it need the mix, the amount, or something else?
  - Is that what the code measured?
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 0
    miss: It’s all in order this time. Check each line against the goal.
    reply: Nothing’s wrong here.
  - kind: choice
    ask: How do you know it’s fine?
    right:
    - The job says size doesn’t matter
    wrong:
    - t: Cosine is the better tool
      note: Neither is better. It depends on the job.
    - t: The code ran without an error
      note: So did every broken one.
    reply: Angle ignores size, and that’s what this job asked for.
  format: steps
  prompt: Two curries should count as the same recipe, however many people they feed.
  reference_answer: The job ignores size, and so does the measure.
  difficulty: 2
- key: big-pot-small-pot-2
  concept: distance-or-angle
  kind: check
  dimension: application
  code:
  - '# Job: match km by sport, [run, cycle]'
  - lea, tom = [5, 10], [20, 40]
  - same = cosine(lea, tom) > 0.95
  - 'print(same)          # True'
  solved:
  - Read the job in line 1 again.
  - Does it need the mix, the amount, or something else?
  - Is that what the code measured?
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 3
    miss: Read the job again, then the two lists. Which line should have kept them apart?
    reply: Line 3 only compares the mix.
  - kind: fix
    ask: Fix it.
    text: same = {{distance}}(lea, tom) < 5
    tiles:
    - t: cosine
      note: The similarity is 1, and 1 is below 5, so they’d still be a pair.
    - t: angle
      note: The angle is 0, and 0 is below 5, so they’d still be a pair.
    reply: The ruler says 33.5, so Lea and Tom aren’t a pair.
    typed:
    - same = distance(lea, tom) < 1
    - same = distance(lea, tom) < 2
    - same = distance(lea, tom) < 3
    - same = distance(lea, tom) < 4
    - same = distance(lea, tom) < 5
    - same = distance(lea, tom) < 6
    - same = distance(lea, tom) < 8
    - same = distance(lea, tom) < 10
    - same = distance(tom, lea) < 1
    - same = distance(tom, lea) < 2
    - same = distance(tom, lea) < 3
    - same = distance(tom, lea) < 4
    - same = distance(tom, lea) < 5
    - same = distance(tom, lea) < 6
    - same = distance(tom, lea) < 8
    - same = distance(tom, lea) < 10
    slips:
    - t: same = cosine(lea, tom) > 0.99
      note: Stricter about the mix, and still blind to the amount.
    - t: same = lea == tom
      note: Then a single km would break up every pair.
  - kind: choice
    ask: Why did it pair them?
    right:
    - The measure ignored the amount
    wrong:
    - t: The hours outweighed the mix
      note: The hours aren’t what tipped this one.
    - t: The lists use different units
      note: Both lists use the same unit here.
    - t: The deciding fact wasn’t measured
      note: Everything this job needs is in the lists.
    - t: Both arrows need equal lengths
      note: You can compare arrows of any length.
    reply: Tom covers four times as much, and the angle between them is 0.
  format: steps
  prompt: A club matches weekly distances in each sport. It paired Lea with Tom.
  reference_answer: Lea runs 15 km less and cycles 30 km less. Angle misses both gaps.
  difficulty: 2
  case_of: big-pot-small-pot
- key: big-pot-small-pot-3
  concept: distance-or-angle
  kind: check
  dimension: application
  code:
  - '# Job: match minutes by sport'
  - zoe, sam = [60, 30], [55, 35]
  - close = distance(zoe, sam) < 10
  - 'print(close)         # True'
  solved:
  - Read the job in line 1 again.
  - Does it need the mix, the amount, or something else?
  - Is that what the code measured?
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 0
    miss: It’s all in order this time. Check each line against the goal.
    reply: Nothing’s wrong here.
  - kind: choice
    ask: How do you know it’s fine?
    right:
    - The job counts minutes, and so does distance
    wrong:
    - t: Distance is the better tool
      note: Neither is better. It depends on the job.
    - t: Sam and Zoe both do two sports
      note: So does everyone in the lists. That doesn’t show they train as much.
    reply: They’re about 7 minutes apart, and minutes are the point.
  format: steps
  prompt: A gym wants people who train about as much, in both sports.
  reference_answer: The ruler combines the gaps in running and swimming minutes.
  difficulty: 2
  case_of: big-pot-small-pot
- key: close-recall-1
  concept: distance-or-angle
  kind: end_check
  stage: recall
  dimension: application
  groups:
    Angle only:
    - '[1, 3] and [10, 30]'
    Distance only:
    - '[0, 1] and [1, 0]'
    Both:
    - '[5, 6] and [6, 7]'
  replies:
  - piece: '[0, 1] and [1, 0]'
    note: The tips are near, but the arrows are at a right angle.
  format: sort
  prompt: Say that two lists are close by angle if their arrows point nearly the same way, and close by distance if their tips are at most 2 apart. Who calls each pair close?
  reference_answer: Angle only looks at the mix. Distance looks at the amount as well.
  difficulty: 2
- key: close-recall-2
  concept: distance-or-angle
  kind: end_check
  stage: recall
  dimension: recall
  groups:
    Stays the same:
    - its angle to another list
    Changes:
    - its length
    - its distance to another list
  format: sort
  prompt: Ana stays at [1, 1]. Ben doubles [2, 2] to [4, 4]. What happens to Ben’s arrow compared with Ana’s?
  reference_answer: Ben stays on the same ray and doubles his length. The gap from Ana grows from [1, 1] to [3, 3].
  difficulty: 1
- key: close-apply-1
  concept: distance-or-angle
  kind: end_check
  stage: apply
  dimension: application
  answer: 5
  tolerance: 0.001
  format: numeric
  prompt: What is the distance between [1, 2] and [4, 6]?
  reference_answer: The arrow between the tips is [3, 4], and that is 5 long.
  difficulty: 2
- key: close-distinguish-1
  concept: distance-or-angle
  kind: end_check
  stage: distinguish
  dimension: analysis
  groups:
    Angle:
    - Two photos with the same color balance
    - Songs with the same mood, loud or soft
    Distance:
    - Homes with similar day and night electricity use
    - Parcels with similar width and height
  replies:
  - piece: Two photos with the same color balance
    note: A brighter photo can have the same balance.
  format: sort
  prompt: Which tool does each job need?
  reference_answer: Angle preserves proportions. Distance checks how closely the individual measurements agree.
  difficulty: 3
- key: close-transfer-1
  concept: distance-or-angle
  kind: end_check
  stage: transfer
  dimension: application
  options:
  - text: 'Yes: the angle between them is 0'
    correct: true
  - text: 'No: they are 2.2 cups apart'
    note: True, and the wall doesn’t care how much is left over.
  - text: You can’t tell from the lists
    note: The mix decides the color, and the lists show the mix.
  format: choice
  prompt: 'Two paint mixes are [2, 4] and [3, 6] cups of [blue, yellow]. A customer asks: “Will they look the same
    on my wall?”'
  reference_answer: One part blue to two parts yellow, both times. Only the mix makes the color.
  difficulty: 3
- key: misses-recall-1
  concept: what-a-measure-misses
  kind: end_check
  stage: recall
  dimension: application
  groups:
    It follows:
    - They watched as many hours of comedy
    - No measure on these lists can tell them apart
    It doesn’t:
    - They like the same actors
    - They watch at the same time of day
  replies:
  - piece: No measure on these lists can tell them apart
    note: The two lists are the same, so any tool gets the same input.
  format: sort
  prompt: An app stores [hours of action, hours of comedy]. Two viewers come out at distance 0. What follows from that?
  reference_answer: The measure can only speak about what’s in the lists.
  difficulty: 2
- key: misses-apply-1
  concept: what-a-measure-misses
  kind: end_check
  stage: apply
  dimension: application
  text: '[{{3}}, {{1}}]'
  decoys:
  - '18'
  - '6'
  - '2'
  format: blanks
  prompt: Raj’s list is [180, 60] minutes. Write it in hours.
  reference_answer: 'An hour has 60 minutes: 180 / 60 = 3 and 60 / 60 = 1.'
  difficulty: 1
- key: misses-distinguish-1
  concept: what-a-measure-misses
  kind: end_check
  stage: distinguish
  dimension: analysis
  groups:
    It could notice:
    - She watches twice as much now
    - He switched from action to romance
    It couldn’t:
    - She only watches with subtitles
    - He watched while asleep
  replies:
  - piece: He watched while asleep
    note: The hours count. The list doesn’t say who was awake.
  format: sort
  prompt: Lists are [action, romance] hours. What could the app notice, and what couldn’t it?
  reference_answer: Only changes in the two hour counts reach the measure.
  difficulty: 2
- key: misses-transfer-1
  concept: what-a-measure-misses
  kind: end_check
  stage: transfer
  dimension: application
  options:
  - text: The noise at night
    correct: true
  - text: The number of rooms
    note: That’s in the list, and it matched.
  - text: The size
    note: That’s in the list, and it matched.
  format: choice
  prompt: A tool matches flats by [rooms, size]. It calls two flats identical. What would you check yourself before
    you sign?
  reference_answer: The match already covers rooms and size. Look at what the list leaves out.
  difficulty: 2
- key: misses-connect-1
  concept: what-a-measure-misses
  kind: end_check
  stage: connect
  dimension: synthesis
  items:
  - Read the job
  - 'Decide: mix or amount?'
  - Put both lists in the same units
  - Measure
  - Ask what the lists left out
  format: order
  prompt: Put the steps for judging a match in order. Choose the tool before you touch the numbers.
  reference_answer: The job picks the tool, the units make it fair, and the last question guards the result.
  difficulty: 3
---
## Warm up {#warm-up}
<!-- locator: Idea 1 -->
<!-- concept: dot-product -->
<!-- short -->

<!-- task: back-to-zero -->

<!-- task: back-to-dividing -->

<!-- task: back-to-directions -->

## What counts as close? {#close}
<!-- locator: Idea 2 -->
<!-- concept: distance-or-angle -->
<!-- short -->

Now each list is **hours a week**: [action, romance]. Ana watches [1, 1]. Ben watches [5, 5].

<!-- figure: 1 -->

### Slide Ben, turn Ben
Two tools: the angle between the arrows, and a ruler from tip to tip.

<!-- figure: 2 -->

### Two honest answers
Ana and Ben: 0° and 5.7 apart. Ana and Cam: 27° and 2.0 apart.

<!-- figure: 3 -->

### The awkward movie night
CineMatch picks a movie partner for Ana, [1, 1].

<!-- figure: 4 -->

<!-- task: the-heavy-watcher-plan -->

<!-- task: mix-or-amount -->

### Would they pay the same?
A cinema charges by the hour. Jo watches [5, 0] and Kit watches [0, 5]. Picture the gap between their tips. Who pays more?

They tie at five hours each. For a bill, add the entries. For a match by genre hours, measure the gap between tips.

## What a measure misses {#misses}
<!-- locator: Idea 3 -->
<!-- concept: what-a-measure-misses -->
<!-- short -->

`ana - ben` is the arrow from one tip to the other, and its length is the distance. Both tools only see what’s in the lists, in the units they use.

<!-- figure: 1 -->

<!-- task: a-perfect-match -->

<!-- task: never-measured -->

## Put it together {#together}
<!-- locator: Idea 4 -->
<!-- concept: distance-or-angle -->
<!-- short -->

<!-- task: big-pot-small-pot -->

<!-- task: wrong-tool -->

### A complaint lands
Angle compares the mix. Distance also counts the amount. Ask what the job needs, then what neither can see.

Now a message arrives: Maya says CineMatch got her best friend all wrong.

## Two ways to be close {#full-close}
<!-- locator: Full text -->

Ana watches [1, 1] hours a week, Ben [5, 5], Cam [1, 3]. Who is closest to Ana? It depends on what you ask.

- **Angle** compares the mix. Ana and Ben are both half and half, so the angle is 0°.
- **Distance** compares the mix and the amount. It’s the length of the arrow from one tip to the other: `length(ana - ben)`. Ben is 5.7 away and Cam only 2.0.

Both numbers are right. They answer different questions. So read the job first:

- Pick a film for two, suggest a genre, find stories on one topic: the **mix** matters. Use the angle.
- Match hours in each genre. Use **distance** to include both gaps.
- Compare bills at a fixed hourly rate. Use the **total**. [5, 0] and [0, 5] cost the same even though their tips are far apart.

Try doubling both entries. If that matters, angle alone misses something. Now swap the entries. If only the total matters, the swap makes no difference.

## What nobody wrote down {#full-misses}
<!-- locator: Full text -->

Two people are both [5, 1]. Distance 0, angle 0: a perfect match on paper. One of them only watches in French.

A list knows what it counts and nothing else. Changing the tool doesn’t help. Distance and angle look at the same list, so they share the same blind spots. Three questions find most of them:

1. **What does the list count?** Hours, or minutes? [180, 60] minutes and [3, 1] hours are the same habits, and a ruler puts them 187 apart.
2. **What does it leave out?** Age, language, price, how sure we are.
3. **Could something left out decide this job?** If you’re picking a film for a child, the age rating does. Then check it on its own, before or after the match.

That’s why “the score is perfect” is never the end of the question. It’s perfect about what was measured.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Dot products and orthogonality](https://textbooks.math.gatech.edu/ila/dot-product.html) in Interactive Linear Algebra by Dan Margalit and Joseph Rabinoff, an open textbook. It covers length and distance too.
