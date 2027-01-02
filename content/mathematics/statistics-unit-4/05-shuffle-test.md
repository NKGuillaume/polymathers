---
slug: shuffle-test
title: The shuffle test
objectives:
- Build a chance test with a hat and some paper
- Say when you may shuffle
concepts:
- shuffle-test
exercises:
- key: deal-them-out
  concept: shuffle-test
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - What if the labels A and B meant nothing?
  - Then every way to deal out the numbers is equally likely. Count the ways that come out at least as far apart.
  - 'Smaller case: 1, 2 and 8, 9. 4 numbers in two pairs: 6 ways, and only 1 puts 8 and 9 in B. About 17%.'
  parts:
  - kind: number
    ask: How far is B’s average ahead of A’s?
    right: 6
    reply: 10 − 4 = 6.
    slips:
    - t: 12
      note: That’s the sums. Take averages of 2.
  - kind: number
    ask: In how many of the 6 ways is B at least that far ahead?
    right: 1
    reply: B has the 2 largest numbers. No other way gives B more.
    slips:
    - t: 0
      note: The way it really came out counts, too.
    - t: 2
      note: With the groups the other way round, A is ahead.
  - kind: number
    ask: So luck alone does it in how many % of cases? Round to one decimal.
    right: 16.7
    reply: 1 ÷ 6 = 16.7%.
    slips:
    - t: 1
      note: That’s the number of ways. Divide by 6.
  prompt: 'Minutes two plants stayed wet. Group A: 3, 5. Group B: 9, 11. If the group made no difference, the same
    4 numbers could have landed in any two groups of 2. There are 6 ways to deal them out.'
  reference_answer: B is ahead by 6. Only 1 of 6 ways does that, 16.7%.
  difficulty: 2
- key: deal-them-out-2
  concept: shuffle-test
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - What if the labels A and B meant nothing?
  - Then every way to deal out the numbers is equally likely. Count the ways that come out at least as far apart.
  - 'Smaller case: 1, 2 and 8, 9. 4 numbers in two pairs: 6 ways, and only 1 puts 8 and 9 in B. About 17%.'
  parts:
  - kind: number
    ask: How far is B’s average ahead of A’s?
    right: 6
    reply: 11 − 5 = 6.
    slips:
    - t: 18
      note: That’s the sums. Take averages of 3.
  - kind: number
    ask: In how many of the 20 ways is B at least that far ahead?
    right: 1
    reply: B has the 3 largest numbers. No other way gives B more.
    slips:
    - t: 0
      note: The way it really came out counts, too.
    - t: 2
      note: With the groups the other way round, A is ahead.
  - kind: number
    ask: So luck alone does it in how many % of cases? Round to one decimal.
    right: 5
    reply: 1 ÷ 20 = 5%.
    slips:
    - t: 1
      note: That’s the number of ways. Divide by 20.
  prompt: 'Growth of six plants in cm. Group A: 4, 5, 6. Group B: 9, 10, 14. If the group made no difference, the
    same 6 numbers could have landed in any two groups of 3. There are 20 ways to deal them out.'
  reference_answer: B is ahead by 6. Only 1 of 20 ways does that, 5%.
  difficulty: 2
  case_of: deal-them-out
- key: deal-them-out-3
  concept: shuffle-test
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - What if the labels A and B meant nothing?
  - Then every way to deal out the numbers is equally likely. Count the ways that come out at least as far apart.
  - 'Smaller case: 1, 2 and 8, 9. 4 numbers in two pairs: 6 ways, and only 1 puts 8 and 9 in B. About 17%.'
  parts:
  - kind: number
    ask: How far is B’s average ahead of A’s?
    right: 4
    reply: 6 − 2 = 4.
    slips:
    - t: 16
      note: That’s the sums. Take averages of 4.
  - kind: number
    ask: In how many of the 70 ways is B at least that far ahead?
    right: 1
    reply: B has the 4 largest numbers. No other way gives B more.
    slips:
    - t: 0
      note: The way it really came out counts, too.
    - t: 2
      note: With the groups the other way round, A is ahead.
  - kind: number
    ask: So luck alone does it in how many % of cases? Round to one decimal.
    right: 1.4
    reply: 1 ÷ 70 = 1.4%.
    slips:
    - t: 1
      note: That’s the number of ways. Divide by 70.
  prompt: 'Points of eight players. Group A: 1, 2, 2, 3. Group B: 5, 6, 6, 7. If the group made no difference, the
    same 8 numbers could have landed in any two groups of 4. There are 70 ways to deal them out.'
  reference_answer: B is ahead by 4. Only 1 of 70 ways does that, 1.4%.
  difficulty: 2
  case_of: deal-them-out
