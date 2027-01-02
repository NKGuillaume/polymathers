---
slug: random-variables
title: Random variables
objectives:
- Turn something uncertain into a number with chances
- Check that a table of chances can be true
concepts:
- random-variable
exercises:
- key: the-missing-chance
  concept: random-variable
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - Something has to happen. What do all chances add up to?
  - '“Or more” means: this value and every larger one. They can’t happen together, so add.'
  - 'Smaller case: a coin and a prize. 0 has 50%, 1 has 30%, 2 is missing: 20%. “1 or more” is 30 + 20 = 50%.'
  parts:
  - kind: number
    ask: The missing chance, for 2, in %?
    right: 25
    reply: 100 − 75 = 25.
    slips:
    - t: 75
      note: That’s what you have already. How much is left to 100%?
  - kind: number
    ask: Chance of 2 or more, in %?
    right: 40
    reply: 25 + 15 = 40.
    slips:
    - t: 25
      note: That’s exactly 2. More counts, too.
    - t: 60
      note: That’s fewer than 2.
    - t: 15
      note: 2 itself counts as well.
  prompt: 'A new user signs up and adds plants. Chances for the number of plants: 0: 10%, 1: 50%, 2: ?, 3: 15%.
    Nothing else can happen.'
  reference_answer: 'All chances together are 100%, so 2 has 25%. 2 or more: 25 + 15 = 40%.'
  difficulty: 2
- key: the-missing-chance-2
  concept: random-variable
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - Something has to happen. What do all chances add up to?
  - '“Or more” means: this value and every larger one. They can’t happen together, so add.'
  - 'Smaller case: a coin and a prize. 0 has 50%, 1 has 30%, 2 is missing: 20%. “1 or more” is 30 + 20 = 50%.'
  parts:
  - kind: number
    ask: The missing chance, for 1, in %?
    right: 40
    reply: 100 − 60 = 40.
    slips:
    - t: 60
      note: That’s what you have already. How much is left to 100%?
    - t: 20
      note: An average of the others is a guess. Something has to happen.
  - kind: number
    ask: Chance of 1 or more, in %?
    right: 80
    reply: 40 + 25 + 15 = 80.
    slips:
    - t: 40
      note: 1 itself counts as well.
    - t: 20
      note: That’s fewer than 1.
  prompt: 'A user opens Sprout on some days of a weekend trip. Chances for the number of days: 0: 20%, 1: ?, 2:
    25%, 3: 15%. Nothing else can happen.'
  reference_answer: 'All chances together are 100%, so 1 has 40%. 1 or more: 40 + 25 + 15 = 80%.'
  difficulty: 2
  case_of: the-missing-chance
- key: the-missing-chance-3
  concept: random-variable
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - Something has to happen. What do all chances add up to?
  - '“Or more” means: this value and every larger one. They can’t happen together, so add.'
  - 'Smaller case: a coin and a prize. 0 has 50%, 1 has 30%, 2 is missing: 20%. “1 or more” is 30 + 20 = 50%.'
  parts:
  - kind: number
    ask: The missing chance, for 3, in %?
    right: 20
    reply: 100 − 80 = 20.
    slips:
    - t: 80
      note: That’s what you have already. How much is left to 100%?
    - t: 27
      note: An average of the others is a guess. Something has to happen.
  - kind: number
    ask: Chance of 2 or more, in %?
    right: 60
    reply: 40 + 20 = 60.
    slips:
    - t: 40
      note: That’s fewer than 2.
    - t: 20
      note: 2 itself counts as well.
  prompt: 'A plant gets leaves in its first month. Chances for the number of new leaves: 0: 5%, 1: 35%, 2: 40%,
    3: ?. Nothing else can happen.'
  reference_answer: 'All chances together are 100%, so 3 has 20%. 2 or more: 40 + 20 = 60%.'
  difficulty: 2
  case_of: the-missing-chance
