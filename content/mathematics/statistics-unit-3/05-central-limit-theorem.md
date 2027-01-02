---
slug: central-limit-theorem
title: The central limit theorem
objectives:
- Say what averages do that single values don’t
- Work out how far an average strays
concepts:
- central-limit-theorem
exercises:
- key: averages-stray-less
  concept: central-limit-theorem
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - Averages stray less than single values. By how much?
  - Divide the standard deviation by the root of how many you average. Then go 2 of these to each side.
  - 'Smaller case: standard deviation 6, averages of 9. 6 ÷ 3 = 2, so 95% lie within 4 of the mean.'
  parts:
  - kind: number
    ask: The standard deviation of these averages? Divide 12 by the root of 36.
    right: 2
    reply: 12 ÷ 6 = 2.
    slips:
    - t: 0.3333
      note: Divide by the root of 36, not by 36.
    - t: 12
      note: That’s for single values. Averages stray less.
  - kind: number
    ask: 95% of these averages lie between … and 14 minutes. What’s the lower end?
    right: 6
    reply: 10 − 2 × 2 = 6.
    slips:
    - t: 8
      note: 2 standard deviations, not 1.
    - t: -14
      note: That uses the spread of single values.
  - kind: choice
    ask: One average of 36 comes out at 18. What do you think?
    right:
    - Something is different this time
    wrong:
    - t: Normal, since single values go far beyond that
      note: Single ones do. This is an average of many.
    - t: Impossible, so it’s a mistake in the sums
      note: Rare isn’t impossible. But look for a cause.
    reply: It lies 4 of these standard deviations out.
  prompt: 'Waits: 10 minutes on average, standard deviation 12. You take the average of 36 of them, again and again.'
  reference_answer: 12 ÷ 6 = 2. 95% of such averages lie between 6 and 14 minutes.
  difficulty: 3
- key: averages-stray-less-2
  concept: central-limit-theorem
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - Averages stray less than single values. By how much?
  - Divide the standard deviation by the root of how many you average. Then go 2 of these to each side.
  - 'Smaller case: standard deviation 6, averages of 9. 6 ÷ 3 = 2, so 95% lie within 4 of the mean.'
  parts:
  - kind: number
    ask: The standard deviation of these averages? Divide 40 by the root of 100.
    right: 4
    reply: 40 ÷ 10 = 4.
    slips:
    - t: 0.4
      note: Divide by the root of 100, not by 100.
    - t: 40
      note: That’s for single values. Averages stray less.
  - kind: number
    ask: 95% of these averages lie between … and 58 dollars. What’s the lower end?
    right: 42
    reply: 50 − 2 × 4 = 42.
    slips:
    - t: 46
      note: 2 standard deviations, not 1.
    - t: -30
      note: That uses the spread of single values.
  - kind: choice
    ask: One average of 100 comes out at 66. What do you think?
    right:
    - Something is different this time
    wrong:
    - t: Normal, since single values go far beyond that
      note: Single ones do. This is an average of many.
    - t: Impossible, so it’s a mistake in the sums
      note: Rare isn’t impossible. But look for a cause.
    reply: It lies 4 of these standard deviations out.
  prompt: 'Orders: 50 dollars on average, standard deviation 40. You take the average of 100 of them, again and
    again.'
  reference_answer: 40 ÷ 10 = 4. 95% of such averages lie between 42 and 58 dollars.
  difficulty: 3
  case_of: averages-stray-less
- key: averages-stray-less-3
  concept: central-limit-theorem
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - Averages stray less than single values. By how much?
  - Divide the standard deviation by the root of how many you average. Then go 2 of these to each side.
  - 'Smaller case: standard deviation 6, averages of 9. 6 ÷ 3 = 2, so 95% lie within 4 of the mean.'
  parts:
  - kind: number
    ask: The standard deviation of these averages? Divide 10 by the root of 25.
    right: 2
    reply: 10 ÷ 5 = 2.
    slips:
    - t: 0.4
      note: Divide by the root of 25, not by 25.
    - t: 10
      note: That’s for single values. Averages stray less.
  - kind: number
    ask: 95% of these averages lie between … and 9 plants. What’s the lower end?
    right: 1
    reply: 5 − 2 × 2 = 1.
    slips:
    - t: 3
      note: 2 standard deviations, not 1.
    - t: -15
      note: That uses the spread of single values.
  - kind: choice
    ask: One average of 25 comes out at 13. What do you think?
    right:
    - Something is different this time
    wrong:
    - t: Normal, since single values go far beyond that
      note: Single ones do. This is an average of many.
    - t: Impossible, so it’s a mistake in the sums
      note: Rare isn’t impossible. But look for a cause.
    reply: It lies 4 of these standard deviations out.
  prompt: 'Plants per user: 5 plants on average, standard deviation 10. You take the average of 25 of them, again
    and again.'
  reference_answer: 10 ÷ 5 = 2. 95% of such averages lie between 1 and 9 plants.
  difficulty: 3
  case_of: averages-stray-less
