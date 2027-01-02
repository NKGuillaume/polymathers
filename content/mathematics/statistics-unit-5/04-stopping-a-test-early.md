---
slug: stopping-a-test-early
title: Stopping a test early
objectives:
- Say what daily peeking does to a test
- Agree on when to look before you start
concepts:
- stopping-early
exercises:
- key: first-good-day
  concept: stopping-early
  kind: check
  dimension: application
  format: steps
  code:
  - day 2    +9 points   p = 11%
  - day 4    +11 points  p = 4%
  - day 8    +5 points   p = 21%
  - day 14   +2 points   p = 48%
  solved:
  - 'What was agreed: every day, or the last day?'
  - Early p-values swing wildly. Whoever may stop at any time waits for a lucky swing.
  - 'Smaller case: coin, 2 throws, 2 heads. Stop now and say “always heads”?'
  parts:
  - kind: line
    ask: On which line would an impatient person have stopped and cheered?
    right: 2
    miss: Look for the first p-value below 5%.
    reply: The first time that it drops below 5%.
    isLog: true
  - kind: choice
    ask: What does the test say, going by the plan?
    right:
    - Luck can explain the gain
    wrong:
    - t: The new page wins by 11 points
      note: On day 4 it looked like that. Then it melted.
    - t: The new page is worse
      note: It’s 2 points ahead. That’s just not clear.
    reply: 48% is far above 5%.
  - kind: choice
    ask: Why doesn’t the early day count?
    right:
    - With many looks, luck gets many chances
    wrong:
    - t: On day 4, hardly anybody had visited yet
      note: They had, only few of them.
    - t: p-values are always too small at first
      note: They swing in both directions.
    reply: One good moment comes up easily. The last day was fixed in advance.
  prompt: 'A new price page. They wanted to run it for 14 days and then look: below 5% counts. But somebody looked
    in between.'
  reference_answer: 'Whoever looks every day stops too early. What counts is day 14: p = 48%.'
  difficulty: 3
- key: first-good-day-2
  concept: stopping-early
  kind: check
  dimension: application
  format: steps
  code:
  - day 5    +3 cm   p = 3%
  - day 10   +1 cm   p = 30%
  - day 15   0 cm    p = 92%
  - day 20   +1 cm   p = 35%
  solved:
  - 'What was agreed: every day, or the last day?'
  - Early p-values swing wildly. Whoever may stop at any time waits for a lucky swing.
  - 'Smaller case: coin, 2 throws, 2 heads. Stop now and say “always heads”?'
  parts:
  - kind: line
    ask: On which line would an impatient person have stopped and cheered?
    right: 1
    miss: Look for the first p-value below 5%.
    reply: The first time that it drops below 5%.
    isLog: true
  - kind: choice
    ask: What does the test say, going by the plan?
    right:
    - Luck can explain the gain
    wrong:
    - t: The food helps by 3 cm
      note: On day 5. By day 15, it was nothing.
    - t: The food only works for 5 days
      note: That’s a story after the fact. Test it, if you believe it.
    reply: 35% is far above 5%.
  - kind: choice
    ask: Why doesn’t the early day count?
    right:
    - With many looks, luck gets many chances
    wrong:
    - t: Plants hardly grow during the first days
      note: They did, and quite differently.
    - t: 3 cm is too much to be true
      note: Whether it’s much doesn’t matter. It was one of several looks.
    reply: The day that counts is fixed beforehand.
  prompt: 'A new plant food. They wanted to run it for 20 days and then look: below 5% counts. But somebody looked
    in between.'
  reference_answer: 'Whoever looks every day stops too early. What counts is day 20: p = 35%.'
  difficulty: 3
  case_of: first-good-day
