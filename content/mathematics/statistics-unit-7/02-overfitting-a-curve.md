---
slug: overfitting-a-curve
title: Overfitting
objectives:
- Spot a model that learned by heart
- Choose a model by how it does on new data
concepts:
- overfitting
exercises:
- key: old-and-new-miss
  concept: overfitting
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - 'Look at two things: is it good on old data? Is it about as good on new data?'
  - 'Good on old, bad on new: learned by heart. Bad on both: too simple.'
  - 'Smaller case: somebody knows all 20 old exam answers, and fails the new exam. Learned by heart.'
  parts:
  - kind: number
    ask: How much worse is it on new data than on old, in sign-ups?
    right: 13
    reply: 14 − 1 = 13.
    slips:
    - t: 14
      note: That’s the new miss alone. Subtract the old one.
  - kind: choice
    ask: What’s your diagnosis?
    right:
    - It learned the old days by heart
    wrong:
    - t: It’s too simple
      note: Then it would be off on the old days as well.
    - t: It’s a good model with a bit of bad luck
      note: 14 times as far off isn’t a little bad luck.
    reply: Perfect on old, poor on new.
  - kind: choice
    ask: And what do you do?
    right:
    - Take fewer knobs, or more days
    wrong:
    - t: Train it longer on the same days
      note: Then it learns them even better by heart.
    - t: Show only the old result
      note: Then you’ll be surprised tomorrow.
    reply: Both make it harder to learn by heart.
  prompt: A model predicts daily sign-ups. On the days it learned from, it’s off by 1. On new days, by 14.
  reference_answer: 'New minus old: 14 − 1 = 13.'
  difficulty: 3
- key: old-and-new-miss-2
  concept: overfitting
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - 'Look at two things: is it good on old data? Is it about as good on new data?'
  - 'Good on old, bad on new: learned by heart. Bad on both: too simple.'
  - 'Smaller case: somebody knows all 20 old exam answers, and fails the new exam. Learned by heart.'
  parts:
  - kind: number
    ask: How much worse is it on new data than on old, in minutes?
    right: 1
    reply: 12 − 11 = 1.
    slips:
    - t: 12
      note: That’s the new miss alone. Subtract the old one.
  - kind: choice
    ask: What’s your diagnosis?
    right:
    - It’s too simple
    wrong:
    - t: It learned by heart
      note: Then it would be nearly perfect on old ones.
    - t: It’s as good as a model can get
      note: Off by 11 even on what it has seen? It’s missing something.
    reply: Poor on both, in the same way.
  - kind: choice
    ask: And what do you do?
    right:
    - Give it more to work with
    wrong:
    - t: Take away half of its clues
      note: It already knows too little.
    - t: Test it on old deliveries again
      note: 'You know that already: off by 11.'
    reply: Traffic or time of day, for example.
  prompt: A model guesses how long a delivery takes. On old deliveries, it’s off by 11 minutes, on new ones by 12.
  reference_answer: 'New minus old: 12 − 11 = 1.'
  difficulty: 3
  case_of: old-and-new-miss
- key: old-and-new-miss-3
  concept: overfitting
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - 'Look at two things: is it good on old data? Is it about as good on new data?'
  - 'Good on old, bad on new: learned by heart. Bad on both: too simple.'
  - 'Smaller case: somebody knows all 20 old exam answers, and fails the new exam. Learned by heart.'
  parts:
  - kind: number
    ask: How much worse is it on new data than on old, in $?
    right: 3000
    reply: 23000 − 20000 = 3000.
    slips:
    - t: 23000
      note: That’s the new miss alone. Subtract the old one.
  - kind: choice
    ask: What’s your diagnosis?
    right:
    - It learned what’s there to learn
    wrong:
    - t: It learned by heart
      note: Then the gap would be much larger.
    - t: It’s too simple
      note: It’s about as good as the best expert.
    reply: A small gap, and about as good as the expert.
  - kind: choice
    ask: And what do you do?
    right:
    - Use it, and keep checking
    wrong:
    - t: Add knobs until the old miss is 0
      note: Then it learns by heart.
    - t: Throw it away
      note: For being as good as the best expert?
    reply: A small gap is normal.
  prompt: A model guesses the price of an apartment. On old ones, it’s off by \$20,000, on new ones by \$23,000.
    The best expert is off by \$22,000.
  reference_answer: 'New minus old: 23000 − 20000 = 3000.'
  difficulty: 3
  case_of: old-and-new-miss