- key: count-the-shuffles
  concept: shuffle-test
  kind: check
  dimension: application
  format: steps
  solved:
  - Shuffled labels mean nothing. So what they do is luck.
  - Count the shuffles that are at least as far apart as the real groups. Compare with your rule.
  - 'Smaller case: 100 shuffles, 20 at least that far apart: 20%. Luck does that easily.'
  parts:
  - kind: number
    ask: How often does shuffling alone do that, in %?
    right: 1.2
    reply: 12 of 1,000 is 1.2%.
    slips:
    - t: 12
      note: That’s the count. Divide by all shuffles.
  - kind: choice
    ask: 'You had agreed on: below 5% counts as more than luck. So?'
    right:
    - More than luck
    wrong:
    - t: Just luck
      note: Luck does it in 1.2% of cases. That’s below 5%.
    - t: The second one doubles the growth
      note: The test doesn’t say how much it does.
    reply: 1.2% is below 5%.
  - kind: choice
    ask: What was it that you shuffled?
    right:
    - Who belongs to which group
    wrong:
    - t: The measured numbers themselves, to new values
      note: The numbers stay as they are. Only their labels move.
    - t: The order of the days
      note: Days play no role here.
    reply: The numbers stay. Only the labels are dealt out again.
  prompt: Two fertilizers. The groups are 4 cm apart. You shuffle the labels 1,000 times. In 12 shuffles, the difference
    is at least that large.
  reference_answer: 12 of 1,000 is 1.2%.
  difficulty: 3
- key: count-the-shuffles-2
  concept: shuffle-test
  kind: check
  dimension: application
  format: steps
  solved:
  - Shuffled labels mean nothing. So what they do is luck.
  - Count the shuffles that are at least as far apart as the real groups. Compare with your rule.
  - 'Smaller case: 100 shuffles, 20 at least that far apart: 20%. Luck does that easily.'
  parts:
  - kind: number
    ask: How often does shuffling alone do that, in %?
    right: 23
    reply: 460 of 2,000 is 23%.
    slips:
    - t: 460
      note: That’s the count. Divide by all shuffles.
  - kind: choice
    ask: 'You had agreed on: below 5% counts as more than luck. So?'
    right:
    - Luck can do that
    wrong:
    - t: More than luck
      note: Luck does it in nearly every fourth shuffle.
    - t: Both playlists are equal
      note: You didn’t show that. You just can’t rule out luck.
    reply: 23% is far above 5%.
  - kind: choice
    ask: What was it that you shuffled?
    right:
    - Who belongs to which group
    wrong:
    - t: The measured numbers themselves, to new values
      note: The numbers stay as they are. Only their labels move.
    - t: The order of the days
      note: Days play no role here.
    reply: The numbers stay. Only the labels are dealt out again.
  prompt: Two playlists for a run. The groups are 2 minutes apart. You shuffle the labels 2,000 times. In 460 shuffles,
    the difference is at least that large.
  reference_answer: 460 of 2,000 is 23%.
  difficulty: 3
  case_of: count-the-shuffles
- key: count-the-shuffles-3
  concept: shuffle-test
  kind: check
  dimension: application
  format: steps
  solved:
  - Shuffled labels mean nothing. So what they do is luck.
  - Count the shuffles that are at least as far apart as the real groups. Compare with your rule.
  - 'Smaller case: 100 shuffles, 20 at least that far apart: 20%. Luck does that easily.'
  parts:
  - kind: number
    ask: How often does shuffling alone do that, in %?
    right: 3
    reply: 150 of 5,000 is 3%.
    slips:
    - t: 150
      note: That’s the count. Divide by all shuffles.
  - kind: choice
    ask: 'You had agreed on: below 5% counts as more than luck. So?'
    right:
    - More than luck
    wrong:
    - t: Just luck
      note: 3% is below the 5% you agreed on.
    - t: It’s certain now
      note: Luck still does it in 3 of 100 cases.
    reply: 3% is below 5%.
  - kind: choice
    ask: What was it that you shuffled?
    right:
    - Who belongs to which group
    wrong:
    - t: The measured numbers themselves, to new values
      note: The numbers stay as they are. Only their labels move.
    - t: The order of the days
      note: Days play no role here.
    reply: The numbers stay. Only the labels are dealt out again.
  prompt: Two ways to learn words. The groups are 6 words apart. You shuffle the labels 5,000 times. In 150 shuffles,
    the difference is at least that large.
  reference_answer: 150 of 5,000 is 3%.
  difficulty: 3
  case_of: count-the-shuffles