- key: first-good-day-3
  concept: stopping-early
  kind: check
  dimension: application
  format: steps
  code:
  - day 3    +1 point    p = 70%
  - day 7    +6 points   p = 4%
  - day 10   +6 points   p = 2%
  - day 14   +6 points   p = 0.5%
  solved:
  - 'What was agreed: every day, or the last day?'
  - Early p-values swing wildly. Whoever may stop at any time waits for a lucky swing.
  - 'Smaller case: coin, 2 throws, 2 heads. Stop now and say “always heads”?'
  parts:
  - kind: line
    ask: On which line would an impatient person have stopped and cheered?
    right: 2
    miss: Look for the first p-value below 5%.
    reply: The first time that it drops below 5%.
    isLog: true
  - kind: choice
    ask: What does the test say, going by the plan?
    right:
    - Luck explains the gain badly
    wrong:
    - t: Luck can explain the gain
      note: 0.5% is far below the agreed 5%.
    - t: It only counts if day 3 was clear, too
      note: Day 3 was planned to be no verdict.
    reply: 0.5% is below 5%, on the agreed day.
  - kind: choice
    ask: Why doesn’t the early day count?
    right:
    - It counts only on the agreed day
    wrong:
    - t: Because day 7 is a Sunday
      note: The weekday doesn’t matter here.
    - t: It does count, since it turned out well
      note: This time. Next time it melts away.
    reply: Waiting cost a week. And now nobody has to wonder.
  prompt: 'A new reminder. They wanted to run it for 14 days and then look: below 5% counts. But somebody looked
    in between.'
  reference_answer: 'Whoever looks every day stops too early. What counts is day 14: p = 0.5%.'
  difficulty: 3
  case_of: first-good-day
- key: may-you-stop
  concept: stopping-early
  kind: check
  dimension: application
  format: sort
  groups:
    Fine:
    - 'Stop: day 14 is over'
    - 'Stop: the new page crashes phones'
    Gives luck more chances:
    - 'Stop: p just fell below 5%'
  replies:
  - piece: 'Stop: the new page crashes phones'
    note: Harm is a good reason. You don’t claim a win with it.
  prompt: You planned 14 days. Which reasons to stop or go on are fine?
  reference_answer: 'Fine: whatever doesn’t depend on a good result. Not fine: stopping because it looks good, or
    going on because it doesn’t yet.'
  difficulty: 2
- key: may-you-stop-2
  concept: stopping-early
  kind: check
  dimension: application
  format: sort
  groups:
    Fine:
    - Look daily for errors only
    Gives luck more chances:
    - 'Go on: p is 6%, just a few more days'
    - 'Stop: it can’t get any better'
  replies:
  - piece: 'Go on: p is 6%, just a few more days'
    note: You’d have stopped at 4%. So you only ever wait for a yes.
  prompt: You planned 14 days. Which reasons to stop or go on are fine?
  reference_answer: 'Fine: whatever doesn’t depend on a good result. Not fine: stopping because it looks good, or
    going on because it doesn’t yet.'
  difficulty: 2
  case_of: may-you-stop
- key: may-you-stop-3
  concept: stopping-early
  kind: check
  dimension: application
  format: sort
  groups:
    Fine:
    - 'Agree before: look on days 7 and 14, stricter'
    - 'Stop: the money for the test is gone'
    Gives luck more chances:
    - Count only the days that went well
  replies:
  - piece: 'Agree before: look on days 7 and 14, stricter'
    note: Two looks are fine if each one has to be stricter.
  - piece: Count only the days that went well
    note: Then everything goes well.
  prompt: You planned 14 days. Which reasons to stop or go on are fine?
  reference_answer: 'Fine: whatever doesn’t depend on a good result. Not fine: stopping because it looks good, or
    going on because it doesn’t yet.'
  difficulty: 2
  case_of: may-you-stop
- key: what-peeking-costs
  concept: stopping-early
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - How many more false wins do you get from looking?
  - Percentage of useless changes, once for each way. Then the difference, times the price.
  - 'Smaller case: 20 changes, 5% and 20%: 1 against 4. Three extra.'
  parts:
  - kind: number
    ask: How many false wins a year if you look once?
    right: 5
    reply: 5% of 100 is 5.
    slips:
    - t: 19
      note: That’s with ten looks.
  - kind: number
    ask: And with ten looks?
    right: 19
    reply: 19% of 100 is 19.
    slips:
    - t: 50
      note: Ten looks at the same data aren’t ten separate tests.
  - kind: number
    ask: What does the peeking cost a year, in $?
    right: 28000
    reply: 19 − 5 = 14, and 14 × 2,000 = 28,000.
    slips:
    - t: 38000
      note: 5 of them would have come anyway.
  prompt: 'An online shop. 100 changes a year do nothing at all. Looking once at the end: 5% false alarms. Looking
    ten times and stopping at the first win: 19%. Each false win costs $2,000 to build.'
  reference_answer: 5 against 19 false wins. 14 extra, $28,000.
  difficulty: 2