- key: two-tries
  concept: random-variable
  kind: check
  dimension: application
  format: steps
  solved:
  - 'Start with 0 and 2: there’s only one way to get each.'
  - All three chances add up to 100%, so you get the last one for free.
  - 'Smaller case: two coins. 0 heads: 25%. 2 heads: 25%. What’s left for 1: 50%.'
  parts:
  - kind: number
    ask: Chance of 0, in %?
    right: 64
    reply: 80% of 80% is 64%.
    slips:
    - t: 80
      note: That’s one visitor who doesn’t. Both have to fail.
    - t: 160
      note: That adds. “And” is a share of a share.
  - kind: number
    ask: Chance of 2, in %?
    right: 4
    reply: 20% of 20% is 4%.
    slips:
    - t: 40
      note: That adds. For both, take a share of a share.
    - t: 20
      note: That’s one visitor only.
  - kind: number
    ask: Chance of 1, in %?
    right: 32
    reply: 'What’s left: 100 − 64 − 4 = 32.'
    slips:
    - t: 16
      note: 'There are two ways: only the first, or only the second.'
    - t: 20
      note: That’s one of them, whatever the other does.
  prompt: Each visitor signs up with a chance of 20%, separately. Count how many of two do. Fill in the table for
    0, 1 and 2.
  reference_answer: '0: 80% of 80% is 64%. 2: 20% of 20% is 4%. The rest is 1: 32%.'
  difficulty: 2
- key: two-tries-2
  concept: random-variable
  kind: check
  dimension: application
  format: steps
  solved:
  - 'Start with 0 and 2: there’s only one way to get each.'
  - All three chances add up to 100%, so you get the last one for free.
  - 'Smaller case: two coins. 0 heads: 25%. 2 heads: 25%. What’s left for 1: 50%.'
  parts:
  - kind: number
    ask: Chance of 0, in %?
    right: 25
    reply: 50% of 50% is 25%.
    slips:
    - t: 50
      note: That’s one customer who doesn’t. Both have to fail.
    - t: 100
      note: That adds. “And” is a share of a share.
  - kind: number
    ask: Chance of 2, in %?
    right: 25
    reply: 50% of 50% is 25%.
    slips:
    - t: 100
      note: That adds. For both, take a share of a share.
    - t: 50
      note: That’s one customer only.
  - kind: number
    ask: Chance of 1, in %?
    right: 50
    reply: 'What’s left: 100 − 25 − 25 = 50.'
    slips:
    - t: 25
      note: 'There are two ways: only the first, or only the second.'
  prompt: Each customer buys a pot with a chance of 50%, separately. Count how many of two do. Fill in the table
    for 0, 1 and 2.
  reference_answer: '0: 50% of 50% is 25%. 2: 50% of 50% is 25%. The rest is 1: 50%.'
  difficulty: 2
  case_of: two-tries
- key: two-tries-3
  concept: random-variable
  kind: check
  dimension: application
  format: steps
  solved:
  - 'Start with 0 and 2: there’s only one way to get each.'
  - All three chances add up to 100%, so you get the last one for free.
  - 'Smaller case: two coins. 0 heads: 25%. 2 heads: 25%. What’s left for 1: 50%.'
  parts:
  - kind: number
    ask: Chance of 0, in %?
    right: 81
    reply: 90% of 90% is 81%.
    slips:
    - t: 90
      note: That’s one seed who doesn’t. Both have to fail.
    - t: 180
      note: That adds. “And” is a share of a share.
  - kind: number
    ask: Chance of 2, in %?
    right: 1
    reply: 10% of 10% is 1%.
    slips:
    - t: 20
      note: That adds. For both, take a share of a share.
    - t: 10
      note: That’s one seed only.
  - kind: number
    ask: Chance of 1, in %?
    right: 18
    reply: 'What’s left: 100 − 81 − 1 = 18.'
    slips:
    - t: 9
      note: 'There are two ways: only the first, or only the second.'
    - t: 10
      note: That’s one of them, whatever the other does.
  prompt: Each seed fails to sprout with a chance of 10%, separately. Count how many of two do. Fill in the table
    for 0, 1 and 2.
  reference_answer: '0: 90% of 90% is 81%. 2: 10% of 10% is 1%. The rest is 1: 18%.'
  difficulty: 2
  case_of: two-tries
