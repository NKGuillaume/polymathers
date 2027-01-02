---
slug: held-out-testing
title: 'Held-out testing: hide answers'
objectives:
- Hide ratings to find out how good a model is
- Choose how many directions, or how much pull, on hidden ratings
- Spot a test that isn’t one
concepts:
- held-out-testing
exercises:
- key: back-to-the-typical-miss
  concept: residuals
  kind: check
  dimension: application
  solved:
  - Square, average, take the root.
  parts:
  - kind: number
    ask: In stars?
    right: 2
    reply: The squares average 4, and the root of that is 2.
    slips:
    - t: 4
      note: That’s the average square. Take the root.
    - t: 0
      note: Plain misses cancel out. Square them first.
  format: steps
  prompt: A model missed by 2, −2, 2, −2 stars. What is its typical miss?
  reference_answer: The squares average 4, so it’s typically off by 2.
  difficulty: 2
- key: back-to-the-typical-miss-2
  concept: residuals
  kind: check
  dimension: application
  solved:
  - Square, average, take the root.
  parts:
  - kind: number
    ask: In stars?
    right: 3
    reply: The squares average 9, and the root of that is 3.
    slips:
    - t: 9
      note: That’s the average square. Take the root.
    - t: 0
      note: Plain misses cancel out. Square them first.
  format: steps
  prompt: A model missed by 3, −3 stars. What is its typical miss?
  reference_answer: The squares average 9, so it’s typically off by 3.
  difficulty: 2
  case_of: back-to-the-typical-miss
- key: back-to-the-typical-miss-3
  concept: residuals
  kind: check
  dimension: application
  solved:
  - Square, average, take the root.
  parts:
  - kind: number
    ask: In stars?
    right: 3
    reply: The squares average 9, and the root of that is 3.
    slips:
    - t: 9
      note: That’s the average square. Take the root.
  format: steps
  prompt: A model missed by 1, 5, −1, −3 stars. What is its typical miss?
  reference_answer: The squares average 9, so it’s typically off by 3.
  difficulty: 2
  case_of: back-to-the-typical-miss
- key: beat-the-average
  concept: held-out-testing
  kind: check
  dimension: application
  solved:
  - Miss = hidden stars minus what was predicted.
  - Square, average, take the root.
  - Do the same for “always 3 stars”.
  parts:
  - kind: number
    ask: What is the model’s typical miss?
    right: 1
    reply: The misses are 1, −1, 1, −1. The squares average 1, and the root is 1.
    slips:
    - t: 0
      note: Plain misses cancel out. Square them first.
  - kind: number
    ask: And the typical miss of someone who always says 3?
    right: 2
    reply: 'The misses are 2, −2, 2, −2: typically 2.'
  - kind: choice
    ask: On these four, which one did better?
    right:
    - The model, by half the typical miss
    wrong:
    - t: “Always 3”, because the model never hit a rating
      note: Nobody hits them all. The question is by how much it misses.
    - t: Neither, because four ratings are too few to compare
      note: They’re too few for a promise about all films. On these four, 1 is still less than 2.
    reply: It’s off by half as much. Before you promise that to anyone, hide more than four.
  format: steps
  prompt: 'Four ratings were hidden: 5, 1, 5, 1. Without seeing them, the model predicted 4, 2, 4, 2.'
  reference_answer: The model is typically off by 1, and “always 3” by 2. It’s off by half as much.
  difficulty: 2