- key: what-peeking-costs-2
  concept: stopping-early
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - How many more false wins do you get from looking?
  - Percentage of useless changes, once for each way. Then the difference, times the price.
  - 'Smaller case: 20 changes, 5% and 20%: 1 against 4. Three extra.'
  parts:
  - kind: number
    ask: How many false wins a year if you look once?
    right: 10
    reply: 5% of 200 is 10.
    slips:
    - t: 5
      note: That’s the percentage. Take it of 200.
  - kind: number
    ask: And with ten looks?
    right: 38
    reply: 19% of 200 is 38.
    slips:
    - t: 100
      note: Ten looks at the same data aren’t ten separate tests.
  - kind: number
    ask: What does the peeking cost a year, in $?
    right: 14000
    reply: 38 − 10 = 28, and 28 × 500 = 14,000.
    slips:
    - t: 19000
      note: 10 of them would have come anyway.
  prompt: 'A game studio. 200 changes a year do nothing at all. Looking once at the end: 5% false alarms. Looking
    ten times and stopping at the first win: 19%. Each false win costs $500 to build.'
  reference_answer: 10 against 38 false wins. 28 extra, $14,000.
  difficulty: 2
  case_of: what-peeking-costs
- key: what-peeking-costs-3
  concept: stopping-early
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - How many more false wins do you get from looking?
  - Percentage of useless changes, once for each way. Then the difference, times the price.
  - 'Smaller case: 20 changes, 5% and 20%: 1 against 4. Three extra.'
  parts:
  - kind: number
    ask: How many false wins a year if you look once?
    right: 15
    reply: 5% of 300 is 15.
    slips:
    - t: 5
      note: That’s the percentage. Take it of 300.
  - kind: number
    ask: And with ten looks?
    right: 57
    reply: 19% of 300 is 57.
    slips:
    - t: 150
      note: Ten looks at the same data aren’t ten separate tests.
  - kind: number
    ask: What does the peeking cost a year, in $?
    right: 42000
    reply: 57 − 15 = 42, and 42 × 1,000 = 42,000.
    slips:
    - t: 57000
      note: 15 of them would have come anyway.
  prompt: 'A newspaper. 300 changes a year do nothing at all. Looking once at the end: 5% false alarms. Looking
    ten times and stopping at the first win: 19%. Each false win costs $1,000 to build.'
  reference_answer: 15 against 57 false wins. 42 extra, $42,000.
  difficulty: 2
  case_of: what-peeking-costs
- key: peeking-in-code
  concept: stopping-early
  kind: check
  dimension: application
  format: steps
  code:
  - ps = [.30, .04, .21, .48]
  - final = min(ps)
  - 'print(final < .05)   # True'
  solved:
  - Work the right answer out by hand first.
  - Say what each name holds, and in which unit.
  - Follow the numbers line by line until they part.
  - 'Smaller case: days 20%, 3%, 50%. The plan says last day: 50%, no win. The smallest is 3%, and it’s just the
    luckiest day.'
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 2
    miss: Which day does the code pick out?
    reply: Line 2 picks the best day.
  - kind: fix
    ask: Fix it.
    text: final = ps[{{-1}}]
    tiles:
    - t: '1'
      note: That’s day 2, the lucky one.
    - t: '1:'
      note: That’s all days from the second on.
    reply: 'The last day: 48%, so no win.'
    typed:
    - final = ps[3]
    slips:
    - t: final = ps[1]
      note: That’s day 2, the lucky one.
  - kind: choice
    ask: What does min(ps) do to your false alarms?
    right:
    - There are far more than 5% of them
    wrong:
    - t: There are exactly 5% of them
      note: Only if you look once.
    - t: There are fewer of them
      note: The smallest value is below 5% more often, not less.
    reply: It picks the luckiest day every time.
  prompt: 'ps holds the p-value of each day. The plan: only the last day counts. The code says “win” though.'
  reference_answer: 'The plan says: last day. min picks the luckiest one.'
  difficulty: 2