- key: does-luck-pick-it
  concept: random-variable
  kind: check
  dimension: application
  format: sort
  groups:
    Luck picks a number:
    - Minutes until the next sign-up
    - Plants the next user adds
    Not a random variable:
    - The next user’s first name
    - Days in a week
  replies:
  - piece: The next user’s first name
    note: Luck picks it, but it isn’t a number.
  - piece: Days in a week
    note: A number, but it’s always 7.
  prompt: Which of these does luck turn into a number, before you look?
  reference_answer: 'It takes two things: luck decides, and what comes out is a number.'
  difficulty: 2
- key: does-luck-pick-it-2
  concept: random-variable
  kind: check
  dimension: application
  format: sort
  groups:
    Luck picks a number:
    - Heads in ten coin throws
    - Sign-ups tomorrow
    Not a random variable:
    - Sides of one coin
    - The color of the next flower
  replies:
  - piece: Sides of one coin
    note: It’s always 2. Luck has no say.
  - piece: The color of the next flower
    note: Luck picks it, but it isn’t a number.
  prompt: Which of these does luck turn into a number, before you look?
  reference_answer: 'It takes two things: luck decides, and what comes out is a number.'
  difficulty: 2
  case_of: does-luck-pick-it
- key: does-luck-pick-it-3
  concept: random-variable
  kind: check
  dimension: application
  format: sort
  groups:
    Luck picks a number:
    - Rainy days next month
    - Seeds that sprout out of 20
    Not a random variable:
    - Seeds in a bag you counted
    - Which seed sprouts first
  replies:
  - piece: Seeds in a bag you counted
    note: You know it already. Nothing is left to luck.
  - piece: Which seed sprouts first
    note: That’s a seed, not a number.
  prompt: Which of these does luck turn into a number, before you look?
  reference_answer: 'It takes two things: luck decides, and what comes out is a number.'
  difficulty: 2
  case_of: does-luck-pick-it
- key: the-line-that-cant-be
  concept: random-variable
  kind: check
  dimension: application
  format: steps
  code:
  - 0 plants   60%
  - 1 plant    35%
  - 2 plants   20%
  - 3 plants  −15%
  solved:
  - 'Check each line alone: can this value happen, and is it a chance?'
  - 'Then check them together: they have to add up to 100%.'
  - 'Smaller case: “0: 60%, 1: 50%, 2: −10%” adds up to 100%, and still no chance is below 0.'
  parts:
  - kind: line
    ask: Tap the line that can’t be true.
    right: 4
    miss: The lines add up to 100%. So look at each one alone.
    reply: A chance below zero.
    isLog: true
  - kind: choice
    ask: Why not?
    right:
    - No chance is below 0%
    wrong:
    - t: Three dead plants can’t happen
      note: They can. It’s the chance that’s off.
    - t: 15% is too much for three plants
      note: It isn’t 15%. Look at the sign.
    reply: 0% means never. There’s nothing below never.
  - kind: number
    ask: The first two lines and line 3 were counted. Line 1 was typed wrong, and 3 plants never happens. What should
      line 1 say, in %?
    right: 45
    reply: 100 − 35 − 20 = 45.
    slips:
    - t: 60
      note: 60 + 35 + 20 is more than 100.
    - t: 100
      note: 1 and 2 plants happen, too.
  prompt: An AI wrote down the chances for how many of a user’s plants die this year.
  reference_answer: A chance is never below 0%. With 0% for 3 plants, line 1 has to be 45%.
  difficulty: 3