- key: beat-the-average-2
  concept: held-out-testing
  kind: check
  dimension: application
  solved:
  - Miss = hidden stars minus what was predicted.
  - Square, average, take the root.
  - Do the same for “always 3 stars”.
  parts:
  - kind: number
    ask: What is the model’s typical miss?
    right: 2
    reply: The misses are 2, −2, 2, −2. The squares average 4, and the root is 2.
    slips:
    - t: 0
      note: Plain misses cancel out. Square them first.
  - kind: number
    ask: And the typical miss of someone who always says 3?
    right: 1
    reply: 'The misses are 1, −1, 1, −1: typically 1.'
  - kind: choice
    ask: Is the model any good?
    right:
    - No, it’s worse than “always 3”
    wrong:
    - t: Yes, it gives different people different films
      note: Different isn’t better. Here it’s the wrong way around.
    - t: Yes, its misses add up to 0
      note: So do those of “always 3”. Plain misses cancel out.
    reply: It’s off by twice as much. It seems to have the camps the wrong way around.
  format: steps
  prompt: 'Four ratings were hidden: 4, 2, 4, 2. Without seeing them, the model predicted 2, 4, 2, 4.'
  reference_answer: The model is typically off by 2, and “always 3” by 1. It’s off by twice as much. It seems to
    have the camps the wrong way around.
  difficulty: 2
  case_of: beat-the-average
- key: beat-the-average-3
  concept: held-out-testing
  kind: check
  dimension: application
  solved:
  - Miss = hidden stars minus what was predicted.
  - Square, average, take the root.
  - Do the same for “always 3 stars”.
  parts:
  - kind: number
    ask: What is the model’s typical miss?
    right: 2
    reply: The misses are 2, −2, −2, 2. The squares average 4, and the root is 2.
    slips:
    - t: 0
      note: Plain misses cancel out. Square them first.
  - kind: number
    ask: And the typical miss of someone who always says 3?
    right: 2
    reply: 'The misses are 2, −2, −2, 2: typically 2.'
  - kind: choice
    ask: Is the model any good?
    right:
    - No, it’s just as good as “always 3”
    wrong:
    - t: Yes, it’s steady
      note: Steady isn’t the same as useful.
    - t: No, it’s worse
      note: It’s exactly the same.
    reply: It says “always 3” itself.
  format: steps
  prompt: 'Four ratings were hidden: 5, 1, 1, 5. Without seeing them, the model predicted 3, 3, 3, 3.'
  reference_answer: The model is typically off by 2, and “always 3” by 2. It says “always 3” itself.
  difficulty: 2
  case_of: beat-the-average
- key: which-one-to-use
  concept: held-out-testing
  kind: check
  dimension: application
  solved:
  - Which of the two numbers was measured on ratings that the model never saw?
  - Compare only those.
  parts:
  - kind: choice
    ask: Which one do you use?
    right:
    - 2 directions
    wrong:
    - t: 1 direction
      note: It misses the hidden ones by 1.2.
    - t: 8 directions
      note: 0.1 is on ratings it was fitted to. On the hidden ones it’s the worst.
    reply: 'It misses least on ratings that it never saw: 0.8.'
  - kind: choice
    ask: What happened with 8 directions?
    right:
    - It learned the moods along with the taste
    wrong:
    - t: The computer made a mistake
      note: 'The fit is fine. That’s the trouble: it fits everything.'
    - t: It saw the hidden ratings
      note: Then it would do well on them.
    reply: With so many numbers for each person, it can copy every accident in the known ratings.
  format: steps
  prompt: |-
    Typical misses of three models, in stars:

    - 1 direction: known 1.1, hidden 1.2
    - 2 directions: known 0.7, hidden 0.8
    - 8 directions: known 0.1, hidden 1.9
  reference_answer: 'It misses least on ratings that it never saw: 0.8. With so many numbers for each person, it
    can copy every accident in the known ratings.'
  difficulty: 2
- key: which-one-to-use-2
  concept: held-out-testing
  kind: check
  dimension: application
  solved:
  - Which of the two numbers was measured on ratings that the model never saw?
  - Compare only those.
  parts:
  - kind: choice
    ask: Which one do you use?
    right:
    - Pull 5
    wrong:
    - t: No pull
      note: 0.3 is on ratings it was fitted to. On the hidden ones it’s the worst.
    - t: Pull 500
      note: It misses the hidden ones by 1.3.
    reply: 'It misses least on ratings that it never saw: 0.9.'
  - kind: choice
    ask: What does a pull of 500 say to nearly everyone?
    right:
    - “About average”
    wrong:
    - t: “5 stars”
      note: The pull drags toward the average, not toward the top.
    - t: Whatever they rated before
      note: That’s what no pull comes close to.
    reply: Every hidden number is dragged close to 0.
  format: steps
  prompt: |-
    Typical misses of three models, in stars:

    - No pull: known 0.3, hidden 1.6
    - Pull 5: known 0.6, hidden 0.9
    - Pull 500: known 1.3, hidden 1.3
  reference_answer: 'It misses least on ratings that it never saw: 0.9. Every hidden number is dragged close to
    0.'
  difficulty: 2
  case_of: which-one-to-use