- key: peeking-in-code-2
  concept: stopping-early
  kind: check
  dimension: application
  format: steps
  code:
  - ps = [.04, .30]
  - limit = .05
  - 'print(min(ps) < limit)   # True'
  solved:
  - Work the right answer out by hand first.
  - Say what each name holds, and in which unit.
  - Follow the numbers line by line until they part.
  - 'Smaller case: days 20%, 3%, 50%. The plan says last day: 50%, no win. The smallest is 3%, and it’s just the
    luckiest day.'
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 2
    miss: Two looks, each at the full 5%?
    reply: Line 2 gives each look the full 5%.
  - kind: fix
    ask: Fix it.
    text: limit = .05 / {{2}}
    tiles:
    - t: '1'
      note: That changes nothing.
    - t: '0.5'
      note: That makes it easier.
    reply: 5% shared between two looks.
    typed:
    - limit = .025
    slips:
    - t: limit = .05 * 2
      note: That makes it easier.
  - kind: choice
    ask: Is it fair to look twice then?
    right:
    - Yes, it was agreed and it’s stricter
    wrong:
    - t: No, looking twice is always cheating
      note: Not if the price was agreed in advance.
    - t: Yes, looking never does any harm
      note: Without the stricter limit, it does.
    reply: More looks are fine if each one costs something.
  prompt: The team may look twice, and each look has to be below 2.5%. The code should print whether one of the
    two days counts.
  reference_answer: Two looks, so 2.5% each. 4% doesn’t count then.
  difficulty: 2
  case_of: peeking-in-code
- key: peeking-in-code-3
  concept: stopping-early
  kind: check
  dimension: application
  format: steps
  code:
  - 'ps = {3: .01, 7: .09, 14: .33}'
  - final = ps[14]
  - 'print(final < .05)   # False'
  solved:
  - Work the right answer out by hand first.
  - Say what each name holds, and in which unit.
  - Follow the numbers line by line until they part.
  - 'Smaller case: days 20%, 3%, 50%. The plan says last day: 50%, no win. The smallest is 3%, and it’s just the
    luckiest day.'
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 0
    miss: Work it out by hand and compare. Sometimes the code is right.
    reply: Nothing’s wrong here.
  - kind: choice
    ask: How do you know it’s fine?
    right:
    - Only day 14 was agreed on
    wrong:
    - t: The code ran without an error
      note: Broken code often runs without one too.
    - t: Day 3 was a mistake
      note: It was measured correctly. It just doesn’t count.
    reply: A win that’s gone by day 14 wasn’t one.
  prompt: 'Plan: 14 days, last day counts. A tester says: “Day 3 was at 1%! Your code hides a win!”'
  reference_answer: The code follows the plan. Day 3 was a lucky moment.
  difficulty: 2
  case_of: peeking-in-code
- key: stop-recall-1
  concept: stopping-early
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  text: We agreed on day {{14}}. If we may stop on {{any}} good day, luck gets {{many}} chances.
  decoys:
  - '5'
  - one
  - fewer
  prompt: “p is at 4% today, let’s stop the test and celebrate!” It’s day 5 of 14. Finish your answer.
  reference_answer: Stopping at a good moment gives luck many chances.
  difficulty: 1
- key: stop-recall-2
  concept: stopping-early
  kind: end_check
  stage: recall
  dimension: recall
  format: order
  items:
  - Work out how many people you need
  - Fix the day on which you’ll look
  - Run it, and watch for errors only
  - Look on that day, and decide
  prompt: How do you run a test without fooling yourself? Put it in order.
  reference_answer: Plan, run, look, decide.
  difficulty: 2
- key: stop-apply-1
  concept: stopping-early
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 2
  tolerance: 0
  unit: ''
  prompt: 40 useless changes, all tested with daily peeking, 25% false wins. How many would still have “won” with
    a single look at 5%?
  reference_answer: 5% of 40. Peeking makes it 10.
  difficulty: 2