- key: bell-from-what
  concept: central-limit-theorem
  kind: check
  dimension: application
  format: sort
  groups:
    Draws a bell:
    - Averages of 50 waits each
    - Sums of 100 dice
    Keeps its own shape:
    - 100,000 single waits
    - 1,000,000 throws of one dice
  replies:
  - piece: 100,000 single waits
    note: More of them make the long tail clearer, not rounder.
  - piece: 1,000,000 throws of one dice
    note: A perfectly flat chart.
  prompt: You draw a chart with thousands of these. What does it look like?
  reference_answer: Averages and sums of many separate values draw a bell. Single values look the way they look,
    however many you collect.
  difficulty: 2
- key: bell-from-what-2
  concept: central-limit-theorem
  kind: check
  dimension: application
  format: sort
  groups:
    Draws a bell:
    - Average pay in groups of 500 clerks
    - Heads in 400 throws
    Keeps its own shape:
    - The pay of every single person
    - Views of every video
  replies:
  - piece: The pay of every single person
    note: A long tail, whether you ask 100 or a million.
  prompt: You draw a chart with thousands of these. What does it look like?
  reference_answer: Averages and sums of many separate values draw a bell. Single values look the way they look,
    however many you collect.
  difficulty: 2
  case_of: bell-from-what
- key: bell-from-what-3
  concept: central-limit-theorem
  kind: check
  dimension: application
  format: sort
  groups:
    Draws a bell:
    - Average size of 60 orders
    - Total weight of 80 passengers
    Keeps its own shape:
    - Each order of the year
    - The largest of 60 orders
  replies:
  - piece: The largest of 60 orders
    note: That picks one value. Nothing cancels out.
  prompt: You draw a chart with thousands of these. What does it look like?
  reference_answer: Averages and sums of many separate values draw a bell. Single values look the way they look,
    however many you collect.
  difficulty: 2
  case_of: bell-from-what
- key: the-ai-mixes-it-up
  concept: central-limit-theorem
  kind: check
  dimension: application
  format: steps
  code:
  - most waits are short, few are long
  - we collected 50,000 of them
  - with so many, they form a bell
  - averages of 50 form one, too
  solved:
  - Is the line about single values or about averages?
  - Collecting more values shows their shape more clearly. Only averaging turns it into a bell.
  - 'Smaller case: roll one dice 10,000 times: the chart stays flat. Average ten dice each time: a bell.'
  parts:
  - kind: line
    ask: Tap the line that’s wrong.
    right: 3
    miss: Which line talks about single waits and claims a bell?
    reply: 50,000 single waits still have a long tail.
    isLog: true
  - kind: choice
    ask: What did the AI mix up?
    right:
    - Many values with averages of many
    wrong:
    - t: Waits with the minutes they’re measured in
      note: Waits are measured in minutes, and that’s fine.
    - t: The mean with the median
      note: Neither is mentioned.
    reply: Collecting isn’t averaging.
  - kind: number
    ask: Single waits have a standard deviation of 10. What’s it for averages of 25, in minutes?
    right: 2
    reply: 10 ÷ 5 = 2.
    slips:
    - t: 10
      note: That’s for single waits.
    - t: 0.4
      note: Divide by the root of 25, not by 25.
  prompt: An AI explains your waiting times.
  reference_answer: More waits don’t change their shape. Only averages of many waits draw a bell.
  difficulty: 3