- key: which-one-to-use-3
  concept: held-out-testing
  kind: check
  dimension: application
  solved:
  - How close could even a perfect model get?
  - Which of these numbers can’t be true?
  parts:
  - kind: choice
    ask: Which one do you use?
    right:
    - Old model
    wrong:
    - t: New model
      note: People rate the same film differently from one day to the next. Nobody predicts that to 0.2 stars.
    - t: Average
      note: The old model beats it on hidden ratings.
    reply: The new one is too good to be true, so nothing is known about it yet.
  - kind: choice
    ask: What would you check about the new one first?
    right:
    - Whether the hidden ratings were really hidden
    wrong:
    - t: Whether it’s fast enough
      note: First find out whether it works at all.
    - t: Whether the known ratings are right
      note: They’re the same for all three.
    reply: If they slipped into the fit, the test tests nothing.
  format: steps
  prompt: |-
    Ask people twice about the same film, and their two answers differ by about 0.6 stars.

    Typical misses of three models, in stars:

    - Old model: known 0.8, hidden 0.9
    - New model: known 0.2, hidden 0.2
    - Average: known 1.2, hidden 1.2
  reference_answer: The new one is too good to be true, so nothing is known about it yet. If they slipped into the
    fit, the test tests nothing.
  difficulty: 2
  case_of: which-one-to-use
- key: say-how-sure
  concept: held-out-testing
  kind: check
  dimension: application
  solved:
  - Prediction minus the typical miss, and plus the typical miss.
  - Which typical miss belongs to this person?
  parts:
  - kind: number
    ask: What’s the lower end of “give or take”?
    right: 2.5
    reply: 4 − 1.5 = 2.5.
    slips:
    - t: 3.5
      note: That’s the miss for people with many ratings. Ana has 3.
  - kind: choice
    ask: What should the app show?
    right:
    - “You may like it. We’re still getting to know you.”
    wrong:
    - t: “4.0 stars, made for you!”
      note: That promises something that nobody knows yet.
    - t: Nothing, until she has rated 100
      note: A careful guess is still better than none.
    reply: Anything from 2.5 to 5 is possible, and three films is why.
  format: steps
  prompt: The model says 4 stars for Ana, who has rated 3 films. On hidden ratings, it’s typically off by 1.5 for
    people with fewer than ten ratings, and by 0.5 for the others.
  reference_answer: 4, give or take 1.5. Anything from 2.5 to 5 is possible, and three films is why.
  difficulty: 2
- key: say-how-sure-2
  concept: held-out-testing
  kind: check
  dimension: application
  solved:
  - Prediction minus the typical miss, and plus the typical miss.
  - Which typical miss belongs to this person?
  parts:
  - kind: number
    ask: What’s the lower end of “give or take”?
    right: 4
    reply: 4.5 − 0.5 = 4.
    slips:
    - t: 3.1
      note: That’s the miss for people with few ratings. Omar has 60.
  - kind: choice
    ask: What should the app show?
    right:
    - “You’ll most likely love it”
    wrong:
    - t: “We’re still getting to know you”
      note: 60 ratings are plenty. For people like Omar it’s off by half a star.
    - t: “4.5 stars, guaranteed”
      note: It has missed before, by half a star on a normal day.
    reply: Even the lower end is 4 stars.
  format: steps
  prompt: The model says 4.5 stars for Omar, who has rated 60 films. On hidden ratings, it’s typically off by 1.4
    for people with fewer than ten ratings, and by 0.5 for the others.
  reference_answer: 4.5, give or take 0.5. Even the lower end is 4 stars.
  difficulty: 2
  case_of: say-how-sure
