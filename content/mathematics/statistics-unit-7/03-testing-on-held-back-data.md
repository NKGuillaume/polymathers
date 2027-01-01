---
slug: testing-on-held-back-data
title: Testing on held-back data
objectives:
- Split data so that the test stays honest
- Say how much a test score swings
concepts:
- held-out-testing
exercises:
- key: the-leak
  concept: held-out-testing
  kind: check
  dimension: application
  format: steps
  code:
  - 1  collect 1,000 sign-ups
  - 2  train on all 1,000
  - 3  pick 200 of them as a test
  - '4  test on these 200: 98%'
  solved:
  - Which step lets the model see the test before the test?
  - Put the test data away first. Take it out once, at the very end.
  - 'Smaller case: a teacher hands out the exam for practice, and then gives the same one.'
  parts:
  - kind: line
    ask: Where does the test data leak out?
    right: 2
    miss: What has the model already seen by then? Go one step further back, or forward.
    reply: It has already seen all 200.
    isLog: true
  - kind: fix
    ask: Your change.
    text: 2  train on {{800, and lock away 200}}
    tiles:
    - t: all 1,000, but twice
      note: Then it knows the test even better.
    - t: 200, and test on the same 200
      note: Again it knows the answers.
    reply: What it’s tested on, it has never seen.
    typed: []
    slips: []
  - kind: order
    ask: Put the clean way in order.
    right:
    - Collect 1,000 sign-ups
    - Lock away 200 by lots
    - Train on the other 800
    - Test once on the 200
    wrong: []
    slips: []
    reply: Lock away, train, test.
  prompt: 'The team says: “98% right on the test!” Look at how they did it.'
  reference_answer: The test data were part of the training. Lock them away first.
  difficulty: 3
- key: the-leak-2
  concept: held-out-testing
  kind: check
  dimension: application
  format: steps
  code:
  - 1  lock away 300 of 1,500
  - 2  train on the other 1,200
  - '3  look at the 300: off by $30,000'
  - 4  change it until they fit
  - '5  report: off by only $9,000'
  solved:
  - Which step lets the model see the test before the test?
  - Put the test data away first. Take it out once, at the very end.
  - 'Smaller case: you take the same driving test again and again until you know every corner. Can you drive?'
  parts:
  - kind: line
    ask: Where does the test data leak out?
    right: 4
    miss: Locking away and looking once is right. Where do they start to adjust to it?
    reply: Now it has learned the test, too.
    isLog: true
  - kind: fix
    ask: Your change.
    text: 4  change it with {{part of the 1,200 only}}
    tiles:
    - t: only half of the 300
      note: That half is then no longer a test.
    - t: the 300, but secretly
      note: The result stays just as wrong.
    reply: Practice on your own pile, not on the test.
    typed: []
    slips: []
  - kind: order
    ask: Put the clean way in order.
    right:
    - Lock away 300
    - 'Split 1,200: learn and try out'
    - Change it until the try-outs look good
    - Test once on the 300
    wrong: []
    slips: []
    reply: Lock away, try out, test once.
  prompt: A model for prices of apartments looks great on the test. Look at how they did it.
  reference_answer: They adjusted the model to the test. That’s training, by hand.
  difficulty: 3
  case_of: the-leak
- key: the-leak-3
  concept: held-out-testing
  kind: check
  dimension: application
  format: steps
  code:
  - 1  50 cats, 20 pictures each
  - '2  lots: 200 pictures as a test'
  - 3  train on the other 800
  - '4  test: 99% right'
  solved:
  - Which step lets the model see the test before the test?
  - Put the test data away first. Take it out once, at the very end.
  - 'Smaller case: you know your friend’s handwriting. Can you read a stranger’s?'
  parts:
  - kind: line
    ask: Where does the test data leak out?
    right: 2
    miss: Fine in itself. But where do the same cats end up on both sides?
    reply: The same cats are on both sides.
    isLog: true
  - kind: fix
    ask: Your change.
    text: '2  lots: {{10 cats with all their pictures}} as a test'
    tiles:
    - t: 400 pictures
      note: Still the same cats on both sides.
    - t: the 200 clearest pictures
      note: Easy pictures, and the same cats.
    reply: Now it meets cats it has never seen.
    typed: []
    slips: []
  - kind: order
    ask: Put the clean way in order.
    right:
    - Draw lots for 10 of the 50 cats
    - Lock away all their pictures
    - Train with the other 40 cats
    - Test once on the 10 cats
    wrong: []
    slips: []
    reply: Cats first, then pictures.
  prompt: A model is meant to tell a cat’s illness from pictures. Look at how they did it.
  reference_answer: It may simply recognize the cat. Test on cats it has never seen.
  difficulty: 3
  case_of: the-leak