- key: the-ai-mixes-it-up-2
  concept: central-limit-theorem
  kind: check
  dimension: application
  format: steps
  code:
  - most tickets win nothing
  - 1 in 1,000 wins $500
  - we sell 20 tickets a day
  - so daily payouts form a bell
  solved:
  - Is the line about single values or about averages?
  - Collecting more values shows their shape more clearly. Only averaging turns it into a bell.
  - 'Smaller case: roll one dice 10,000 times: the chart stays flat. Average ten dice each time: a bell.'
  parts:
  - kind: line
    ask: Tap the line that’s wrong.
    right: 4
    miss: With 20 tickets a day, what does a usual day look like?
    reply: \$0 on nearly all days, \$500 on a few.
    isLog: true
  - kind: choice
    ask: What did the AI mix up?
    right:
    - 20 tickets with “many”
    wrong:
    - t: One ticket with one day
      note: Both are counted correctly.
    - t: Costs with income
      note: Only payouts are mentioned.
    reply: The rarer the big values, the more of them you have to average.
  - kind: number
    ask: On average, a ticket pays \$0.50. What does the stand pay per day on average, in \$?
    right: 10
    reply: 20 × 0.5 = 10.
    slips:
    - t: 500
      note: That’s one win.
    - t: 0.5
      note: That’s one ticket.
  prompt: An AI plans a lottery stand.
  reference_answer: With 20 tickets, a win comes about every 50 days. That’s no bell. You’d need many thousands
    of tickets a day.
  difficulty: 3
  case_of: the-ai-mixes-it-up
- key: the-ai-mixes-it-up-3
  concept: central-limit-theorem
  kind: check
  dimension: application
  format: steps
  code:
  - the mean score is 60
  - averages of 30 scores form a bell
  - so most pupils are close to 60
  - scores run from 0 to 100
  solved:
  - Is the line about single values or about averages?
  - Collecting more values shows their shape more clearly. Only averaging turns it into a bell.
  - 'Smaller case: roll one dice 10,000 times: the chart stays flat. Average ten dice each time: a bell.'
  parts:
  - kind: line
    ask: Tap the line that’s wrong.
    right: 3
    miss: Which line jumps from averages to single pupils?
    reply: The bell of averages says nothing about single pupils.
    isLog: true
  - kind: choice
    ask: What did the AI mix up?
    right:
    - How averages stray with how pupils do
    wrong:
    - t: The mean score with the total of all the scores
      note: No total is mentioned.
    - t: 30 pupils with 60 points
      note: Two different numbers, both used correctly.
    reply: Pupils can be all over the place while class averages agree.
  - kind: number
    ask: Single scores have a standard deviation of 20. What’s it for averages of 100 pupils?
    right: 2
    reply: 20 ÷ 10 = 2.
    slips:
    - t: 20
      note: That’s for single pupils.
    - t: 0.2
      note: Divide by the root of 100.
  prompt: An AI reports on a class of 30.
  reference_answer: Averages lie close together. Single pupils don’t have to.
  difficulty: 3
  case_of: the-ai-mixes-it-up
- key: the-root-is-missing
  concept: central-limit-theorem
  kind: check
  dimension: application
  format: steps
  code:
  - single = 12
  - count = 9
  - average = single / count
  - 'print(round(average, 2))  # 1.33'
  solved:
  - Work the right answer out by hand first.
  - Say what each name holds, and in which unit.
  - Follow the numbers line by line until they part.
  - 'Smaller case: two dice, a 2 and a 6. Their average is 8 ÷ 2 = 4. Averages of 4 values stray half as much as
    single ones, since 2 × 2 = 4.'
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 3
    miss: 'How much less do averages of 9 stray: 9 times, or 3 times?'
    reply: Line 3 divides by 9, not by its root.
  - kind: fix
    ask: Fix it.
    text: average = single / count**{{0.5}}
    tiles:
    - t: '2'
      note: That makes it far too small.
    - t: '1'
      note: That’s what it does already.
    reply: 12 ÷ 3 = 4.
    typed:
    - average = single / 3
    slips:
    - t: average = single * count**0.5
      note: Averages stray less, not more.
  - kind: choice
    ask: How many waits would you have to average for a standard deviation of 2?
    right:
    - '36'
    wrong:
    - t: '18'
      note: Twice as many isn’t enough. The root counts.
    - t: '81'
      note: 12 ÷ 9 is 1.33.
    reply: 12 ÷ 6 = 2, and 6 × 6 = 36.
  prompt: Single waits have a standard deviation of 12. The code should print the one for averages of 9 waits.
  reference_answer: 'Divide by the root: 12 ÷ 3 = 4.'
  difficulty: 2