- key: how-many-bends
  concept: overfitting
  kind: check
  dimension: application
  format: steps
  code:
  - model         old     new
  - flat         16.6    17.0
  - straight      5.0     4.7
  - 3 bends       3.9     5.6
  - 5 bends       0.0     9.6
  solved:
  - Which column shows what you’ll get tomorrow?
  - Ignore the old column, and look for the smallest number in the new one.
  - 'Smaller case: A: old 0, new 9. B: old 3, new 4. Take B.'
  parts:
  - kind: line
    ask: Tap the model you’d take.
    right: 3
    miss: Is that the smallest miss on **new** data?
    reply: 4.7 sign-ups on new data. Nobody else gets lower.
    isLog: true
  - kind: choice
    ask: Why not the one with the smallest miss on old data?
    right:
    - It hit old luck, which won’t return
    wrong:
    - t: It takes far too long to calculate each time
      note: That isn’t the trouble. Look at its new miss.
    - t: Curves are forbidden in statistics
      note: They’re allowed, if they work on new data.
    reply: Each point has some luck in it. 5 bends learn that, too.
  prompt: Four curves for the same neighborhoods. You see by how many sign-ups each is off.
  reference_answer: The smallest miss on new data is 4.7.
  difficulty: 2
- key: how-many-bends-2
  concept: overfitting
  kind: check
  dimension: application
  format: steps
  code:
  - model         old     new
  - 1 clue       15.0    15.5
  - 3 clues       9.0     9.8
  - 10 clues      6.0     8.1
  - 80 clues      0.5    19.0
  solved:
  - Which column shows what you’ll get tomorrow?
  - Ignore the old column, and look for the smallest number in the new one.
  - 'Smaller case: A: old 0, new 9. B: old 3, new 4. Take B.'
  parts:
  - kind: line
    ask: Tap the model you’d take.
    right: 4
    miss: Is that the smallest miss on **new** data?
    reply: 8.1 minutes on new data. Nobody else gets lower.
    isLog: true
  - kind: choice
    ask: Why not the one with the smallest miss on old data?
    right:
    - 80 clues learn each patient by heart
    wrong:
    - t: 80 clues are too few
      note: With more, it gets even worse.
    - t: Old patients were more punctual than new ones
      note: Then all models would be worse on new ones.
    reply: With enough clues, every patient is a special case.
  prompt: Four models for waiting times at a doctor’s. You see by how many minutes each is off.
  reference_answer: The smallest miss on new data is 8.1.
  difficulty: 2
  case_of: how-many-bends
- key: how-many-bends-3
  concept: overfitting
  kind: check
  dimension: application
  format: steps
  code:
  - model         old     new
  - average      40.0    41.0
  - weekday      18.0    19.0
  - + weather    12.0    13.5
  - + 50 more     1.0    30.0
  solved:
  - Which column shows what you’ll get tomorrow?
  - Ignore the old column, and look for the smallest number in the new one.
  - 'Smaller case: A: old 0, new 9. B: old 3, new 4. Take B.'
  parts:
  - kind: line
    ask: Tap the model you’d take.
    right: 4
    miss: Is that the smallest miss on **new** data?
    reply: 13.5 buns on new data. Nobody else gets lower.
    isLog: true
  - kind: choice
    ask: Why not the one with the smallest miss on old data?
    right:
    - It explains days that were just luck
    wrong:
    - t: Buns can’t be predicted by anybody
      note: 13.5 off is much better than 41.
    - t: It uses the weather
      note: So does the best one. The 50 more are the trouble.
    reply: With 50 more clues, one fits by luck for every odd day.
  prompt: Four models for how many buns a bakery sells. You see by how many buns each is off.
  reference_answer: The smallest miss on new data is 13.5.
  difficulty: 2
  case_of: how-many-bends
- key: learned-by-heart
  concept: overfitting
  kind: check
  dimension: application
  format: steps
  code:
  - 1  has more than five plants
  - 2  was sent by a friend
  - 3  came Tuesday at 2:07 pm
  - 4  read two articles or more
  solved:
  - Which rule would still make sense for somebody new?
  - Look for a rule that fits one single case and has no reason.
  - 'Smaller case: “Whoever has a red bag and sits in row 7 gets an A.” That was one person.'
  parts:
  - kind: line
    ask: Which rule was only learned by heart?
    right: 3
    miss: That one makes sense for somebody new as well. Which one doesn’t?
    reply: That was one single person.
    isLog: true
  - kind: choice
    ask: How did you notice?
    right:
    - It fits one case, without a reason
    wrong:
    - t: It’s the shortest rule of all four
      note: Short rules are often good ones.
    - t: Times can’t be numbers
      note: They can. “In the evening” might be a fine rule.
    reply: Next Tuesday at 2:07, somebody else comes.
  prompt: An AI found rules for who signs up with Sprout.
  reference_answer: “Tuesday at 2:07 pm” describes one person, not a pattern.
  difficulty: 2