- key: how-to-split
  concept: held-out-testing
  kind: check
  dimension: application
  format: sort
  groups:
    'By date: newest in the test':
    - Forecast next week’s sign-ups
    By lots:
    - Sort single, unrelated emails
  replies:
  - piece: Forecast next week’s sign-ups
    note: With lots, it would know Thursday and have to guess Wednesday.
  prompt: How do you choose the test data?
  reference_answer: The test should be like the real use. For tomorrow, test on the **newest**. For new people,
    keep each **person** on one side.
  difficulty: 2
- key: how-to-split-2
  concept: held-out-testing
  kind: check
  dimension: application
  format: sort
  groups:
    'By person: all of theirs on one side':
    - Ten heart recordings each from 90 people
    By lots:
    - One photo each of 5,000 leaves
  replies:
  - piece: Ten heart recordings each from 90 people
    note: With lots, it recognizes the person.
  prompt: How do you choose the test data?
  reference_answer: The test should be like the real use. For tomorrow, test on the **newest**. For new people,
    keep each **person** on one side.
  difficulty: 2
  case_of: how-to-split
- key: how-to-split-3
  concept: held-out-testing
  kind: check
  dimension: application
  format: sort
  groups:
    'By date: newest in the test':
    - Bread sold tomorrow
    'By person: all of theirs on one side':
    - Essays, several per pupil, for new pupils
    By lots:
    - One form each from 3,000 people
  replies:
  - piece: Bread sold tomorrow
    note: You don’t know the future in real life either.
  prompt: How do you choose the test data?
  reference_answer: The test should be like the real use. For tomorrow, test on the **newest**. For new people,
    keep each **person** on one side.
  difficulty: 2
  case_of: how-to-split
- key: how-sure-is-the-score
  concept: held-out-testing
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - A test is a sample. So its score swings, like any share.
  - Root of the number of cases, then 100 divided by that.
  - 'Smaller case: 25 cases: root 5, so give or take 20 points.'
  parts:
  - kind: number
    ask: What share is right, in %?
    right: 80
    reply: 80 of 100 is 80%.
    slips: []
  - kind: number
    ask: Give or take how many points?
    right: 10
    reply: 100 ÷ √100 = 100 ÷ 10 = 10.
    slips:
    - t: 100
      note: First take the root.
  - kind: choice
    ask: Another model gets 84% on test data of the same size. Is it better?
    right:
    - Can’t tell, 4 is within the swing
    wrong:
    - t: Yes, since 84 is more than 80
      note: Both swing by about 10 points.
    - t: No, both are exactly equal
      note: You don’t know that either.
    reply: With 100 cases, 4 points are nothing.
  prompt: A model is right in 80 of 100 test cases. Give or take 100 ÷ √n points.
  reference_answer: 80 of 100 is 80%. 100 ÷ √100 = 10, so 70% to 90%.
  difficulty: 3