- key: say-how-sure-3
  concept: held-out-testing
  kind: check
  dimension: application
  solved:
  - Prediction minus the typical miss, and plus the typical miss.
  - Which typical miss belongs to this person?
  parts:
  - kind: number
    ask: What’s the lower end of “give or take”?
    right: 2
    reply: 3.5 − 1.5 = 2.
    slips:
    - t: 2.9
      note: That’s the miss for people with many ratings. Lena has 2.
  - kind: choice
    ask: What should the app show?
    right:
    - “Hard to say. Rate a few more?”
    wrong:
    - t: “You’ll like it a bit”
      note: It could just as well be a 2.
    - t: “3.5 stars”
      note: The number looks sure of itself. It isn’t.
    reply: From 2 to 5 stars, that’s almost everything.
  format: steps
  prompt: The model says 3.5 stars for Lena, who has rated 2 films. On hidden ratings, it’s typically off by 1.5
    for people with fewer than ten ratings, and by 0.6 for the others.
  reference_answer: 3.5, give or take 1.5. From 2 to 5 stars, that’s almost everything.
  difficulty: 2
  case_of: say-how-sure
- key: was-it-really-hidden
  concept: held-out-testing
  kind: check
  dimension: application
  code:
  - stars = np.array([5.0, 2.0, 4.0, 1.0])
  - hide = [1, 3]
  - for_fit = stars
  - for_fit[hide] = np.nan
  - 'print(stars[hide])        # [nan nan]'
  solved:
  - Which ratings did the model see?
  - Which ones is it tested on?
  - Are the two groups really apart?
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 3
    miss: Line 4 blanks out what the model mustn’t see. That’s the plan. Why does `stars` change too?
    reply: Line 3 makes no copy. Both names mean the same array.
  - kind: fix
    ask: Fix it.
    text: for_fit = {{stars.copy()}}
    tiles:
    - t: stars[:]
      note: For a NumPy array, that’s still the same data.
    - t: stars[hide]
      note: That’s only the two hidden ones.
    reply: Now `for_fit` has the gaps, and `stars` keeps [2, 1] for the test.
    typed:
    - for_fit = np.array(stars)
    - for_fit = stars + 0
    - for_fit = np.copy(stars)
    slips:
    - t: for_fit = np.asarray(stars)
      note: That makes no copy if it’s an array already.
  - kind: choice
    ask: What if nobody had noticed?
    right:
    - The test would have come out as nan
    wrong:
    - t: The model would look too good
      note: It would, if it had **seen** the answers. Here they’re lost.
    - t: Nothing, the model is fitted anyway
      note: Then nobody knows how good it is.
    reply: Every miss would be nan, not a number.
  format: steps
  prompt: 'Two ratings are hidden to test the model later: `np.nan` means “no number here”. When the test comes,
    the true answers are gone.'
  reference_answer: '`b = a` gives an array a second name. Use `.copy()` before you blank anything out.'
  difficulty: 2
- key: was-it-really-hidden-2
  concept: held-out-testing
  kind: check
  dimension: application
  code:
  - pulls = [0, 5, 500]
  - known_miss = np.array([0.3, 0.6, 1.3])
  - hidden_miss = np.array([1.6, 0.9, 1.3])
  - best = pulls[np.argmin(known_miss)]
  - 'print(best)               # 0'
  solved:
  - Which ratings did the model see?
  - Which ones is it tested on?
  - Are the two groups really apart?
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 4
    miss: The two lists of misses are measured correctly. Which line makes the choice?
    reply: Line 4 asks the ratings that the model was fitted to.
  - kind: fix
    ask: Fix it.
    text: best = pulls[np.argmin({{hidden_miss}})]
    tiles:
    - t: pulls
      note: That always takes the smallest pull.
    - t: -hidden_miss
      note: That takes the worst one on hidden ratings.
    reply: The hidden ratings choose 5.
    typed:
    - best = pulls[hidden_miss.argmin()]
    - best = pulls[int(np.argmin(hidden_miss))]
    slips:
    - t: best = pulls[np.argmax(hidden_miss)]
      note: That takes the worst one.
  - kind: choice
    ask: Why does no pull always win on the known ratings?
    right:
    - It’s fitted to miss exactly those as little as possible
    wrong:
    - t: Its numbers are smaller
      note: Without a pull they’re larger.
    - t: There are more known ratings
      note: The number doesn’t matter. They were used for fitting.
    reply: That’s what least squares does.
  format: steps
  prompt: Three pulls were tried. The program should choose the one that will do best on films people haven’t rated
    yet.
  reference_answer: Fit on the known ratings, choose on the hidden ones.
  difficulty: 2
  case_of: was-it-really-hidden