- key: the-line-that-cant-be-2
  concept: random-variable
  kind: check
  dimension: application
  format: steps
  code:
  - 0 friends  50%
  - 1 friend   25%
  - 1.5 friends 5%
  - 2 friends  20%
  solved:
  - 'Check each line alone: can this value happen, and is it a chance?'
  - 'Then check them together: they have to add up to 100%.'
  - 'Smaller case: “0: 60%, 1: 50%, 2: −10%” adds up to 100%, and still no chance is below 0.'
  parts:
  - kind: line
    ask: Tap the line that can’t be true.
    right: 3
    miss: The lines add up to 100%. Which value can’t happen?
    reply: Nobody invites one and a half friends.
    isLog: true
  - kind: choice
    ask: Why not?
    right:
    - You can’t invite half a friend
    wrong:
    - t: 5% is too small for a chance
      note: Small chances are fine.
    - t: 1.5 lies between 1 and 2, so it’s counted twice
      note: It isn’t counted at all. It never happens.
    reply: An average can be 1.5. A count of friends can’t.
  - kind: number
    ask: The 5% really belong to 2 friends. Chance of 2 friends, in %?
    right: 25
    reply: 20 + 5 = 25.
    slips:
    - t: 20
      note: Add the 5% that were in the wrong line.
    - t: 30
      note: Only 5% move.
  prompt: An AI wrote down the chances for how many friends a user invites.
  reference_answer: A count is a whole number. The 5% belong to 2 friends, so that’s 25%.
  difficulty: 3
  case_of: the-line-that-cant-be
- key: the-line-that-cant-be-3
  concept: random-variable
  kind: check
  dimension: application
  format: steps
  code:
  - 0 seeds    10%
  - 1 seed     30%
  - 2 seeds    55%
  - 3 seeds     5%
  solved:
  - 'Check each line alone: can this value happen, and is it a chance?'
  - 'Then check them together: they have to add up to 100%.'
  - 'Smaller case: “0: 60%, 1: 50%, 2: −10%” adds up to 100%, and still no chance is below 0.'
  parts:
  - kind: line
    ask: Tap the line that can’t be true.
    right: 4
    miss: The lines add up to 100%. Count the seeds.
    reply: Three out of two.
    isLog: true
  - kind: choice
    ask: Why not?
    right:
    - Only two seeds were planted
    wrong:
    - t: 5% is too small for a chance
      note: Small chances are fine.
    - t: Three seeds are less likely than that
      note: How likely is it that three out of two sprout?
    reply: The value has to be one that can happen.
  - kind: number
    ask: The 5% really belong to 2 seeds. Chance of 2 seeds, in %?
    right: 60
    reply: 55 + 5 = 60.
    slips:
    - t: 55
      note: Add the 5% that were in the wrong line.
    - t: 65
      note: Only 5% move.
  prompt: An AI wrote down the chances for how many of 2 seeds sprout.
  reference_answer: 'Only 0, 1 and 2 can happen. The 5% belong to 2 seeds: 60%.'
  difficulty: 3
  case_of: the-line-that-cant-be
- key: variable-recall-1
  concept: random-variable
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  text: That adds up to {{105%}}. Something always happens, so all chances together have to be {{100%}}. One of
    them is {{wrong}}.
  decoys:
  - 95%
  - 50%
  - missing
  prompt: 'A friend says: “A dice shows 1, 2 or 3 with 20% each, and 4, 5 or 6 with 15% each.” Finish your answer.'
  reference_answer: 3 × 20 + 3 × 15 = 105%, and all chances together have to be 100%.
  difficulty: 1
- key: variable-recall-2
  concept: random-variable
  kind: end_check
  stage: recall
  dimension: recall
  format: numeric
  answer: 10
  tolerance: 0
  unit: '%'
  prompt: A bus is 0, 1 or 2 minutes late, and nothing else happens. 0 has a chance of 70%, 1 has 20%. What’s the
    chance of 2, in %?
  reference_answer: 100 − 70 − 20 = 10.
  difficulty: 1
- key: variable-apply-1
  concept: random-variable
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 55
  tolerance: 0
  unit: '%'
  prompt: A shop sells 0 to 3 cakes an hour, with chances of 15%, 40%, 30% and 15%. What’s the chance of fewer than
    2, in %?
  reference_answer: '0 or 1: 15 + 40 = 55%.'
  difficulty: 2
- key: variable-apply-2
  concept: random-variable
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 50
  tolerance: 0
  unit: '%'
  prompt: A player hits each free throw with a chance of 50%, separately. Out of two throws, what’s the chance of
    exactly one hit, in %?
  reference_answer: '0 hits: 25%. 2 hits: 25%. What’s left for one hit is 50%.'
  difficulty: 2