- key: how-sure-is-the-score-2
  concept: held-out-testing
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - A test is a sample. So its score swings, like any share.
  - Root of the number of cases, then 100 divided by that.
  - 'Smaller case: 25 cases: root 5, so give or take 20 points.'
  parts:
  - kind: number
    ask: What share is right, in %?
    right: 90
    reply: 360 of 400 is 90%.
    slips:
    - t: 360
      note: That’s the count.
  - kind: number
    ask: Give or take how many points?
    right: 5
    reply: 100 ÷ √400 = 100 ÷ 20 = 5.
    slips:
    - t: 400
      note: First take the root.
    - t: 20
      note: That’s the root. Divide 100 by it.
  - kind: choice
    ask: Another model gets 70% on test data of the same size. Is it better?
    right:
    - No, 70 is clearly worse
    wrong:
    - t: Can’t tell, tests always swing
      note: By about 5 points. Here it’s 20.
    - t: Yes, it has more room to improve
      note: You need one that’s good now.
    reply: 20 points are far more than 5.
  prompt: A model is right in 360 of 400 test cases. Give or take 100 ÷ √n points.
  reference_answer: 360 of 400 is 90%. 100 ÷ √400 = 5, so 85% to 95%.
  difficulty: 3
  case_of: how-sure-is-the-score
- key: how-sure-is-the-score-3
  concept: held-out-testing
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - A test is a sample. So its score swings, like any share.
  - Root of the number of cases, then 100 divided by that.
  - 'Smaller case: 25 cases: root 5, so give or take 20 points.'
  parts:
  - kind: number
    ask: What share is right, in %?
    right: 60
    reply: 1500 of 2500 is 60%.
    slips:
    - t: 1500
      note: That’s the count.
  - kind: number
    ask: Give or take how many points?
    right: 2
    reply: 100 ÷ √2500 = 100 ÷ 50 = 2.
    slips:
    - t: 2500
      note: First take the root.
    - t: 50
      note: That’s the root. Divide 100 by it.
  - kind: choice
    ask: Another model gets 61% on test data of the same size. Is it better?
    right:
    - Can’t tell, 1 is within the swing
    wrong:
    - t: Yes, with 2,500 cases each point counts
      note: Nearly. They still swing by 2.
    - t: No, 61 is clearly worse
      note: 61 is more than 60.
    reply: 1 point is less than the swing of 2.
  prompt: A model is right in 1,500 of 2,500 test cases. Give or take 100 ÷ √n points.
  reference_answer: 1500 of 2500 is 60%. 100 ÷ √2500 = 2, so 58% to 62%.
  difficulty: 3
  case_of: how-sure-is-the-score
- key: best-of-many
  concept: held-out-testing
  kind: check
  dimension: application
  format: steps
  solved:
  - Many tries on the same test. What does luck do with that?
  - Whoever wins among many was also lucky. Luck doesn’t come along to new data.
  - 'Smaller case: 20 people guess ten coin tosses. The best gets 8. Would you hire them?'
  parts:
  - kind: number
    ask: How many get there, on average, if none of them can do anything?
    right: 2
    reply: 5% of 40 is 2.
    slips:
    - t: 5
      note: That’s the percentage.
    - t: 40
      note: That’s all of them.
  - kind: choice
    ask: The winner has 60%. What do you expect on data nobody has seen?
    right:
    - Less than 60%
    wrong:
    - t: Exactly 60%
      note: It was picked because it was also lucky.
    - t: More than 60%
      note: Why should it do better there?
    reply: Part of the 60% was luck.
  - kind: choice
    ask: How do you find out how good it really is?
    right:
    - One test on a third pile
    wrong:
    - t: Test it again on the same pile
      note: Same data, same luck.
    - t: Try out 40 more models
      note: Then luck gets 40 more chances.
    reply: Nobody has used that one yet.
  prompt: You try out 40 models on the **same** test. Luck alone gets a useless one above 58% in 5% of cases.
  reference_answer: 2 of 40 get there by luck alone. Check the winner on data nobody has used.
  difficulty: 3
