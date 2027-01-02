---
slug: sample-size-and-error
title: Sample size and error
objectives:
- Put a margin on a share
- Say how many people you need, and whether it’s worth it
concepts:
- sampling-variation
exercises:
- key: how-wide-is-the-margin
  concept: sampling-variation
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - Another sample would give another share. How different?
  - 100 divided by the root of the number of people, in points. Go that far to both sides.
  - 'Smaller case: 25 people, 60% yes. 100 ÷ 5 = 20 points, so between 40% and 80%. That’s not much.'
  parts:
  - kind: number
    ask: 'The margin, in points? A good rule: 100 divided by the root of 100.'
    right: 10
    reply: 100 ÷ 10 = 10.
    slips:
    - t: 1
      note: Divide by the root of 100.
  - kind: number
    ask: So the truth is probably above … %?
    right: 20
    reply: 30 − 10 = 20.
    slips:
    - t: 30
      note: That’s your sample. Take the margin off.
  - kind: choice
    ask: Your friend needs at least 25% to go on. What do you say?
    right:
    - Ask more people first
    wrong:
    - t: Go, 30% is above 25%
      note: The truth could be 20%.
    - t: Stop, nobody wants it
      note: It could be 40%.
    reply: 25% lies inside the margin, so the sample can’t decide.
  prompt: Would you pay for Sprout? You ask 100 random people, and 30% say yes.
  reference_answer: The margin is about 100 ÷ 10 = 10 points. So the truth is probably between 20% and 40%.
  difficulty: 2
- key: how-wide-is-the-margin-2
  concept: sampling-variation
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - Another sample would give another share. How different?
  - 100 divided by the root of the number of people, in points. Go that far to both sides.
  - 'Smaller case: 25 people, 60% yes. 100 ÷ 5 = 20 points, so between 40% and 80%. That’s not much.'
  parts:
  - kind: number
    ask: 'The margin, in points? A good rule: 100 divided by the root of 400.'
    right: 5
    reply: 100 ÷ 20 = 5.
    slips:
    - t: 0.25
      note: Divide by the root of 400.
    - t: 20
      note: That’s the root. Now 100 ÷ 20.
  - kind: number
    ask: So the truth is probably above … %?
    right: 65
    reply: 70 − 5 = 65.
    slips:
    - t: 70
      note: That’s your sample. Take the margin off.
  - kind: choice
    ask: Your friend wants more than half to like it. What do you say?
    right:
    - Clearly more than half
    wrong:
    - t: That’s too close to call
      note: Even the lower end is 65%.
    - t: You’d have to ask everybody
      note: Nobody has to. Half is far outside the margin.
    reply: 50% lies far outside the margin.
  prompt: Do you like the new logo? You ask 400 random people, and 70% say yes.
  reference_answer: The margin is about 100 ÷ 20 = 5 points. So the truth is probably between 65% and 75%.
  difficulty: 2
  case_of: how-wide-is-the-margin
- key: how-wide-is-the-margin-3
  concept: sampling-variation
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - Another sample would give another share. How different?
  - 100 divided by the root of the number of people, in points. Go that far to both sides.
  - 'Smaller case: 25 people, 60% yes. 100 ÷ 5 = 20 points, so between 40% and 80%. That’s not much.'
  parts:
  - kind: number
    ask: 'The margin, in points? A good rule: 100 divided by the root of 2,500.'
    right: 2
    reply: 100 ÷ 50 = 2.
    slips:
    - t: 0.04
      note: Divide by the root of 2,500.
    - t: 50
      note: That’s the root. Now 100 ÷ 50.
  - kind: number
    ask: So the truth is probably above … %?
    right: 49
    reply: 51 − 2 = 49.
    slips:
    - t: 51
      note: That’s your sample. Take the margin off.
  - kind: choice
    ask: 'The newspaper writes: “Most people water too often!” What do you say?'
    right:
    - Can’t tell, it may be 49%
    wrong:
    - t: Right, since 51% is more than half
      note: 51% of the sample. In the country it may be 49%.
    - t: Wrong, it’s less than half
      note: It may be 53% as well.
    reply: 50% lies inside the margin.
  prompt: Do you water too often? You ask 2,500 random people, and 51% say yes.
  reference_answer: The margin is about 100 ÷ 50 = 2 points. So the truth is probably between 49% and 53%.
  difficulty: 2
  case_of: how-wide-is-the-margin