- key: was-it-really-hidden-3
  concept: held-out-testing
  kind: check
  dimension: application
  code:
  - rng = np.random.default_rng(7)
  - hidden = rng.random(1000) < 0.2
  - seen = ~hidden
  - 'print((hidden & seen).sum())   # 0'
  - 'print(hidden.sum() + seen.sum())   # 1000'
  solved:
  - Which ratings did the model see?
  - Which ones is it tested on?
  - Are the two groups really apart?
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 0
    miss: It’s all in order this time. Check each line against the goal.
    reply: Nothing’s wrong here.
  - kind: choice
    ask: What do the two prints prove?
    right:
    - No rating is in both groups, and none is lost
    wrong:
    - t: The model is good
      note: No model has run yet.
    - t: Exactly 200 ratings are hidden
      note: About 200. The draw decides, and neither print says it.
    reply: 0 in both, and 1,000 altogether.
  format: steps
  prompt: A teammate hides about one rating in five. `~` turns every True into False, and the other way around.
  reference_answer: 'Two quick checks that make the test worth something: the groups don’t overlap, and together
    they’re everything.'
  difficulty: 2
  case_of: was-it-really-hidden
- key: back-to-filling-in
  concept: low-rank-prediction
  kind: check
  dimension: application
  solved:
  - Multiply first, then add the average.
  parts:
  - kind: number
    ask: How many stars?
    right: 1
    reply: 3 + 1 × −2 = 1.
    slips:
    - t: -2
      note: That’s measured from the average. Add the 3.
  format: steps
  prompt: 'The model: stars = 3 + person’s number × film’s number. A person has 1, and a film has −2. What does
    it predict?'
  reference_answer: 3 + 1 × −2 = 1.
  difficulty: 2
- key: back-to-filling-in-2
  concept: low-rank-prediction
  kind: check
  dimension: application
  solved:
  - Multiply first, then add the average.
  parts:
  - kind: number
    ask: How many stars?
    right: 2
    reply: 3 − 0.5 × 2 = 2.
    slips:
    - t: -1
      note: That’s measured from the average. Add the 3.
  format: steps
  prompt: 'The model: stars = 3 + person’s number × film’s number. A person has −0.5, and a film has 2. What does
    it predict?'
  reference_answer: 3 − 0.5 × 2 = 2.
  difficulty: 2
  case_of: back-to-filling-in
- key: back-to-filling-in-3
  concept: low-rank-prediction
  kind: check
  dimension: application
  solved:
  - Multiply first, then add the average.
  parts:
  - kind: number
    ask: How many stars?
    right: 4
    reply: 3 − 1 × −1 = 4.
    slips:
    - t: 1
      note: That’s measured from the average. Add the 3.
  format: steps
  prompt: 'The model: stars = 3 + person’s number × film’s number. A person has −1, and a film has −1. What does
    it predict?'
  reference_answer: 3 − 1 × −1 = 4.
  difficulty: 2
  case_of: back-to-filling-in