- key: the-root-is-missing-2
  concept: central-limit-theorem
  kind: check
  dimension: application
  format: steps
  code:
  - first, second = 3, 4
  - average = first + second
  - 'print(average)   # 7'
  solved:
  - Work the right answer out by hand first.
  - Say what each name holds, and in which unit.
  - Follow the numbers line by line until they part.
  - 'Smaller case: two dice, a 2 and a 6. Their average is 8 ÷ 2 = 4. Averages of 4 values stray half as much as
    single ones, since 2 × 2 = 4.'
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 2
    miss: Can the average of a 3 and a 4 be 7?
    reply: Line 2 prints the sum.
  - kind: fix
    ask: Fix it.
    text: average = (first + second) / {{2}}
    tiles:
    - t: '6'
      note: A dice has 6 sides. But you have 2 of them.
    - t: '7'
      note: Share the sum out over the dice.
    reply: 7 ÷ 2 = 3.5.
    typed:
    - average = first / 2 + second / 2
    slips:
    - t: average = first + second / 2
      note: That divides only the second one.
  - kind: choice
    ask: Why is 3.5 commoner than 1 for two dice?
    right:
    - More pairs lead to it
    wrong:
    - t: Dice prefer the middle
      note: Each single dice is flat.
    - t: 1 can’t happen with two dice
      note: 'It can: 1 and 1.'
    reply: Six pairs add up to 7, and one to 2.
  prompt: The code should print the average of a throw with two dice, but it prints 7.
  reference_answer: Share the sum out over two dice. Pairs already pile up in the middle.
  difficulty: 2
  case_of: the-root-is-missing
- key: the-root-is-missing-3
  concept: central-limit-theorem
  kind: check
  dimension: application
  format: steps
  code:
  - mean, single = 14, 10
  - average = single / 100**0.5
  - 'print(mean - 2*average)   # 12.0'
  solved:
  - Work the right answer out by hand first.
  - Say what each name holds, and in which unit.
  - Follow the numbers line by line until they part.
  - 'Smaller case: two dice, a 2 and a 6. Their average is 8 ÷ 2 = 4. Averages of 4 values stray half as much as
    single ones, since 2 × 2 = 4.'
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 0
    miss: Work it out by hand and compare. Sometimes the code is right.
    reply: Nothing’s wrong here.
  - kind: choice
    ask: How do you know it’s fine?
    right:
    - Long and short waits cancel out
    wrong:
    - t: The code ran without an error
      note: Broken code often runs without one too.
    - t: Waits above 16 minutes were left out
      note: None was. They’re in every average.
    reply: One wait of 90 moves an average of 100 by less than 1.
  prompt: 'Averages of 100 waits. A tester says: “Waits go up to 90 minutes, so 12 to 16 can’t be the range of averages!”'
  reference_answer: 10 ÷ 10 = 1, so averages lie within 2 of 14. Single waits still go up to 90.
  difficulty: 2
  case_of: the-root-is-missing
- key: clt-recall-1
  concept: central-limit-theorem
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  text: Single orders are {{uneven}}, but averages of 400 draw a {{bell}}. They stray {{20}} times less.
  decoys:
  - '400'
  - flat line
  - alike
  prompt: “Our orders are very uneven, so an average of 400 of them tells you nothing.” Finish your answer.
  reference_answer: 'Averages stray less by the root of the count: 20 times.'
  difficulty: 1
- key: clt-recall-2
  concept: central-limit-theorem
  kind: end_check
  stage: recall
  dimension: recall
  format: numeric
  answer: 10
  tolerance: 0
  unit: ''
  prompt: Single values have a standard deviation of 30. You average 9 of them. What’s the standard deviation of
    that average?
  reference_answer: 30 ÷ 3 = 10.
  difficulty: 1