- key: half-the-error
  concept: sampling-variation
  kind: check
  dimension: application
  format: steps
  solved:
  - The margin follows the root of the number, not the number.
  - To cut the margin to a part, multiply the people twice by that number.
  - 'Smaller case: margin 10 with 100 people. For 5, half as much: 2 × 2 = 4 times as many, 400.'
  parts:
  - kind: number
    ask: How many people do you have to ask in all?
    right: 400
    reply: '100 × 4 = 400. Check: 100 ÷ 20 = 5.'
    slips:
    - t: 200
      note: That’s 2 times as many. The margin follows the root.
    - t: 300
      note: That’s how many more. The question is how many in all.
  - kind: number
    ask: One answer costs \$2. What do 400 answers cost, in \$?
    right: 800
    reply: 2 × 400 = 800.
    slips:
    - t: 400
      note: $2 each.
  - kind: choice
    ask: When is that worth it?
    right:
    - If it could change the decision
    wrong:
    - t: Always, since more exact is better
      note: If you’d act the same way, you bought nothing.
    - t: Never, since all surveys are wrong
      note: They’re uncertain, by an amount you know.
    reply: Ask what you’d do at each end of the margin.
  prompt: You asked 100 random people. Your margin is 10 points. Your friend wants 5.
  reference_answer: '2 times as exact needs 2 × 2 = 4 times as many: 400.'
  difficulty: 2
- key: half-the-error-2
  concept: sampling-variation
  kind: check
  dimension: application
  format: steps
  solved:
  - The margin follows the root of the number, not the number.
  - To cut the margin to a part, multiply the people twice by that number.
  - 'Smaller case: margin 10 with 100 people. For 5, half as much: 2 × 2 = 4 times as many, 400.'
  parts:
  - kind: number
    ask: How many people do you have to ask in all?
    right: 1600
    reply: '400 × 4 = 1,600. Check: 100 ÷ 40 = 2.5.'
    slips:
    - t: 800
      note: That’s 2 times as many. The margin follows the root.
    - t: 1200
      note: That’s how many more. The question is how many in all.
  - kind: number
    ask: One answer costs \$2. What do 1,600 answers cost, in \$?
    right: 3200
    reply: 2 × 1,600 = 3,200.
    slips:
    - t: 1600
      note: $2 each.
  - kind: choice
    ask: When is that worth it?
    right:
    - If it could change the decision
    wrong:
    - t: Always, since more exact is better
      note: If you’d act the same way, you bought nothing.
    - t: Never, since all surveys are wrong
      note: They’re uncertain, by an amount you know.
    reply: Ask what you’d do at each end of the margin.
  prompt: You asked 400 random people. Your margin is 5 points. Your friend wants 2.5.
  reference_answer: '2 times as exact needs 2 × 2 = 4 times as many: 1,600.'
  difficulty: 2
  case_of: half-the-error
- key: half-the-error-3
  concept: sampling-variation
  kind: check
  dimension: application
  format: steps
  solved:
  - The margin follows the root of the number, not the number.
  - To cut the margin to a part, multiply the people twice by that number.
  - 'Smaller case: margin 10 with 100 people. For 5, half as much: 2 × 2 = 4 times as many, 400.'
  parts:
  - kind: number
    ask: How many people do you have to ask in all?
    right: 2500
    reply: '100 × 25 = 2,500. Check: 100 ÷ 50 = 2.'
    slips:
    - t: 500
      note: That’s 5 times as many. The margin follows the root.
    - t: 2400
      note: That’s how many more. The question is how many in all.
  - kind: number
    ask: One answer costs \$2. What do 2,500 answers cost, in \$?
    right: 5000
    reply: 2 × 2,500 = 5,000.
    slips:
    - t: 2500
      note: $2 each.
  - kind: choice
    ask: When is that worth it?
    right:
    - If it could change the decision
    wrong:
    - t: Always, since more exact is better
      note: If you’d act the same way, you bought nothing.
    - t: Never, since all surveys are wrong
      note: They’re uncertain, by an amount you know.
    reply: Ask what you’d do at each end of the margin.
  prompt: You asked 100 random people. Your margin is 10 points. Your friend wants 2.
  reference_answer: '5 times as exact needs 5 × 5 = 25 times as many: 2,500.'
  difficulty: 2
  case_of: half-the-error
