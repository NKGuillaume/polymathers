---
slug: expected-value
title: Expected value
objectives:
- Work out what something is worth on average
- Say when the average isn’t enough to decide
concepts:
- expected-value
exercises:
- key: one-of-all-tickets
  concept: expected-value
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - Imagine that you buy every ticket. What do you get back?
  - Share that out over all the tickets, and compare it with the price.
  - 'Smaller case: 2 tickets, one wins \$6. Together they pay \$6, so one is worth \$3. For \$2 it’s a good deal.'
  parts:
  - kind: number
    ask: How much do all 100 tickets pay out together, in $?
    right: 150
    reply: 5 × 20 + 1 × 50 = 150.
    slips:
    - t: 70
      note: Count each prize as often as it’s there.
    - t: -150
      note: That takes the price off already. First only the prizes.
  - kind: number
    ask: So what does one ticket pay on average, in $?
    right: 1.5
    reply: 150 ÷ 100 = 1.5.
    slips:
    - t: 150
      note: That’s for all 100 tickets.
    - t: 50
      note: That’s the best ticket. Most win nothing.
  - kind: choice
    ask: You could play every day for years, for $3 a ticket. Do you?
    right:
    - 'No'
    wrong:
    - t: 'Yes'
      note: Compare \$1.5 with the \$3 you pay each time.
    reply: Over 100 tickets you’d lose about $150.
    inOrder:
    - 'Yes'
    - 'No'
  prompt: 'A school raffle: of 100 tickets, 5 win \$20 and 1 wins \$50. The rest win nothing. A ticket costs \$3.'
  reference_answer: All 100 tickets pay \$150 together, so one is worth \$1.5 on average. It costs \$3.
  difficulty: 2
- key: one-of-all-tickets-2
  concept: expected-value
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - Imagine that you buy every ticket. What do you get back?
  - Share that out over all the tickets, and compare it with the price.
  - 'Smaller case: 2 tickets, one wins \$6. Together they pay \$6, so one is worth \$3. For \$2 it’s a good deal.'
  parts:
  - kind: number
    ask: How much do all 50 tickets pay out together, in $?
    right: 125
    reply: 4 × 30 + 1 × 5 = 125.
    slips:
    - t: 35
      note: Count each prize as often as it’s there.
    - t: 25
      note: That takes the price off already. First only the prizes.
  - kind: number
    ask: So what does one ticket pay on average, in $?
    right: 2.5
    reply: 125 ÷ 50 = 2.5.
    slips:
    - t: 125
      note: That’s for all 50 tickets.
    - t: 30
      note: That’s the best ticket. Most win nothing.
  - kind: choice
    ask: You could play every day for years, for $2 a ticket. Do you?
    right:
    - 'Yes'
    wrong:
    - t: 'No'
      note: Compare \$2.5 with the \$2 you pay each time.
    reply: Over 50 tickets you’d gain about $25.
    inOrder:
    - 'Yes'
    - 'No'
  prompt: 'A street fair: of 50 tickets, 4 win \$30 and 1 wins \$5. The rest win nothing. A ticket costs \$2.'
  reference_answer: All 50 tickets pay \$125 together, so one is worth \$2.5 on average. It costs \$2.
  difficulty: 2
  case_of: one-of-all-tickets
- key: one-of-all-tickets-3
  concept: expected-value
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - Imagine that you buy every ticket. What do you get back?
  - Share that out over all the tickets, and compare it with the price.
  - 'Smaller case: 2 tickets, one wins \$6. Together they pay \$6, so one is worth \$3. For \$2 it’s a good deal.'
  parts:
  - kind: number
    ask: How much do all 200 tickets pay out together, in $?
    right: 160
    reply: 10 × 10 + 1 × 60 = 160.
    slips:
    - t: 70
      note: Count each prize as often as it’s there.
    - t: -40
      note: That takes the price off already. First only the prizes.
  - kind: number
    ask: So what does one ticket pay on average, in $?
    right: 0.8
    reply: 160 ÷ 200 = 0.8.
    slips:
    - t: 160
      note: That’s for all 200 tickets.
    - t: 60
      note: That’s the best ticket. Most win nothing.
  - kind: choice
    ask: You could play every day for years, for $1 a ticket. Do you?
    right:
    - 'No'
    wrong:
    - t: 'Yes'
      note: Compare \$0.8 with the \$1 you pay each time.
    reply: Over 200 tickets you’d lose about $40.
    inOrder:
    - 'Yes'
    - 'No'
  prompt: 'A charity raffle: of 200 tickets, 10 win \$10 and 1 wins \$60. The rest win nothing. A ticket costs \$1.'
  reference_answer: All 200 tickets pay \$160 together, so one is worth \$0.8 on average. It costs \$1.
  difficulty: 2
  case_of: one-of-all-tickets