- key: may-you-shuffle
  concept: shuffle-test
  kind: check
  dimension: application
  format: sort
  groups:
    Labels can be swapped:
    - 'A coin decides for each user: page A or B'
    They can’t:
    - A is this year, B is last year
    - A is who signed up, B is who didn’t
  replies:
  - piece: A is this year, B is last year
    note: No user of today could have been a user of last year. And much else has changed.
  prompt: You want to shuffle the labels “A” and “B” among all. If the change did nothing, could any person or plant
    just as well have had the other label?
  reference_answer: If chance gave out the labels one by one, you may shuffle them one by one. If not, other reasons
    are mixed in.
  difficulty: 2
- key: may-you-shuffle-2
  concept: shuffle-test
  kind: check
  dimension: application
  format: sort
  groups:
    Labels can be swapped:
    - 'Lots decide for each pot: soil A or B'
    They can’t:
    - A is the sunny shelf, B the dark one
    - A is the roses, B the cactuses
  replies:
  - piece: A is the sunny shelf, B the dark one
    note: If they differ, was it the soil or the sun?
  prompt: You want to shuffle the labels “A” and “B” among all. If the change did nothing, could any person or plant
    just as well have had the other label?
  reference_answer: If chance gave out the labels one by one, you may shuffle them one by one. If not, other reasons
    are mixed in.
  difficulty: 2
  case_of: may-you-shuffle
- key: may-you-shuffle-3
  concept: shuffle-test
  kind: check
  dimension: application
  format: sort
  groups:
    Labels can be swapped:
    - 'Each patient draws a card: pill A or B'
    They can’t:
    - Patients choose A or B themselves
    - The sickest ones get A
  replies:
  - piece: Patients choose A or B themselves
    note: Whoever chooses A may be different from the start.
  prompt: You want to shuffle the labels “A” and “B” among all. If the change did nothing, could any person or plant
    just as well have had the other label?
  reference_answer: If chance gave out the labels one by one, you may shuffle them one by one. If not, other reasons
    are mixed in.
  difficulty: 2
  case_of: may-you-shuffle
- key: shuffle-in-code
  concept: shuffle-test
  kind: check
  dimension: application
  format: steps
  code:
  - gaps = [1, -2, 3, 0, 2, 4, -1, 1]
  - real = 3
  - hits = [g > real for g in gaps]
  - 'print(sum(hits) / 8)   # 0.125'
  solved:
  - Work the right answer out by hand first.
  - Say what each name holds, and in which unit.
  - Follow the numbers line by line until they part.
  - 'Smaller case: gaps 0, 2, 5 and real 2. At least as far apart: the 2 and the 5, so 2 of 3.'
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 3
    miss: A shuffle came out at exactly 3. Does it count?
    reply: Line 3 leaves it out.
  - kind: fix
    ask: Fix it.
    text: hits = [g {{>=}} real for g in gaps]
    tiles:
    - t: <
      note: That counts the smaller ones.
    - t: ==
      note: 4 counts as well. It’s even further apart.
    reply: '3 and 4 count: 2 of 8.'
    typed:
    - hits = [real <= g for g in gaps]
    slips:
    - t: hits = [g > 1 for g in gaps]
      note: That counts the 2 as well.
  - kind: choice
    ask: Why does the 3 count?
    right:
    - Luck did as much as you saw
    wrong:
    - t: Because 3 is a whole number
      note: That doesn’t matter.
    - t: So that the result gets smaller
      note: It gets larger, and that’s the honest way.
    reply: You ask how often luck does at least this much.
  prompt: gaps holds the difference in 8 shuffles. The real groups are 3 apart. The code should print the share
    of shuffles that are at least as far apart.
  reference_answer: '“At least as far apart” includes exactly as far: >=.'
  difficulty: 2