- key: what-makes-it-exact
  concept: sampling-variation
  kind: check
  dimension: application
  format: sort
  groups:
    Changes the margin:
    - Asking 400 instead of 100
    - Whether answers vary a lot
    Hardly matters:
    - 5 million or 300 million people
    - Asking at 3 or at 4 o’clock
  replies:
  - piece: 5 million or 300 million people
    note: One spoon tells you about a cup of soup and about a whole pot, if it’s stirred.
  - piece: Whether answers vary a lot
    note: If everybody says the same, one person is enough.
  prompt: You want a good estimate from a random sample. What changes its margin?
  reference_answer: What counts is how many you ask, and how much they differ. The size of the country hardly matters.
  difficulty: 2
- key: what-makes-it-exact-2
  concept: sampling-variation
  kind: check
  dimension: application
  format: sort
  groups:
    Changes the margin:
    - Four times as many blood samples
    - How different the patients are
    Hardly matters:
    - How large the hospital is
    - The color of the form
  replies:
  - piece: How large the hospital is
    note: Only the number of patients you test counts.
  prompt: You want a good estimate from a random sample. What changes its margin?
  reference_answer: What counts is how many you ask, and how much they differ. The size of the country hardly matters.
  difficulty: 2
  case_of: what-makes-it-exact
- key: what-makes-it-exact-3
  concept: sampling-variation
  kind: check
  dimension: application
  format: sort
  groups:
    Changes the margin:
    - Testing 1,000 lamps, not 10
    - How unevenly the lamps last
    Hardly matters:
    - 100,000 or 1,000,000 lamps made
    - Writing down two more digits
  replies:
  - piece: Writing down two more digits
    note: 51.3728% looks exact. The margin is the same.
  - piece: 100,000 or 1,000,000 lamps made
    note: Your 1,000 tell you as much about both.
  prompt: You want a good estimate from a random sample. What changes its margin?
  reference_answer: What counts is how many you ask, and how much they differ. The size of the country hardly matters.
  difficulty: 2
  case_of: what-makes-it-exact
- key: who-stands-behind-it
  concept: sampling-variation
  kind: check
  dimension: application
  format: steps
  code:
  - all users    72%   2,500 asked
  - iPhone       74%   1,600 asked
  - tablet       44%      25 asked
  - Android      70%     875 asked
  solved:
  - How many people stand behind each line?
  - 'Margin: 100 divided by the root of that number.'
  - 'Smaller case: 4 users, 75% happy. Margin 50 points: between 25% and 100%. That says nothing.'
  parts:
  - kind: line
    ask: Tap the line that your friend shouldn’t trust yet.
    right: 3
    miss: Which line rests on very few people?
    reply: 25 people.
    isLog: true
  - kind: number
    ask: The margin for 25 people, in points?
    right: 20
    reply: 100 ÷ 5 = 20. So between 24% and 64%.
    slips:
    - t: 4
      note: That’s 100 ÷ 25. Take the root of 25.
    - t: 5
      note: That’s the root. Now 100 ÷ 5.
  - kind: choice
    ask: What do you suggest?
    right:
    - Ask more tablet users, then decide
    wrong:
    - t: Build a new app for tablets right now
      note: Because of 25 people? It could be luck.
    - t: Ignore the tablets for good
      note: 44% may be real. You just can’t tell yet.
    reply: A clue, not a result.
  prompt: Share of happy users, from a random sample.
  reference_answer: 44% ± 20 points. It may be a real problem or plain luck. Ask more tablet users.
  difficulty: 3