- key: what-it-costs-on-average
  concept: expected-value
  kind: check
  dimension: application
  format: steps
  solved:
  - Think of 100 users. How many does it hit?
  - What they pay together, shared out over all 100, is the average cost.
  - 'Smaller case: 10% of phones break, \$50 each. Of 10 phones, one breaks: \$50 over 10 phones is \$5 each.'
  parts:
  - kind: number
    ask: What does it cost a user on average, per month, in $?
    right: 2
    reply: 'Of 100 users, 5 pay \$40: \$200 ÷ 100 = \$2.'
    slips:
    - t: 40
      note: That’s what it costs when it happens. It happens to 5% only.
    - t: 5
      note: That’s the percentage. Take that share of the cost.
  - kind: number
    ask: So how much does the insurance keep per user and month, on average, in $?
    right: 1
    reply: 3 − 2 = 1.
    slips:
    - t: 3
      note: It also pays out. Take that off.
    - t: 2
      note: That’s what it pays out on average.
  - kind: choice
    ask: Who should still buy it?
    right:
    - Somebody who couldn’t pay $40 at once
    wrong:
    - t: Everybody, since it pays the whole cost
      note: On average you pay \$3 and get \$2 back.
    - t: Nobody, it costs more than it pays
      note: On average, yes. But what if one bad month would ruin you?
    reply: You pay a little extra, and the big loss can’t hit you.
  prompt: A dead plant happens to 5% of users each month and costs \$40 to put right. An insurance pays for it.
    It asks \$3 a month.
  reference_answer: 5% of \$40 is \$2. The insurance takes \$1 more than that.
  difficulty: 2
- key: what-it-costs-on-average-2
  concept: expected-value
  kind: check
  dimension: application
  format: steps
  solved:
  - Think of 100 users. How many does it hit?
  - What they pay together, shared out over all 100, is the average cost.
  - 'Smaller case: 10% of phones break, \$50 each. Of 10 phones, one breaks: \$50 over 10 phones is \$5 each.'
  parts:
  - kind: number
    ask: What does it cost a user on average, per month, in $?
    right: 3
    reply: 'Of 100 users, 2 pay \$150: \$300 ÷ 100 = \$3.'
    slips:
    - t: 150
      note: That’s what it costs when it happens. It happens to 2% only.
    - t: 2
      note: That’s the percentage. Take that share of the cost.
  - kind: number
    ask: So how much does the insurance keep per user and month, on average, in $?
    right: 2
    reply: 5 − 3 = 2.
    slips:
    - t: 5
      note: It also pays out. Take that off.
    - t: 3
      note: That’s what it pays out on average.
  - kind: choice
    ask: Who should still buy it?
    right:
    - Somebody who couldn’t pay $150 at once
    wrong:
    - t: Everybody, since it pays the whole cost
      note: On average you pay \$5 and get \$3 back.
    - t: Nobody, it costs more than it pays
      note: On average, yes. But what if one bad month would ruin you?
    reply: You pay a little extra, and the big loss can’t hit you.
  prompt: A broken pump happens to 2% of users each month and costs \$150 to put right. An insurance pays for it.
    It asks \$5 a month.
  reference_answer: 2% of \$150 is \$3. The insurance takes \$2 more than that.
  difficulty: 2
  case_of: what-it-costs-on-average
- key: what-it-costs-on-average-3
  concept: expected-value
  kind: check
  dimension: application
  format: steps
  solved:
  - Think of 100 users. How many does it hit?
  - What they pay together, shared out over all 100, is the average cost.
  - 'Smaller case: 10% of phones break, \$50 each. Of 10 phones, one breaks: \$50 over 10 phones is \$5 each.'
  parts:
  - kind: number
    ask: What does it cost a user on average, per year, in $?
    right: 30
    reply: 'Of 100 users, 10 pay \$300: \$3000 ÷ 100 = \$30.'
    slips:
    - t: 300
      note: That’s what it costs when it happens. It happens to 10% only.
    - t: 10
      note: That’s the percentage. Take that share of the cost.
  - kind: number
    ask: So how much does the insurance keep per user and year, on average, in $?
    right: 15
    reply: 45 − 30 = 15.
    slips:
    - t: 45
      note: It also pays out. Take that off.
    - t: 30
      note: That’s what it pays out on average.
  - kind: choice
    ask: Who should still buy it?
    right:
    - Somebody who couldn’t pay $300 at once
    wrong:
    - t: Everybody, since it pays the whole cost
      note: On average you pay \$45 and get \$30 back.
    - t: Nobody, it costs more than it pays
      note: On average, yes. But what if one bad month would ruin you?
    reply: You pay a little extra, and the big loss can’t hit you.
  prompt: A lost phone happens to 10% of users each year and costs \$300 to put right. An insurance pays for it.
    It asks \$45 a year.
  reference_answer: 10% of \$300 is \$30. The insurance takes \$15 more than that.
  difficulty: 2
  case_of: what-it-costs-on-average