- key: stop-apply-2
  concept: stopping-early
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 15
  tolerance: 0
  unit: ''
  prompt: You need 12,000 visitors in all, and 800 come per day. On which day do you look at the result?
  reference_answer: 12,000 ÷ 800.
  difficulty: 2
- key: stop-distinguish-1
  concept: stopping-early
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  groups:
    Many questions:
    - Testing 12 headlines at once
    Many looks:
    - Checking p every morning
    Neither:
    - One question, one look, 9,000 people
  replies:
  - piece: One question, one look, 9,000 people
    note: More people give luck fewer chances.
  prompt: Who gives luck extra chances, and how?
  reference_answer: Many questions, or many looks at one question.
  difficulty: 3
- key: stop-transfer-1
  concept: stopping-early
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  options:
  - text: They play until they’re ahead, then stop
    correct: true
  - text: More throws make it fairer for both of them
    note: Only if the number was fixed before.
  - text: They’re simply unlucky
    note: With this method, they’ll win soon.
  prompt: '“Best of three!” says your friend after losing at heads or tails. Then: “Best of five!” What’s going
    on?'
  reference_answer: Whoever may choose when to stop will win at some point.
  difficulty: 3
- key: stop-connect-1
  concept: stopping-early
  kind: end_check
  stage: connect
  dimension: synthesis
  format: fix
  code: true
  lines:
  - lead = [2, 9, 5, 1]
  - result = max(lead)
  - print(result)
  wrong: 1
  fix: result = lead[-1]
  decoys:
  - result = lead[0]
  - result = sum(lead)
  replies:
  - piece: result = sum(lead)
    note: Each day already holds the lead so far.
  prompt: lead holds the new page’s lead per day. Day 4, the last one, is the one that counts. The code should print
    1. Fix the wrong line.
  reference_answer: Take the last day, not the best one.
  difficulty: 3
---

## “It’s below 5%! Stop!” {#part-1}
<!-- locator: Idea 1 -->
<!-- concept: stopping-early -->
<!-- short -->

<!-- figure: 1 -->

### How often do you look?
<!-- figure: 2 -->

### Lucky once
<!-- figure: 3 -->

<!-- task: first-good-day -->

<!-- task: may-you-stop -->

## What peeking costs {#part-2}
<!-- locator: Idea 2 -->
<!-- concept: stopping-early -->
<!-- short -->

<!-- task: what-peeking-costs -->

<!-- task: peeking-in-code -->

### Tell a friend
You may look as often as you like, for **errors**. But the verdict has its day, and that day is fixed before the start.

Next puzzle: one question, one look, 5% false alarms. And still, a third of your winners are **duds**. How come?

## One look was agreed {#full-1}
<!-- locator: Full text -->

A useless page is tested. Its lead swings up and down by luck. If you look once, on a day you fixed before, it’s below 5% in 5 of 100 cases. That was the deal.

If you look ten times and stop at the first good moment, it’s enough for luck to win **once**. Then 19 of 100 useless pages “win”, and with twenty looks 25. Nobody cheated. Nobody even noticed.

Going on because it’s “nearly there” does the same. You’d have stopped at 4%, so you only ever accept a yes.

What helps? Work out how many people you need, fix the day, and decide on that day. Look in between for errors: does the page load, are both groups equally large? And if you have to be able to stop early, agree on the looks in advance and make each one stricter. There are ready-made methods for that.

## Where it stops working {#full-2}
<!-- locator: Full text -->

If the new page does harm, stop at once. Nobody has to wait 14 days because of a plan. Then you claim no win, you just prevent damage.

And if a mistake costs nothing, such as with a headline that lives for a day, you may prefer to be quick. Then just don’t call it proven.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [How not to run an A/B test](https://www.evanmiller.org/how-not-to-run-an-ab-test.html) by Evan Miller, the classic on peeking.
- [Stopping rules and regression to the mean](https://www.statisticsdonewrong.com/regression.html) from Statistics Done Wrong, a free book by Alex Reinhart.