- key: shuffle-in-code-2
  concept: shuffle-test
  kind: check
  dimension: application
  format: steps
  code:
  - mixed = [9, 4, 6, 5]
  - a = mixed[:2]
  - b = mixed[:2]
  - 'print((sum(b) - sum(a)) / 2)  # 0.0'
  solved:
  - Work the right answer out by hand first.
  - Say what each name holds, and in which unit.
  - Follow the numbers line by line until they part.
  - 'Smaller case: gaps 0, 2, 5 and real 2. At least as far apart: the 2 and the 5, so 2 of 3.'
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 3
    miss: Can both groups get the same two numbers?
    reply: Line 3 takes the first two again.
  - kind: fix
    ask: Fix it.
    text: b = mixed[{{2:}}]
    tiles:
    - t: :4
      note: That gives B all four.
    - t: '1:3'
      note: Then one number is in both groups.
    reply: 'A gets 9 and 4, B gets 6 and 5: 5.5 − 6.5 = −1.'
    typed:
    - b = mixed[-2:]
    slips:
    - t: b = mixed[1:3]
      note: Then the 4 is in both groups.
  - kind: choice
    ask: How often do you have to do this?
    right:
    - A few thousand times
    wrong:
    - t: Once, one shuffle is enough
      note: One shuffle shows one thing that luck can do.
    - t: Until B is ahead
      note: Then you’d only be looking for what you want.
    reply: You need to see how often luck goes how far.
  prompt: 'The code should deal out the labels again: 2 numbers for A, the rest for B. It should print B’s lead
    after the shuffle.'
  reference_answer: 'Each number goes into exactly one group: the rest goes to B.'
  difficulty: 2
  case_of: shuffle-in-code
- key: shuffle-in-code-3
  concept: shuffle-test
  kind: check
  dimension: application
  format: steps
  code:
  - shuffles, hits = 1000, 9
  - share = hits / shuffles
  - 'print(f''{share:.1%}'')   # 0.9%'
  solved:
  - Work the right answer out by hand first.
  - Say what each name holds, and in which unit.
  - Follow the numbers line by line until they part.
  - 'Smaller case: gaps 0, 2, 5 and real 2. At least as far apart: the 2 and the 5, so 2 of 3.'
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 0
    miss: Work it out by hand and compare. Sometimes the code is right.
    reply: Nothing’s wrong here.
  - kind: choice
    ask: How do you know it’s fine?
    right:
    - The real result is the yardstick
    wrong:
    - t: The code ran without an error
      note: Broken code often runs without one too.
    - t: The real result was lost
      note: It’s still there. Every shuffle is compared with it.
    reply: Shuffling works on a copy. The real difference stays.
  prompt: 'Labels were shuffled 1,000 times, and 9 shuffles were at least as far apart as the real groups. A tester
    says: “You shuffled the real result away!”'
  reference_answer: 0.9% of shuffles go as far as the real groups. So luck alone rarely does it.
  difficulty: 2
  case_of: shuffle-in-code
- key: shuffle-recall-1
  concept: shuffle-test
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  text: If the change did {{nothing}}, the labels mean nothing. So I {{mix}} them, and see how far apart {{luck}}
    puts the groups.
  decoys:
  - much
  - sort
  - the change
  prompt: “Why do you mix up the groups? Now everything’s lost!” Finish your answer.
  reference_answer: Shuffled labels show what luck alone does.
  difficulty: 1
- key: shuffle-recall-2
  concept: shuffle-test
  kind: end_check
  stage: recall
  dimension: recall
  format: order
  items:
  - Note how far apart the real groups are
  - Put all the numbers into one hat
  - Deal them out to two groups, many times
  - Count how often they’re as far apart
  prompt: Put the shuffle test in order.
  reference_answer: Real difference first, then shuffle, then compare.
  difficulty: 2
- key: shuffle-apply-1
  concept: shuffle-test
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 1.5
  tolerance: 0
  unit: '%'
  prompt: You shuffled 4,000 times, and 60 shuffles went at least as far as the real groups. What’s that in %?
  reference_answer: 60 ÷ 4,000.
  difficulty: 2