- key: is-the-average-enough
  concept: expected-value
  kind: check
  dimension: application
  format: sort
  groups:
    Go by the average:
    - 1,000 small ads, each gains $2 on average
    - A shop insures 5,000 cheap lamps itself
    The average isn’t enough:
    - All your savings on one bet that gains on average
    - One flight that is on time on average
  replies:
  - piece: All your savings on one bet that gains on average
    note: Lose once, and there’s no next round.
  - piece: A shop insures 5,000 cheap lamps itself
    note: Every year some break, and the average comes true.
  prompt: You know the expected value. Is it enough to decide?
  reference_answer: The average comes true over many rounds. If you play once, or one loss ends everything, look
    at what can happen.
  difficulty: 2
- key: is-the-average-enough-2
  concept: expected-value
  kind: check
  dimension: application
  format: sort
  groups:
    Go by the average:
    - 10,000 emails, each brings $0.05
    - A bus line plans seats for a year
    The average isn’t enough:
    - Half a chance to double your only house
    - One exam with an average score of 70
  replies:
  - piece: Half a chance to double your only house
    note: And half a chance to sleep outside.
  - piece: 10,000 emails, each brings $0.05
    note: Over 10,000, about $500 is a safe bet.
  prompt: You know the expected value. Is it enough to decide?
  reference_answer: The average comes true over many rounds. If you play once, or one loss ends everything, look
    at what can happen.
  difficulty: 2
  case_of: is-the-average-enough
- key: is-the-average-enough-3
  concept: expected-value
  kind: check
  dimension: application
  format: sort
  groups:
    Go by the average:
    - A café throws away 3 cakes a day on average
    - A casino runs 1,000,000 rounds
    The average isn’t enough:
    - You play one round at that casino
    - One parachute works 99% of the time
  replies:
  - piece: You play one round at that casino
    note: You win or you lose. Nobody gets the average.
  - piece: One parachute works 99% of the time
    note: You jump once.
  prompt: You know the expected value. Is it enough to decide?
  reference_answer: The average comes true over many rounds. If you play once, or one loss ends everything, look
    at what can happen.
  difficulty: 2
  case_of: is-the-average-enough
- key: average-of-the-prizes
  concept: expected-value
  kind: check
  dimension: application
  format: steps
  code:
  - amounts = [0, 30]
  - chances = [0.9, 0.1]
  - cost = (amounts[0]+amounts[1]) / 2
  - 'print(cost)   # 15.0'
  solved:
  - Work the right answer out by hand first.
  - Say what each name holds, and in which unit.
  - Follow the numbers line by line until they part.
  - 'Smaller case: 3 of 4 tickets win nothing, one wins \$8. By hand: \$8 over 4 tickets is \$2. Code that says
    4 took (0 + 8) ÷ 2, as if half of them won.'
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 3
    miss: Of 10 users, one costs $30. What’s that per user? Which line ignores the chances?
    reply: Line 3 treats both as equally likely.
  - kind: fix
    ask: Fix it.
    text: cost = 0 * 0.9 + 30 * {{chances[1]}}
    tiles:
    - t: chances[0]
      note: 9 of 10 pay nothing. Only 1 of 10 costs $30.
    - t: '2'
      note: That’s $60. It can’t be more than the worst case.
    reply: 1 of 10 costs \$30, so \$3 each.
    typed:
    - cost = amounts[1] * chances[1]
    - cost = 30 * 0.1
    slips:
    - t: cost = 30 / 2
      note: That still treats both as equally likely.
  - kind: choice
    ask: When would $15 be right?
    right:
    - If half of all users claimed a refund
    wrong:
    - t: If a refund cost twice as much
      note: Then it would be $6.
    - t: If you had only two users, whatever they do
      note: Two users don’t change the chances.
    reply: A plain average counts every value equally often.
  prompt: 9 of 10 users never claim a refund. 1 of 10 claims \$30. The code says that a user costs you \$15 on average.
  reference_answer: 'Weigh each amount by its chance: 0 × 0.9 + 30 × 0.1 = 3.'
  difficulty: 2