- key: testing-claims
  concept: held-out-testing
  kind: check
  dimension: application
  solved:
  - Which ratings did the model see?
  - Which ones is it judged on?
  - One case that breaks it is enough for “not always”.
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Not always
    wrong:
    - t: Yes, always
      note: Look for one case that breaks it.
    reply: It may have learned them by heart.
    inOrder:
    - Yes, always
    - Not always
  - kind: choice
    ask: Which model shows it?
    right:
    - One that stores every rating it has seen
    wrong:
    - t: One that always says the average
      note: It’s far off on known ratings, and on hidden ones too.
    - t: One with two directions
      note: In the run you saw, that one was best on the **hidden** ratings.
    reply: It’s off by 0 on those, and has no idea about any other film.
  format: steps
  prompt: '**Claim:** the model with the smallest miss on the ratings it was fitted to is the best one.'
  reference_answer: Known ratings show how well a model remembers. Hidden ones show how well it predicts.
  difficulty: 2
- key: testing-claims-2
  concept: held-out-testing
  kind: check
  dimension: application
  solved:
  - Which ratings did the model see?
  - Which ones is it judged on?
  - One case that breaks it is enough for “not always”.
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Not always
    wrong:
    - t: Yes, always
      note: Look for one case that breaks it.
    reply: A small gap is normal.
    inOrder:
    - Yes, always
    - Not always
  - kind: choice
    ask: Why does it do a bit better on the known ones?
    right:
    - It was fitted to those, and only to those
    wrong:
    - t: The hidden ones are the hard ones
      note: They’re drawn at random, so they’re like the others.
    - t: The hidden ones count twice
      note: They count the same. The model just hasn’t seen them.
    reply: So they always look a little better than they should.
  format: steps
  prompt: '**Claim:** a good model misses hidden ratings by exactly as much as known ones.'
  reference_answer: A small gap is normal. A large one means that the model has learned the known ratings by heart.
  difficulty: 2
  case_of: testing-claims
- key: testing-claims-3
  concept: held-out-testing
  kind: check
  dimension: application
  solved:
  - Which ratings did the model see?
  - Which ones is it judged on?
  - One case that breaks it is enough for “not always”.
  parts:
  - kind: choice
    ask: Does it always hold?
    right:
    - Yes, always
    wrong:
    - t: Not always
      note: Try to break it. You can’t.
    reply: Test it on what it will have to do.
    inOrder:
    - Yes, always
    - Not always
  - kind: choice
    ask: What could go wrong with a random draw?
    right:
    - The model sees ratings from the same week as the hidden ones
    wrong:
    - t: A random draw is always unfair
      note: Often it’s just right. It depends on what the model is for.
    - t: The newest ratings are the most honest
      note: Honesty isn’t the point. Order in time is.
    reply: Next month, it won’t have that help. So the test is too easy.
  format: steps
  prompt: '**Claim:** the hidden ratings should be the newest ones, if the model is meant for next month.'
  reference_answer: Hide things the way the future will hide them.
  difficulty: 2
  case_of: testing-claims
- key: hiding-recall-1
  concept: held-out-testing
  kind: end_check
  stage: recall
  dimension: application
  groups:
    Honest:
    - Hide 1,000 ratings, then average the rest
    - Hide each person’s newest rating, then fit
    Spoiled:
    - Average all ratings, then hide 1,000
    - Change the model until the hidden ones fit
  replies:
  - piece: Average all ratings, then hide 1,000
    note: The averages already know the hidden ones.
  format: sort
  prompt: You want to know how well a model does on ratings it has never seen. Which tests are honest?
  reference_answer: Anything that is worked out from the hidden ratings carries them into the model, averages too.
  difficulty: 2
- key: hiding-apply-1
  concept: held-out-testing
  kind: end_check
  stage: apply
  dimension: application
  answer: 3
  tolerance: 0
  format: numeric
  prompt: Two hidden ratings were 5 and 1. The model said 2 and 4. What is its typical miss?
  reference_answer: Misses of 3 and −3. The squares average 9, and the root is 3.
  difficulty: 2
- key: hiding-distinguish-1
  concept: held-out-testing
  kind: end_check
  stage: distinguish
  dimension: analysis
  groups:
    Learned by heart:
    - Known 0.1, hidden 2
    Learned the pattern:
    - Known 0.6, hidden 0.7
    Learned nothing:
    - Known 1.5, hidden 1.5, average 1.5
  format: sort
  prompt: What does each pair of typical misses tell you?
  reference_answer: Compare known with hidden, and both with the plain average.
  difficulty: 3