- key: shuffle-apply-2
  concept: shuffle-test
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 0
  tolerance: 0
  unit: ''
  prompt: Numbers 2 and 4 in A, 7 and 9 in B. Shuffled, A gets 2 and 9, B gets 4 and 7. How far is B ahead now?
  reference_answer: 5.5 and 5.5.
  difficulty: 2
- key: shuffle-distinguish-1
  concept: shuffle-test
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  groups:
    Shuffle labels:
    - Could luck have made this difference?
    Redraw your sample:
    - How far off could my average be?
    - What range goes next to my median?
  replies:
  - piece: How far off could my average be?
    note: There’s only one group, so there are no labels to shuffle.
  prompt: Shuffling labels or redrawing with putting back? What answers which question?
  reference_answer: Shuffling imitates “nothing’s going on”. Redrawing imitates new samples.
  difficulty: 3
- key: shuffle-transfer-1
  concept: shuffle-test
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  options:
  - text: Shuffle the weekdays and compare Mondays
    correct: true
  - text: Listen carefully on the next few Mondays
    note: One Monday tells you nothing about luck.
  - text: Count the sad songs on Mondays
    note: And compare with what? You need to see what luck does.
  prompt: Somebody claims that your playlist puts sad songs on Mondays. How do you test that with your list of plays?
  reference_answer: If weekdays don’t matter, you can shuffle them.
  difficulty: 3
- key: shuffle-connect-1
  concept: shuffle-test
  kind: end_check
  stage: connect
  dimension: synthesis
  format: fix
  code: true
  lines:
  - gaps = [5, -4, 1, 4, 0, -2]
  - real = 4
  - hits = [g >= real for g in gaps]
  - print(sum(hits))
  wrong: 2
  fix: hits = [abs(g) >= 4 for g in gaps]
  decoys:
  - hits = [g <= real for g in gaps]
  - hits = [g != 0 for g in gaps]
  replies:
  - piece: hits = [g <= real for g in gaps]
    note: That also counts all the small ones.
  prompt: 'The code should print how often a shuffle goes at least as far as the real difference, in either direction:
    3. Fix the wrong line.'
  reference_answer: 'Either direction means: drop the sign.'
  difficulty: 3
---

## Scissors and a hat {#part-1}
<!-- locator: Idea 1 -->
<!-- concept: shuffle-test -->
<!-- short -->

A coin decided: eight people got the old sign-up, eight the new one. Old: 14 minutes on average. New: 11. Luck?

Write the 16 times on paper, put them into a hat, and deal out two new groups.

<!-- figure: 1 -->

### What the hat says
<!-- figure: 2 -->

<!-- task: deal-them-out -->

<!-- task: count-the-shuffles -->

## May you shuffle? {#part-2}
<!-- locator: Idea 2 -->
<!-- concept: shuffle-test -->
<!-- short -->

<!-- task: may-you-shuffle -->

<!-- task: shuffle-in-code -->

### Tell a friend
If the change did nothing, the labels are only names. Mix them up a thousand times, and you’ll **see** what luck can do. You need no formula.

Next puzzle: “p = 0.03”. Everybody nods. Nearly everybody reads it **wrong**.

## A test you can build yourself {#full-1}
<!-- locator: Full text -->

Eight people tried the old sign-up, eight the new one. On average, the new one was 3 minutes faster. Is that the new sign-up, or did the quick people happen to land in that group?

Assume the sign-up made no difference. Then each person would have taken just as long with the other one, and the labels “old” and “new” are only names. So you may deal them out again. Put all 16 times into a hat, draw two groups of eight, and take the difference. Do it thousands of times.

Now you see what luck alone does. Most shuffles end near zero. Only about 1 in 100 reaches 3 minutes. So luck is a poor explanation.

This works for averages, medians, shares, or whatever you want to compare. Many formulas in textbooks are shortcuts for this, from a time without computers.

## Where it stops working {#full-2}
<!-- locator: Full text -->

You may shuffle only if chance gave out the labels. If people chose the new sign-up themselves, quick people may have chosen it. Then the groups differed from the start, and the test can’t tell you why.

If somebody appears in both groups, such as before and after, don’t shuffle among all. Swap “before” and “after” within each person.

And with very few numbers, there are too few ways. With 3 and 3 there are 20, so luck always gets at least 5%.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [There is only one test](https://allendowney.blogspot.com/2011/05/there-is-only-one-test.html) by Allen Downey, on why all tests share this idea.