- key: average-of-the-prizes-2
  concept: expected-value
  kind: check
  dimension: application
  format: steps
  code:
  - fast, slow = 1, 6
  - chance_fast = 0.8
  - chance_slow = 1 - chance_fast
  - average = (fast + slow) / 2
  - 'print(round(average, 2))   # 3.5'
  solved:
  - Work the right answer out by hand first.
  - Say what each name holds, and in which unit.
  - Follow the numbers line by line until they part.
  - 'Smaller case: 3 of 4 tickets win nothing, one wins \$8. By hand: \$8 over 4 tickets is \$2. Code that says
    4 took (0 + 8) ÷ 2, as if half of them won.'
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 4
    miss: Of 10 deliveries, 8 take 1 day and 2 take 6. Which line doesn’t know that?
    reply: Line 4 counts fast and slow equally.
  - kind: fix
    ask: Fix it.
    text: average = fast*0.8 + slow*{{chance_slow}}
    tiles:
    - t: chance_fast
      note: Then both count 80%, and that’s more than everybody.
    - t: '0.5'
      note: Slow ones are rarer than half.
    reply: '8 × 1 + 2 × 6 = 20 days for 10 deliveries: 2 each.'
    typed:
    - average = fast*chance_fast + slow*chance_slow
    - average = 1*0.8 + 6*0.2
    slips:
    - t: average = fast * 0.8
      note: The slow ones take time, too.
  - kind: choice
    ask: Why is 2 closer to 1 than to 6?
    right:
    - Most deliveries are fast
    wrong:
    - t: Slow deliveries don’t count
      note: They do. They pull it up from 1 to 2.
    - t: 1 is the smaller number
      note: If most were slow, it would be closer to 6.
    reply: Each value pulls as hard as it is likely.
  prompt: A delivery takes 1 day with a chance of 80%, and 6 days otherwise. The code says 3.5 days on average.
  reference_answer: 'Weigh by the chances: 1 × 0.8 + 6 × 0.2 = 2 days.'
  difficulty: 2
  case_of: average-of-the-prizes
- key: average-of-the-prizes-3
  concept: expected-value
  kind: check
  dimension: application
  format: steps
  code:
  - plants = [1, 2]
  - chances = [0.5, 0.5]
  - average = 1 * 0.5 + 2 * 0.5
  - 'print(average)   # 1.5'
  solved:
  - Work the right answer out by hand first.
  - Say what each name holds, and in which unit.
  - Follow the numbers line by line until they part.
  - 'Smaller case: 3 of 4 tickets win nothing, one wins \$8. By hand: \$8 over 4 tickets is \$2. Code that says
    4 took (0 + 8) ÷ 2, as if half of them won.'
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 0
    miss: Work it out by hand and compare. Sometimes the code is right.
    reply: Nothing’s wrong here.
  - kind: choice
    ask: How do you know it’s fine?
    right:
    - It’s an average, not one user
    wrong:
    - t: The code ran without an error
      note: Broken code often runs without one too.
    - t: It should be rounded up to 2
      note: Then 100 users would need 200 pots. They need 150.
    reply: 100 users add about 150 plants.
  prompt: 'Half of all users add 1 plant, and half add 2. A tester says: “1.5 must be a mistake. Nobody has one
    and a half plants!”'
  reference_answer: An expected value doesn’t have to be a value that can happen. For 100 users it means about 150
    plants.
  difficulty: 2
  case_of: average-of-the-prizes
- key: expected-recall-1
  concept: expected-value
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  text: Over many tickets, each {{10}} bring back about \$20. So one is worth {{\$2}} on average, although {{no
    single}} ticket ever pays that.
  decoys:
  - '20'
  - $10
  - every
  prompt: “1 ticket in 10 wins \$20, so a ticket is worth \$20 if you’re lucky and \$0 if not. Nobody can say more.”
    Finish your answer.
  reference_answer: Over ten tickets you get \$20 back, so \$2 each.
  difficulty: 1
- key: expected-recall-2
  concept: expected-value
  kind: end_check
  stage: recall
  dimension: recall
  format: numeric
  answer: 1
  tolerance: 0
  unit: $
  prompt: Every fourth customer buys a coffee for \$4. The others buy nothing. What does a customer bring on average,
    in \$?
  reference_answer: 4 customers bring \$4, so \$1 each.
  difficulty: 1