- key: best-of-many-2
  concept: held-out-testing
  kind: check
  dimension: application
  format: steps
  solved:
  - Many tries on the same test. What does luck do with that?
  - Whoever wins among many was also lucky. Luck doesn’t come along to new data.
  - 'Smaller case: 20 people guess ten coin tosses. The best gets 8. Would you hire them?'
  parts:
  - kind: number
    ask: How many get there, on average, if none of them can do anything?
    right: 10
    reply: 5% of 200 is 10.
    slips:
    - t: 5
      note: That’s the percentage.
    - t: 200
      note: That’s all of them.
  - kind: choice
    ask: The winner has first place. What do you expect on data nobody has seen?
    right:
    - Usually a bit worse than now
    wrong:
    - t: Exactly the same
      note: First place among 200 also takes luck.
    - t: Usually quite a bit better than now
      note: Why should it?
    reply: First place is skill plus luck.
  - kind: choice
    ask: How do you find out how good it really is?
    right:
    - A final on secret data
    wrong:
    - t: Let all teams send in again
      note: Then they get even more tries.
    - t: Take the average of all teams
      note: That says nothing about the winner.
    reply: That’s why contests keep some data secret until the end.
  prompt: In a contest, 200 teams send in models. All are tested on the **same** data. Luck alone lifts a useless
    one above the limit in 5% of cases.
  reference_answer: 10 of 200 get there by luck alone. Check the winner on data nobody has used.
  difficulty: 3
  case_of: best-of-many
- key: best-of-many-3
  concept: held-out-testing
  kind: check
  dimension: application
  format: steps
  solved:
  - Many tries on the same test. What does luck do with that?
  - Whoever wins among many was also lucky. Luck doesn’t come along to new data.
  - 'Smaller case: 20 people guess ten coin tosses. The best gets 8. Would you hire them?'
  parts:
  - kind: number
    ask: How many get there, on average, if none of them can do anything?
    right: 5
    reply: 5% of 100 is 5.
    slips:
    - t: 100
      note: That’s all of them.
  - kind: choice
    ask: The winner has 91%. What do you expect on data nobody has seen?
    right:
    - Less than 91%
    wrong:
    - t: Exactly 91%
      note: It was the luckiest of 100, too.
    - t: More than 91%
      note: Why should it do better there?
    reply: The best of 100 was also lucky.
  - kind: choice
    ask: How do you find out how good it really is?
    right:
    - One test on fresh data
    wrong:
    - t: Let the AI explain it to you
      note: A nice explanation isn’t a test.
    - t: Take the second best
      note: It was picked in the same way.
    reply: Fresh data know nothing of the 100 tries.
  prompt: An AI tries 100 settings for your model, always on the **same** test. Luck alone makes 5% of useless ones
    look good.
  reference_answer: 5 of 100 get there by luck alone. Check the winner on data nobody has used.
  difficulty: 3
  case_of: best-of-many
- key: held-recall-1
  concept: held-out-testing
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  text: Lock some of them {{away}}. Train on the {{rest}}. Use the locked ones {{once}}, at the very end.
  decoys:
  - up front
  - test
  - daily
  prompt: You have 1,000 cases. What do you do before anything else?
  reference_answer: First lock away, then learn, then test once.
  difficulty: 1
- key: held-recall-2
  concept: held-out-testing
  kind: end_check
  stage: recall
  dimension: recall
  format: order
  items:
  - Split the data into three piles
  - Learn from the first pile
  - Choose the best on the second pile
  - Test once on the third pile
  prompt: 'Three piles: learning, trying out, final test. Put the work in order.'
  reference_answer: Split, learn, try out, test once.
  difficulty: 2
- key: held-apply-1
  concept: held-out-testing
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 5
  tolerance: 0
  unit: points
  prompt: A test has 400 cases. By how many points does a score swing, if it’s 100 ÷ √n?
  reference_answer: Root of 400 is 20.
  difficulty: 2
- key: held-apply-2
  concept: held-out-testing
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  options:
  - text: It knew what came after them
    correct: true
  - text: There were too few test days
    note: That may be, but something worse is going on.
  - text: Lots are never allowed
    note: For single, unrelated cases, they’re best.
  prompt: A model forecasts ice cream sales. The test days were drawn by lots from the whole summer. What’s wrong?
  reference_answer: It knew the days before and after.
  difficulty: 3