- key: learned-by-heart-2
  concept: overfitting
  kind: check
  dimension: application
  format: steps
  code:
  - 1  ridden over 2,000 miles
  - 2  bike number ends in 83
  - 3  left out in the rain
  - 4  brakes squeak
  solved:
  - Which rule would still make sense for somebody new?
  - Look for a rule that fits one single case and has no reason.
  - 'Smaller case: “Whoever has a red bag and sits in row 7 gets an A.” That was one person.'
  parts:
  - kind: line
    ask: Which rule was only learned by heart?
    right: 2
    miss: 'That one has a reason: use, rust or noise. Which one has none?'
    reply: What should a number do to a chain?
    isLog: true
  - kind: choice
    ask: How did you notice?
    right:
    - It fits by luck, without a reason
    wrong:
    - t: It’s about a number, not a fact
      note: So is 2,000 miles. That one has a reason.
    - t: It’s the second rule
      note: The place in the list says nothing.
    reply: Among thousands of endings, one fits by luck.
  prompt: An AI found rules for which bikes need repairs.
  reference_answer: Numbers are given out in order. They don’t wear anything out.
  difficulty: 2
  case_of: learned-by-heart
- key: learned-by-heart-3
  concept: overfitting
  kind: check
  dimension: application
  format: steps
  code:
  - 1  asks for your password
  - 2  says you’ve won money
  - 3  link to an unknown site
  - 4  has exactly 1,284 letters
  solved:
  - Which rule would still make sense for somebody new?
  - Look for a rule that fits one single case and has no reason.
  - 'Smaller case: “Whoever has a red bag and sits in row 7 gets an A.” That was one person.'
  parts:
  - kind: line
    ask: Which rule was only learned by heart?
    right: 4
    miss: That’s a common trick, so it will come back. Which one won’t?
    reply: One old spam email had just that length.
    isLog: true
  - kind: choice
    ask: How did you notice?
    right:
    - It fits one case, without a reason
    wrong:
    - t: Spam is always longer than other emails
      note: Then the rule would say “long”, not “exactly”.
    - t: Letters can’t be counted
      note: They can. It just doesn’t help.
    reply: The next spam email has 1,311.
  prompt: An AI found rules for which emails are spam.
  reference_answer: An exact length is a fingerprint of one email, not a sign of spam.
  difficulty: 2
  case_of: learned-by-heart
- key: harder-to-memorize
  concept: overfitting
  kind: check
  dimension: application
  format: sort
  groups:
    Makes it less likely:
    - Ten times as many examples
    Makes it more likely:
    - 100 more clues, same examples
  replies:
  - piece: 100 more clues, same examples
    note: One of them always fits by luck.
  prompt: What does this do to learning by heart?
  reference_answer: More examples and simpler models make it harder to learn by heart. More knobs to turn make it
    easier.
  difficulty: 2
- key: harder-to-memorize-2
  concept: overfitting
  kind: check
  dimension: application
  format: sort
  groups:
    Makes it less likely:
    - A straight line, not five bends
    Makes it more likely:
    - Training until nothing is off
    - Only 8 examples
  replies:
  - piece: Only 8 examples
    note: 8 are quickly learned by heart.
  prompt: What does this do to learning by heart?
  reference_answer: More examples and simpler models make it harder to learn by heart. More knobs to turn make it
    easier.
  difficulty: 2
  case_of: harder-to-memorize
- key: harder-to-memorize-3
  concept: overfitting
  kind: check
  dimension: application
  format: sort
  groups:
    Makes it less likely:
    - Examples from many cities
    - Leaving out clues without a reason
    Makes it more likely:
    - A rule for every single case
  replies:
  - piece: Examples from many cities
    note: What holds in many places is rarely just luck.
  prompt: What does this do to learning by heart?
  reference_answer: More examples and simpler models make it harder to learn by heart. More knobs to turn make it
    easier.
  difficulty: 2
  case_of: harder-to-memorize
- key: overfit-recall-1
  concept: overfitting
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  text: Perhaps it learned the old data by {{heart}}, luck included. Show me how far off it is on {{new}} data.
    A {{simpler}} one may be better there.
  decoys:
  - chance
  - old
  - longer
  prompt: “My model is 100% right on all the data I have!” Finish your answer.
  reference_answer: Perfect on old data says little about new data.
  difficulty: 1
- key: overfit-recall-2
  concept: overfitting
  kind: end_check
  stage: recall
  dimension: recall
  format: sort
  groups:
    Comes back:
    - More posters, more sign-ups
    Was just luck:
    - A street fair on that one day
    - Somebody told forty friends
  replies:
  - piece: A street fair on that one day
    note: The new neighborhoods have no fair.
  prompt: A curve hits every old neighborhood. Which of the things it learned come back in new ones?
  reference_answer: The pattern comes back, the luck doesn’t.
  difficulty: 1
- key: overfit-apply-1
  concept: overfitting
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 5
  tolerance: 0
  unit: ''
  prompt: 'Model A: old miss 2, new miss 12. Model B: old miss 6, new miss 7. By how much is B less off tomorrow?'
  reference_answer: 12 − 7. The old misses don’t count.
  difficulty: 2