- key: who-stands-behind-it-2
  concept: sampling-variation
  kind: check
  dimension: application
  format: steps
  code:
  - Team 1   90%   400 letters
  - Team 2   75%    16 letters
  - Team 3   88%   400 letters
  - Team 4   91%   900 letters
  solved:
  - How many people stand behind each line?
  - 'Margin: 100 divided by the root of that number.'
  - 'Smaller case: 4 users, 75% happy. Margin 50 points: between 25% and 100%. That says nothing.'
  parts:
  - kind: line
    ask: Tap the line that your friend shouldn’t trust yet.
    right: 2
    miss: Which team is judged by only a few letters?
    reply: 16 letters.
    isLog: true
  - kind: number
    ask: The margin for 16 letters, in points?
    right: 25
    reply: 100 ÷ 4 = 25.
    slips:
    - t: 4
      note: That’s the root. Now 100 ÷ 4.
    - t: 6.25
      note: That’s 100 ÷ 16. Take the root of 16.
  - kind: choice
    ask: What do you suggest?
    right:
    - Check more of team 2’s letters
    wrong:
    - t: Tell team 2 to work harder from now on
      note: Two more good letters, and they’d have 88%.
    - t: Stop measuring
      note: More letters would settle it.
    reply: 16 letters can’t tell a bad team from bad luck.
  prompt: Share of letters answered in time, from a random sample.
  reference_answer: 75% ± 25 points. Look at more letters before you judge anybody.
  difficulty: 3
  case_of: who-stands-behind-it
- key: who-stands-behind-it-3
  concept: sampling-variation
  kind: check
  dimension: application
  format: steps
  code:
  - Sun Gold    80%   100 seeds
  - Early Red  100%     4 seeds
  - Big Blue    85%   400 seeds
  - Old Green   78%   225 seeds
  solved:
  - How many people stand behind each line?
  - 'Margin: 100 divided by the root of that number.'
  - 'Smaller case: 4 users, 75% happy. Margin 50 points: between 25% and 100%. That says nothing.'
  parts:
  - kind: line
    ask: Tap the line that your friend shouldn’t trust yet.
    right: 2
    miss: Which result could be four lucky seeds?
    reply: 4 of 4.
    isLog: true
  - kind: number
    ask: The margin for 4 seeds, in points?
    right: 50
    reply: 100 ÷ 2 = 50.
    slips:
    - t: 25
      note: That’s 100 ÷ 4. Take the root of 4.
    - t: 2
      note: That’s the root. Now 100 ÷ 2.
  - kind: choice
    ask: What do you suggest?
    right:
    - Plant 100 more of Early Red
    wrong:
    - t: Sell only Early Red from today on
      note: Four seeds are no proof.
    - t: Throw Early Red away
      note: All four sprouted. That’s no reason.
    reply: Perfect scores often come from tiny samples.
  prompt: Share of seeds that sprouted, tested on random seeds.
  reference_answer: 4 of 4 sounds perfect, but the margin is 50 points. Test more.
  difficulty: 3
  case_of: who-stands-behind-it
- key: size-recall-1
  concept: sampling-variation
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  text: If they were picked at {{random}}, they’re within about {{3 points}}. The size of the {{country}} hardly
    matters.
  decoys:
  - sample
  - 30 points
  - home
  prompt: “1,000 people can’t speak for 300 million!” Finish your answer.
  reference_answer: A random sample of 1,000 has a margin of about 3 points, in any country.
  difficulty: 1
- key: size-recall-2
  concept: sampling-variation
  kind: end_check
  stage: recall
  dimension: recall
  format: numeric
  answer: 20
  tolerance: 0
  unit: points
  prompt: You ask 25 random people. About how large is your margin, in points?
  reference_answer: 100 ÷ 5 = 20.
  difficulty: 1
- key: size-apply-1
  concept: sampling-variation
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 8100
  tolerance: 0
  unit: people
  prompt: A survey of 900 people has a margin of about 3.3 points. How many people do you need for a third of that
    margin?
  reference_answer: 3 × 3 = 9 times as many.
  difficulty: 2