- key: hiding-transfer-1
  concept: held-out-testing
  kind: end_check
  stage: transfer
  dimension: application
  options:
  - text: Keep one exam unseen, and take it at the end
    correct: true
  - text: Repeat the ten until all are right
    note: That shows how well they know the ten.
  - text: Count how many hours they practiced
    note: Hours don’t show what stuck.
  format: choice
  prompt: A student practices with ten old exams and wants to know how the real one will go. What should they do?
  reference_answer: Only an exam they haven’t seen can tell.
  difficulty: 3
- key: hiding-connect-1
  concept: held-out-testing
  kind: end_check
  stage: connect
  dimension: synthesis
  options:
  - text: Probably by more
    correct: true
  - text: Yes, that’s what hiding is for
    note: It would be, for one model. This is the luckiest of 500.
  - text: Probably by less
    note: Luck helped to pick it, and luck doesn’t repeat.
  format: choice
  prompt: Someone tries 500 models and picks the one with the smallest hidden miss, 0.61. Will it be off by 0.61
    on new ratings?
  reference_answer: Pick among 500, and chance picks along. Keep a second hidden group for the final test.
  difficulty: 4
---
## Hide and check {#hide}
<!-- locator: Idea 1 -->
<!-- concept: held-out-testing -->
<!-- short -->

CineMatch says that Ana will give Chase 4 stars. She hasn’t seen it, so nobody can check.

But you do have thousands of ratings that people **have** given.

<!-- figure: 1 -->

### How would you know?
Nobody can check a rating that doesn’t exist. So hide some that do, fit the model to the rest, and see how well it finds them.

This is one real run, with 60 made-up people whose taste has two directions.

<!-- figure: 2 -->

<!-- figure: 3 -->

<!-- task: beat-the-average -->

<!-- task: which-one-to-use -->

<!-- task: say-how-sure -->

### And a second hidden group
Try 500 models on the same hidden ratings, and the winner may simply have been lucky there.

So careful teams hide **two** groups. One chooses the model. The other is opened once, at the very end, and says how good it really is.

<!-- task: testing-claims -->

## Earlier ideas, mixed in {#warm-up}
<!-- locator: Idea 2 -->
<!-- concept: residuals -->
<!-- short -->

<!-- task: back-to-the-typical-miss -->

<!-- task: back-to-filling-in -->

## Put it together {#together}
<!-- locator: Idea 3 -->
<!-- concept: held-out-testing -->
<!-- short -->

<!-- task: was-it-really-hidden -->

### Tell a friend
Hide some answers before you fit. Only those tell you how good a model is.

Next: CineMatch goes live with a model that looked perfect in every test. **Within a day, the letters pour in.**

## Hide and check {#full-hide}
<!-- locator: Full text -->

A model always looks good on the ratings it was fitted to. Give it more numbers for each person and it looks even better, until it repeats every rating by heart. That’s like a student who has learned the answers to last year’s test.

So keep some answers back:

1. Hide a random part of the known ratings, for example one in five. That’s enough to judge, and it leaves enough to learn from.
2. Fit the model to the rest.
3. Predict the hidden ones, and work out the typical miss.

In the run you saw, two directions were best on the hidden ratings: off by 0.66 stars. With four, the known ratings were matched better than ever, and the hidden ones were off by 1.71. The made-up people really had two directions of taste. Everything beyond that was noise.

Four habits:

- **Compare with something simple.** If “always 3 stars” is just as good, you have no model.
- **Choose on the hidden ratings**: how many directions, how much pull.
- **Keep a second hidden group for the end.** Whoever wins among many models was partly lucky on the first one.
- **Be suspicious of a result that’s too good.** Usually the hidden ratings weren’t hidden.

Then say it with the prediction: “4 stars, give or take 1.5, from three ratings”. How sure are you about a rating that nobody gave? Now you can answer with a number.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Cross-validation](https://scikit-learn.org/stable/modules/cross_validation.html) in the guide of scikit-learn, a free Python library. It hides each part of the data once, so that every rating gets its turn.