- key: overfit-apply-2
  concept: overfitting
  kind: end_check
  stage: apply
  dimension: application
  format: sort
  groups:
    By heart:
    - 0.1 and 25
    Too simple:
    - 24 and 25
    Good:
    - 5 and 6
  replies:
  - piece: 24 and 25
    note: It’s bad even on what it has seen.
  prompt: Three models, old miss and new miss. What’s wrong with each?
  reference_answer: 'Gap: by heart. Poor on both: too simple.'
  difficulty: 3
- key: overfit-distinguish-1
  concept: overfitting
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  groups:
    By heart:
    - Perfect on old data
    Too simple:
    - Poor on old data, too
    - It always says the same number
  replies:
  - piece: It always says the same number
    note: Then it hasn’t learned anything by heart.
  prompt: Your model is poor on new data. Which findings speak for learning by heart, and which for a model that’s
    too simple?
  reference_answer: Was it good on old data?
  difficulty: 3
- key: overfit-transfer-1
  concept: overfitting
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  options:
  - text: The rules were fitted to old luck
    correct: true
  - text: Ten years are more than proof enough
    note: The rules were made after those ten years.
  - text: With 80 rules it would be safer
    note: With 80, it’s even easier to fit anything.
  prompt: A friend has a strategy for stocks that would have won every single month of the last ten years. It has
    40 rules. What do you think?
  reference_answer: '40 rules, 120 months: fitted afterward.'
  difficulty: 3
- key: overfit-connect-1
  concept: overfitting
  kind: end_check
  stage: connect
  dimension: synthesis
  format: fix
  code: true
  lines:
  - a = ('line', 5.0, 4.7)
  - b = ('bends', 0.0, 9.6)
  - 'best = min(a, b, key=lambda m: m[1])'
  - print(best[0])
  wrong: 2
  fix: 'best = min(a, b, key=lambda m: m[2])'
  decoys:
  - 'best = max(a, b, key=lambda m: m[2])'
  - best = b
  replies:
  - piece: best = b
    note: That one is off by 9.6 tomorrow.
  prompt: 'Each model is (name, old miss, new miss). The code should print the name of the one to take: line. Fix
    the wrong line.'
  reference_answer: Take the smallest miss on new data.
  difficulty: 3
---

## It hits everything {#part-1}
<!-- locator: Idea 1 -->
<!-- concept: overfitting -->
<!-- short -->

Seven neighborhoods, posters and sign-ups. With enough bends, a curve hits every one of them.

<!-- figure: 1 -->

<!-- figure: 2 -->

### Learned too well
<!-- figure: 3 -->

<!-- task: old-and-new-miss -->

<!-- task: how-many-bends -->

## Spot the rule learned by heart {#part-2}
<!-- locator: Idea 2 -->
<!-- concept: overfitting -->
<!-- short -->

<!-- task: learned-by-heart -->

<!-- task: harder-to-memorize -->

### Tell a friend
Whoever learns the old exam by heart gets 100% on the old exam. Ask every model: how far off are you on data you’ve **never seen**?

Next puzzle: you have no new data yet, and you have to decide **today**. Where do you get some?

## Pattern and luck {#full-1}
<!-- locator: Full text -->

Seven neighborhoods with 1 to 7 posters had 14, 26, 25, 46, 42, 68 and 66 sign-ups. A straight line is off by 5 on average. A curve with five bends hits all seven exactly.

Then seven new neighborhoods come in, with just as many posters. The line is off by 4.7, the curve by 9.6. For 8 posters, the curve even says −749 sign-ups.

Every number has two parts: the pattern, and luck. Somebody was on vacation, or somebody told all their friends. The pattern comes back, the luck doesn’t. The line is too stiff to follow the luck. The curve follows it everywhere.

So there’s a right amount of bends. Too few, and the model misses the pattern: poor on old and on new data. Too many, and it learns luck by heart: perfect on old, poor on new.

## Where it stops working {#full-2}
<!-- locator: Full text -->

**More bends aren’t always bad.** With a million examples, a model with many knobs can learn a complicated pattern without learning luck by heart. Very large AI models have more knobs than examples and often do well all the same. Why, is still being studied. So don’t count knobs, but test on new data.

**New has to be new.** If the new neighborhoods influenced your choice, they aren’t new anymore. That’s the next lesson.

**The world can change.** Even a model without any overfitting fails once posters go out of fashion.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Overfitting](https://developers.google.com/machine-learning/crash-course/overfitting/overfitting) from Google’s free machine learning course.
- [Scatter plots](https://openstax.org/books/introductory-statistics-2e/pages/12-2-scatter-plots) in Introductory Statistics 2e by OpenStax, a free textbook.