- key: variable-distinguish-1
  concept: random-variable
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  groups:
    Possible:
    - '0: 90%, 1: 10%'
    - '0: 0%, 1: 100%'
    Impossible:
    - '0: 60%, 1: 60%'
    - '0: 110%, 1: −10%'
  replies:
  - piece: '0: 0%, 1: 100%'
    note: There’s exactly one call, every hour. Dull, but possible.
  - piece: '0: 110%, 1: −10%'
    note: It adds up to 100%, but no chance lies above 100% or below 0%.
  prompt: Chances for the number of calls in an hour. Which tables are possible?
  reference_answer: A possible table has chances from 0% to 100% that add up to 100%.
  difficulty: 3
- key: variable-transfer-1
  concept: random-variable
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  options:
  - text: How many children forget theirs
    correct: true
  - text: How many children are in the class
    note: You can count them. Luck has no say.
  - text: How many umbrellas fit into your bag
    note: That’s fixed. It limits you, but it isn’t luck.
  prompt: You plan how many umbrellas to pack for a class trip. Which number do you need the chances of?
  reference_answer: You need the thing that luck decides and your plan depends on.
  difficulty: 3
- key: variable-connect-1
  concept: random-variable
  kind: end_check
  stage: connect
  dimension: synthesis
  format: fix
  code: true
  lines:
  - chances = [20, 40, 30, 10]
  - two_or_more = chances[2]
  - print(two_or_more)
  wrong: 1
  fix: two_or_more = sum(chances[2:])
  decoys:
  - two_or_more = sum(chances[:2])
  - two_or_more = sum(chances[3:])
  replies:
  - piece: two_or_more = sum(chances[:2])
    note: 'That’s 0 and 1: everything before place 2.'
  prompt: chances lists how likely 0, 1, 2 and 3 plants are. The code should print the chance of 2 or more, which
    is 40. Fix the wrong line.
  reference_answer: 'Places 2 and 3 of the list belong to 2 and 3 plants: 30 + 10 = 40.'
  difficulty: 3
---

## A number that luck picks {#part-1}
<!-- locator: Idea 1 -->
<!-- concept: random-variable -->
<!-- short -->

Your friend runs **Sprout**, an app that reminds people to water their plants. She wants to know how many free pots to order.

<!-- figure: 1 -->

### Let them in
<!-- figure: 2 -->

### What holds still
<!-- figure: 3 -->

<!-- task: the-missing-chance -->

<!-- task: two-tries -->

<!-- task: does-luck-pick-it -->

## Can this table be true? {#part-2}
<!-- locator: Idea 2 -->
<!-- concept: random-variable -->
<!-- short -->

### Counted in May
<!-- figure: 4 -->

### Check the AI’s table
<!-- task: the-line-that-cant-be -->

### Tell a friend
You can’t call the next number. You can say which ones are possible and how often each comes up. All together, that’s 100%.

Next puzzle: a prize of $20 comes up 1 time in 10. What is **one ticket** worth?

## A number that luck picks {#full-1}
<!-- locator: Full text -->

Some things are decided by luck and come out as a number: how many plants a new user adds, how many minutes you wait, how many heads ten coins show. Such a number is called a **random variable**.

You can’t know it beforehand, but you can describe it. List every value it can take, and the chance of each. Such a list is called its **distribution**.

Two checks tell you whether a list can be true. Each chance lies between 0% and 100%. And all of them together make exactly 100%, because something always happens.

To get the chance of “2 or more”, add the chances of 2, 3 and everything above. One user can’t add two different numbers, so nothing is counted twice.

## Where it stops working {#full-2}
<!-- locator: Full text -->

A list of chances describes the crowd it came from. Count in May, and you learn about May. If people act differently in winter, the list is wrong in winter, although nobody made a mistake.

It also says nothing about one single case. If 50% of users add one plant, the next one may still add three.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Random variables](https://openstax.org/books/introductory-statistics-2e/pages/4-introduction) in Introductory Statistics 2e by OpenStax, a free textbook.