- key: expected-apply-1
  concept: expected-value
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 0
  tolerance: 0
  unit: points
  prompt: You guess on a test. 1 of 5 answers is right and gives 4 points. A wrong one costs 1 point. What does
    a guess bring on average, in points?
  reference_answer: 'Of 5 guesses, one brings 4 points and four cost 1 point each: 4 − 4 = 0.'
  difficulty: 2
- key: expected-apply-2
  concept: expected-value
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 50
  tolerance: 0
  unit: $
  prompt: A repair costs \$20 with a chance of 70% and \$120 otherwise. What do you expect to pay on average, in
    \$?
  reference_answer: 0.7 × 20 = 14 and 0.3 × 120 = 36. Together $50.
  difficulty: 2
- key: expected-distinguish-1
  concept: expected-value
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  groups:
    More than $5:
    - Half the time $12
    Exactly $5:
    - 1 time in 10 $50
    Less than $5:
    - 1 time in 100 $400
  replies:
  - piece: 1 time in 100 $400
    note: \$400 sounds great. Shared out over 100 games, it’s \$4.
  - piece: Half the time $12
    note: That’s $6 on average.
  prompt: Three games, each costs \$5. What do you get back on average, compared with \$5?
  reference_answer: Work out the average payout of each game.
  difficulty: 3
- key: expected-transfer-1
  concept: expected-value
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  options:
  - text: Wheat, because one bad year ends it all
    correct: true
  - text: Melons, because \$67 a year on average is more than \$50
    note: True for somebody who can wait for the average. This farm can’t.
  - text: It makes no difference in the long run
    note: With melons, there’s probably no long run.
  prompt: A farmer can plant wheat, which always earns \$50, or melons, which earn \$200 in 1 year of 3 and nothing
    otherwise. The farm goes under after one year without income. What do you advise?
  reference_answer: Melons earn more on average, but two years of three would end the farm.
  difficulty: 3
- key: expected-connect-1
  concept: expected-value
  kind: end_check
  stage: connect
  dimension: synthesis
  format: fix
  code: true
  lines:
  - price = 10
  - share_paying = 0.2
  - average = price / 2
  - print(average)
  wrong: 2
  fix: average = price * share_paying
  decoys:
  - average = price / share_paying
  - average = price * (1 - 0.2)
  replies:
  - piece: average = price / share_paying
    note: That’s \$50. Nobody pays more than \$10.
  prompt: '20% of users pay $10 a month, the others pay nothing. The code should print what a user brings on average:
    2.0. Fix the wrong line.'
  reference_answer: Only 20% pay, so take 20% of $10.
  difficulty: 3
---

## What is one ticket worth? {#part-1}
<!-- locator: Idea 1 -->
<!-- concept: expected-value -->
<!-- short -->

At the street fair, Sprout has a stand next to a raffle.

<!-- figure: 1 -->

### Buy them all
<!-- figure: 2 -->

### Share it out
<!-- figure: 3 -->

<!-- task: one-of-all-tickets -->

<!-- task: what-it-costs-on-average -->

## When the average isn’t enough {#part-2}
<!-- locator: Idea 2 -->
<!-- concept: expected-value -->
<!-- short -->

### One coin, all your savings
<!-- figure: 4 -->

<!-- task: is-the-average-enough -->

### Every value counts as often as it comes
<!-- task: average-of-the-prizes -->

### Tell a friend
Weigh each value by its chance, and add up. That’s what you get per round over many rounds. Just don’t bet the house on one.

Next puzzle: you know the average cost of a broken pump and of a dead plant. What if one often **causes** the other? Can you still add them?

## Expected value {#full-1}
<!-- locator: Full text -->

Ten tickets, one wins \$20. Nobody gets \$2. Still, \$2 is what a ticket is worth: buy all ten, and \$20 comes back, \$2 for each.

That’s the **expected value**. Multiply each value by its chance, and add everything up: 0 × 90% + 20 × 10% = 2.

A plain average of the possible values is wrong unless they’re all equally likely. Each value has to count as often as it comes up.

The expected value doesn’t have to be a value that can happen. If users add 1.5 plants on average, no user has one and a half. But 100 users add about 150.

## Where it stops working {#full-2}
<!-- locator: Full text -->

The average shows up over many rounds. In a single round you get one of the values, and that can be the worst one.

So look at two things: how often do you play, and can one loss end the game? A shop with 5,000 lamps doesn’t need insurance for them. A family with one house does, although the insurance costs more than it pays out on average.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Mean or expected value](https://openstax.org/books/introductory-statistics-2e/pages/4-2-mean-or-expected-value-and-standard-deviation) in Introductory Statistics 2e by OpenStax, a free textbook.