- key: clt-apply-1
  concept: central-limit-theorem
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 100
  tolerance: 0
  unit: values
  prompt: Averages of 25 values have a standard deviation of 4. You want 2. How many values do you have to average?
  reference_answer: Half the spread needs 4 times as many.
  difficulty: 2
- key: clt-apply-2
  concept: central-limit-theorem
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 0.2
  tolerance: 0
  unit: kg
  prompt: Parcels weigh 5 kg on average, standard deviation 2. A van carries 100 of them. What’s the standard deviation
    of their average weight, in kg?
  reference_answer: 2 ÷ 10 = 0.2.
  difficulty: 2
- key: clt-distinguish-1
  concept: central-limit-theorem
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  groups:
    Draws a bell:
    - Averages of 200 values
    - Sums of 200 values
    Doesn’t:
    - 200 single values
    - The largest of 200 values
  replies:
  - piece: 200 single values
    note: More single values only show their own shape.
  prompt: Single values are very uneven. What draws a bell anyway?
  reference_answer: Sums and averages of many separate values.
  difficulty: 3
- key: clt-transfer-1
  concept: central-limit-theorem
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  options:
  - text: It adds up millions of rounds
    correct: true
  - text: It tricks the guests in secret
    note: It doesn’t need to. The rules give it a small edge.
  - text: Lucky and unlucky guests come in turns
    note: Nobody arranges that. They come at random.
  prompt: A casino’s guests win or lose wildly. The casino’s income hardly changes from month to month. Why?
  reference_answer: The income is a sum over very many separate rounds.
  difficulty: 3
- key: clt-connect-1
  concept: central-limit-theorem
  kind: end_check
  stage: connect
  dimension: synthesis
  format: fix
  code: true
  lines:
  - single = 20
  - count = 16
  - average = single * count ** 0.5
  - print(average)
  wrong: 2
  fix: average = single / count ** 0.5
  decoys:
  - average = single / count
  - average = (single / count) ** 0.5
  replies:
  - piece: average = single / count
    note: That divides by 16, not by its root.
  prompt: 'The code should print the standard deviation of an average of 16 values: 5.0. Fix the wrong line.'
  reference_answer: 20 ÷ 4 = 5.
  difficulty: 3
---

## Wild waits, calm averages {#part-1}
<!-- locator: Idea 1 -->
<!-- concept: central-limit-theorem -->
<!-- short -->

Most letters to Sprout are answered in a minute. A few take forty.

<!-- figure: 1 -->

### Average them
<!-- figure: 2 -->

### Who evened them out?
<!-- figure: 3 -->

<!-- task: averages-stray-less -->

<!-- task: bell-from-what -->

## Collecting isn’t averaging {#part-2}
<!-- locator: Idea 2 -->
<!-- concept: central-limit-theorem -->
<!-- short -->

<!-- task: the-ai-mixes-it-up -->

<!-- task: the-root-is-missing -->

### Tell a friend
Single values can look like anything. Averages of many draw a bell, and they stray less by the root of how many you average.

Next puzzle: you ask 100 people and want your error to be half as large. How many do you have to ask? **Not** 200.

## Why averages calm down {#full-1}
<!-- locator: Full text -->

Half of the waits take 1 minute, a few take 40. A chart of single waits is very lopsided, and it stays lopsided however many you collect.

Now average 40 waits at a time. For an average of 40 minutes, all of them would have to be very long. That practically never happens, since long and short ones cancel. The averages pile up around the true mean and draw a bell. This is the **central limit theorem**.

How far do averages stray? Take the standard deviation of single values, and divide it by the root of how many you average. Averages of 100 stray 10 times less.

## Where it stops working {#full-2}
<!-- locator: Full text -->

“Many” depends on how wild the values are. Averages of 10 dice already look like a bell. If one value in 1,000 is huge, averages of 20 don’t, because most of them contain no huge one.

The values must be separate. And the theorem is about sums and averages, not about the largest value or about single people.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [The central limit theorem for averages](https://openstax.org/books/introductory-statistics-2e/pages/7-1-the-central-limit-theorem-for-sample-means-averages) in Introductory Statistics 2e by OpenStax, a free textbook.
- [Seeing Theory](https://seeing-theory.brown.edu/) from Brown University, with a central limit theorem to play with.