- key: held-distinguish-1
  concept: held-out-testing
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  groups:
    Clean:
    - Looked at once, after all choices
    Used up:
    - Picked the best of 30 models with it
    - Changed the model after seeing the result
  replies:
  - piece: Picked the best of 30 models with it
    note: Then it has helped to choose.
  prompt: Is the test still clean?
  reference_answer: It’s used up once it has influenced a choice.
  difficulty: 3
- key: held-transfer-1
  concept: held-out-testing
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  options:
  - text: Did it learn from these very questions?
    correct: true
  - text: How long did it take?
    note: That says nothing about what it can do.
  - text: Did it also get the long essays in it right?
    note: They’re online as well.
  prompt: An AI passes a famous law exam with top marks. The exam and its answers have been online for years. What
    do you ask?
  reference_answer: Perhaps it has read the answers.
  difficulty: 3
- key: held-connect-1
  concept: held-out-testing
  kind: end_check
  stage: connect
  dimension: synthesis
  format: fix
  code: true
  lines:
  - cases = list(range(10))
  - train = cases
  - test = cases[8:]
  - both = set(train) & set(test)
  - print(len(train), len(both))
  wrong: 1
  fix: train = cases[:8]
  decoys:
  - train = cases[2:]
  - train = cases[8:]
  replies:
  - piece: train = cases[8:]
    note: Those are the test cases.
  prompt: 'The code should train on the first 8 cases and test on the other 2. It should print: 8 0, where 0 is
    the number of cases on both sides. Fix the wrong line.'
  reference_answer: No case on both sides.
  difficulty: 3
---

## 98% right {#part-1}
<!-- locator: Idea 1 -->
<!-- concept: held-out-testing -->
<!-- short -->

Sounds great. But whom did they ask?

<!-- figure: 1 -->

<!-- figure: 2 -->

<!-- task: the-leak -->

<!-- task: how-to-split -->

## A test can wear out {#part-2}
<!-- locator: Idea 2 -->
<!-- concept: held-out-testing -->
<!-- short -->

<!-- task: how-sure-is-the-score -->

<!-- figure: 3 -->

<!-- task: best-of-many -->

### Tell a friend
Lock the test away **first**, and open it **once**. Every time you peek and change something, it’s worth a little less.

Next puzzle: a coin lands on heads 7 times out of 10. Of all the coins in the world, which one makes that **most likely**?

## New data from old {#full-1}
<!-- locator: Full text -->

A model got 98% right with 1,000 sign-ups. But it had learned from exactly those 1,000. Asked about 200 people it had never seen, it got 71%.

You don’t have to wait for tomorrow. Before learning, lock part of the data away, and test on that part at the end. To the model, those people are as new as tomorrow’s.

Three details decide whether that works. First, lock away **before** learning. Second, split the way you’ll use it: for forecasts, the newest days belong in the test, and if somebody appears several times, all of their cases belong on one side. Third, test **once**. Whoever tries 40 models on the same test and takes the best has also picked the luckiest. So you often take three piles: one for learning, one for trying out, one for the end.

And a score is a share from a sample. With 100 cases it swings by about 10 points, with 2,500 by about 2. The rule 100 ÷ √n is a rough one, and for shares near 0% or 100% the swing is smaller.

## Where it stops working {#full-2}
<!-- locator: Full text -->

**Little data.** With 30 cases, you can’t spare 10. Then you take turns: each third is the test once, and the other two are for learning. That’s called cross-validation.

**The world changes.** Hidden data are still old data. A model from before a holiday doesn’t know the holiday.

**The data themselves are biased.** If only city people are in them, they’re in the test as well, and nobody notices that the model fails in villages.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Dividing the data](https://developers.google.com/machine-learning/crash-course/overfitting/dividing-datasets) from Google’s free machine learning course.
- [Testing in regression](https://www.statisticsdonewrong.com/regression.html) from Statistics Done Wrong, a free book by Alex Reinhart.