- key: size-apply-2
  concept: sampling-variation
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 45
  tolerance: 0
  unit: '%'
  prompt: 40% of 400 random people say yes. Your margin is 5 points. What’s the highest share you’d expect in the
    whole country, in %?
  reference_answer: 40 + 5 = 45.
  difficulty: 2
- key: size-distinguish-1
  concept: sampling-variation
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  groups:
    Clear:
    - 60% of 2,500
    - 60% of 400
    Not clear:
    - 60% of 25
    - 60% of 10
  replies:
  - piece: 60% of 25
    note: 'Margin 20 points: between 40% and 80%.'
  prompt: 60% said yes. Is it clear that more than half of everybody would?
  reference_answer: It is if the margin is smaller than 10 points, so with more than 100 people.
  difficulty: 3
- key: size-transfer-1
  concept: sampling-variation
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  options:
  - text: Small numbers swing a lot
    correct: true
  - text: Village life is both healthy and unhealthy
    note: Look for a reason that explains both ends at once.
  - text: Cities hide their numbers
    note: Cities have large numbers, so their rates stay near the average.
  prompt: A tiny village has the country’s highest cancer rate. The lowest is in a tiny village, too. What’s the
    likeliest reason?
  reference_answer: In small places, one case more or less changes the rate a lot.
  difficulty: 3
- key: size-connect-1
  concept: sampling-variation
  kind: end_check
  stage: connect
  dimension: synthesis
  format: fix
  code: true
  lines:
  - margin = 5
  - root = 100 / margin
  - people = root * 2
  - print(int(people))
  wrong: 2
  fix: people = root ** 2
  decoys:
  - people = root / 2
  - people = root ** 0.5
  replies:
  - piece: people = root ** 0.5
    note: That goes the wrong way. Undo the root.
  prompt: 'The code should print how many people you need for a margin of 5 points: 400. Fix the wrong line.'
  reference_answer: 100 ÷ 5 = 20, and 20 × 20 = 400.
  difficulty: 3
---

## Would they pay? {#part-1}
<!-- locator: Idea 1 -->
<!-- concept: sampling-variation -->
<!-- short -->

Sprout wants to charge $1 a month. Before that, your friend runs a survey.

<!-- figure: 1 -->

### Run it again
<!-- figure: 2 -->

### The price of exactness
<!-- figure: 3 -->

<!-- task: how-wide-is-the-margin -->

<!-- task: half-the-error -->

## Who stands behind this number? {#part-2}
<!-- locator: Idea 2 -->
<!-- concept: sampling-variation -->
<!-- short -->

<!-- task: what-makes-it-exact -->

<!-- task: who-stands-behind-it -->

### Tell a friend
Margin: 100 divided by the root of the people you asked. Half the margin costs four times the people. A big country doesn’t need a bigger sample.

Next puzzle: a million people answered, and the result was completely **wrong**. How?

## The margin {#full-1}
<!-- locator: Full text -->

Ask 100 random people and you get a share. Ask another 100, and you get another share. How different can they be?

A good rule for shares: the **margin** is about 100 points divided by the root of the number of people. With 100 people that’s 10 points, with 400 it’s 5. In 95 of 100 surveys, the truth lies within the margin. The rule fits shares near 50% best, and is a little too careful for very small or very large ones.

Because of the root, being twice as exact needs 4 times as many people. So ask first what the number is for. If you’d do the same at both ends of the margin, you’ve asked enough.

The size of the country hardly matters. One spoon is enough to taste a cup of soup or a pot, if it’s well stirred.

## Where it stops working {#full-2}
<!-- locator: Full text -->

The soup has to be stirred. The margin is only about luck in a **random** sample. If some people could never be asked, a million answers don’t help. That’s the next lesson.

And the margin belongs to the group you asked. With 2,500 people in all, but only 25 on tablets, what you say about tablets has a margin of 20 points.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [A population proportion](https://openstax.org/books/introductory-statistics-2e/pages/8-3-a-population-proportion) in Introductory Statistics 2e by OpenStax, a free textbook.
