---
slug: uniform-and-binomial
title: Uniform and binomial distributions
objectives:
- Work out the chance of an exact count
- Notice when tries aren’t like coins
concepts:
- binomial-distribution
exercises:
- key: exactly-this-many
  concept: binomial-distribution
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - Write down one way it can happen, as yes and no.
  - Every order with the same number of yeses has the same chance. Count the orders, then multiply.
  - 'Smaller case: 2 coins, exactly 1 head. Orders: HT and TH, 25% each. Together 50%.'
  parts:
  - kind: number
    ask: 'In how many orders can it happen? One of them is: yes, no, no.'
    right: 3
    reply: 3 ways to choose which 1 of 3.
    slips:
    - t: 1
      note: That’s only the order in the example. Which others are there?
    - t: 4
      note: Write them all down. Which places get a “yes”?
  - kind: number
    ask: The chance of one such order, in %?
    right: 12.8
    reply: 0.2 × 0.8 × 0.8 = 0.128, so 12.8%.
    slips:
    - t: 20
      note: You also need the 2 that stay closed.
  - kind: number
    ask: So the chance of exactly 1, in %?
    right: 38.4
    reply: 3 × 12.8 = 38.4.
    slips:
    - t: 12.8
      note: That’s a single order. There are 3.
  prompt: 3 emails go out. Each one gets opened with a chance of 20%, separately. How often do exactly 1 of them?
  reference_answer: '3 orders, each with 12.8%: 3 × 12.8 = 38.4%.'
  difficulty: 2
- key: exactly-this-many-2
  concept: binomial-distribution
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - Write down one way it can happen, as yes and no.
  - Every order with the same number of yeses has the same chance. Count the orders, then multiply.
  - 'Smaller case: 2 coins, exactly 1 head. Orders: HT and TH, 25% each. Together 50%.'
  parts:
  - kind: number
    ask: 'In how many orders can it happen? One of them is: yes, yes, no, no.'
    right: 6
    reply: 6 ways to choose which 2 of 4.
    slips:
    - t: 1
      note: That’s only the order in the example. Which others are there?
    - t: 8
      note: Write them all down. Which places get a “yes”?
  - kind: number
    ask: The chance of one such order, in %?
    right: 6.25
    reply: 0.5 × 0.5 × 0.5 × 0.5 = 0.0625, so 6.25%.
    slips:
    - t: 25
      note: You also need the 2 that don’t.
  - kind: number
    ask: So the chance of exactly 2, in %?
    right: 37.5
    reply: 6 × 6.25 = 37.5.
    slips:
    - t: 6.25
      note: That’s a single order. There are 6.
  prompt: 4 seeds lie in a pot. Each one sprouts with a chance of 50%, separately. How often do exactly 2 of them?
  reference_answer: '6 orders, each with 6.25%: 6 × 6.25 = 37.5%.'
  difficulty: 2
  case_of: exactly-this-many
- key: exactly-this-many-3
  concept: binomial-distribution
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - Write down one way it can happen, as yes and no.
  - Every order with the same number of yeses has the same chance. Count the orders, then multiply.
  - 'Smaller case: 2 coins, exactly 1 head. Orders: HT and TH, 25% each. Together 50%.'
  parts:
  - kind: number
    ask: 'In how many orders can it happen? One of them is: yes, yes, no.'
    right: 3
    reply: 3 ways to choose which 2 of 3.
    slips:
    - t: 1
      note: That’s only the order in the example. Which others are there?
    - t: 6
      note: Write them all down. Which places get a “yes”?
  - kind: number
    ask: The chance of one such order, in %?
    right: 8.1
    reply: 0.9 × 0.9 × 0.1 = 0.081, so 8.1%.
    slips:
    - t: 81
      note: You also need the 1 that come late.
  - kind: number
    ask: So the chance of exactly 2, in %?
    right: 24.3
    reply: 3 × 8.1 = 24.3.
    slips:
    - t: 8.1
      note: That’s a single order. There are 3.
  prompt: 3 parcels are on their way. Each one arrives in time with a chance of 90%, separately. How often do exactly
    2 of them?
  reference_answer: '3 orders, each with 8.1%: 3 × 8.1 = 24.3%.'
  difficulty: 2
  case_of: exactly-this-many
- key: flat-hump-or-neither
  concept: binomial-distribution
  kind: check
  dimension: application
  format: sort
  groups:
    All equally likely:
    - The last digit of a raffle ticket
    Counts yeses in separate tries:
    - Heads in 20 coin throws
    Neither:
    - Sunny days in a row from today
  replies:
  - piece: Sunny days in a row from today
    note: Today’s weather carries over to tomorrow, so the tries are linked.
  - piece: Heads in 20 coin throws
    note: 10 is far likelier than 20. That isn’t flat.
  prompt: What kind of chances does each number have?
  reference_answer: 'Flat: a fair draw among equal values. Counting yeses needs a fixed number of tries, the same
    chance each time, and no links.'
  difficulty: 2
- key: flat-hump-or-neither-2
  concept: binomial-distribution
  kind: check
  dimension: application
  format: sort
  groups:
    All equally likely:
    - One throw of a fair dice
    Counts yeses in separate tries:
    - Sixes in 30 throws of a dice
    Neither:
    - A grown-up’s height
  replies:
  - piece: A grown-up’s height
    note: It isn’t a count of yeses, and middle heights are commoner.
  prompt: What kind of chances does each number have?
  reference_answer: 'Flat: a fair draw among equal values. Counting yeses needs a fixed number of tries, the same
    chance each time, and no links.'
  difficulty: 2
  case_of: flat-hump-or-neither
- key: flat-hump-or-neither-3
  concept: binomial-distribution
  kind: check
  dimension: application
  format: sort
  groups:
    All equally likely:
    - Which of 12 eggs breaks first
    Counts yeses in separate tries:
    - Faulty lamps in a box of 50
    Neither:
    - Passengers who miss a late bus
  replies:
  - piece: Passengers who miss a late bus
    note: They miss it together. Linked tries don’t count like coins.
  prompt: What kind of chances does each number have?
  reference_answer: 'Flat: a fair draw among equal values. Counting yeses needs a fixed number of tries, the same
    chance each time, and no links.'
  difficulty: 2
  case_of: flat-hump-or-neither
- key: what-breaks-the-rule
  concept: binomial-distribution
  kind: check
  dimension: application
  format: steps
  code:
  - 10 friends are invited
  - each comes with a chance of 80%
  - if it rains, nobody comes
  - nobody else may join
  solved:
  - The rule needs a fixed number of tries, one chance for all, and no links.
  - 'Ask for each line: does one result change another one, or is one try different from the rest?'
  - 'Smaller case: 2 lamps on one cable. Exactly one dark? By the rule often, in truth never: both go out together.'
  parts:
  - kind: line
    ask: Tap the line that spoils the rule “count the orders, then multiply”.
    right: 3
    miss: Which line makes the friends act together?
    reply: Rain hits all of them at once.
    isLog: true
  - kind: choice
    ask: What does it break?
    right:
    - The tries are linked
    wrong:
    - t: The number of tries isn’t fixed
      note: It’s 10.
    - t: Nobody knows the chance
      note: 80%, says line 2.
    reply: One cloud decides for everybody.
  - kind: choice
    ask: What will you really see?
    right:
    - Often 0, and otherwise nearly all
    wrong:
    - t: Almost always exactly 8
      note: Even without rain, 8 comes up in only about 30% of cases.
    - t: Each number equally often
      note: 1 or 2 friends is very rare. Rain means 0.
    reply: Links push results to the ends.
  prompt: 10 friends are invited to a picnic. You want the chance that exactly 8 come.
  reference_answer: The rain links the friends. Expect 0 on wet days and about 8 on dry ones.
  difficulty: 3
- key: what-breaks-the-rule-2
  concept: binomial-distribution
  kind: check
  dimension: application
  format: steps
  code:
  - 20 throws
  - 'fresh: each hits in 90% of cases'
  - 'tired: only in 60%'
  - nobody disturbs the throws
  solved:
  - The rule needs a fixed number of tries, one chance for all, and no links.
  - 'Ask for each line: does one result change another one, or is one try different from the rest?'
  - 'Smaller case: 2 lamps on one cable. Exactly one dark? By the rule often, in truth never: both go out together.'
  parts:
  - kind: line
    ask: Tap the line that spoils the rule “count the orders, then multiply”.
    right: 3
    miss: Is one throw like the other? Which line says no?
    reply: Tired throws hit less often.
    isLog: true
  - kind: choice
    ask: What does it break?
    right:
    - The chance changes
    wrong:
    - t: The number of tries isn’t fixed
      note: It’s 20.
    - t: The tries are linked
      note: No throw changes another one. Time does.
    reply: One percentage for all 20 isn’t enough.
  - kind: choice
    ask: What will you really see?
    right:
    - More hits early, fewer late
    wrong:
    - t: The same number of hits in each half
      note: At 90% and at 60%?
    - t: Exactly 15 hits every time
      note: 75% on average still varies.
    reply: Work out the two halves separately.
  prompt: A player throws 20 free throws. You want the chance of exactly 15 hits.
  reference_answer: The chance drops from 90% to 60%. Treat fresh and tired throws separately.
  difficulty: 3
  case_of: what-breaks-the-rule
- key: what-breaks-the-rule-3
  concept: binomial-distribution
  kind: check
  dimension: application
  format: steps
  code:
  - each door buys with 10%
  - the doors don’t know each other
  - you stop after the second sale
  - you start at 5 o’clock
  solved:
  - The rule needs a fixed number of tries, one chance for all, and no links.
  - 'Ask for each line: does one result change another one, or is one try different from the rest?'
  - 'Smaller case: 2 lamps on one cable. Exactly one dark? By the rule often, in truth never: both go out together.'
  parts:
  - kind: line
    ask: Tap the line that spoils the rule “count the orders, then multiply”.
    right: 3
    miss: How many tries are there? Which line leaves that open?
    reply: You don’t know how many doors it will take.
    isLog: true
  - kind: choice
    ask: What does it break?
    right:
    - The number of tries isn’t fixed
    wrong:
    - t: The chance changes
      note: It’s 10% at each door.
    - t: The tries are linked
      note: They don’t know each other.
    reply: With a fixed number of doors, you could count orders.
  - kind: choice
    ask: What will you really see?
    right:
    - Always 2 sales, but never the same number of doors
    wrong:
    - t: Always 20 doors
      note: 20 on average. It may be 2, or 60.
    - t: 2 sales in 10% of evenings
      note: You only stop once you have 2.
    reply: Here luck picks the doors, not the sales.
  prompt: You knock on doors until somebody buys cookies, twice. You want the chance of exactly 2 sales in the evening.
  reference_answer: You stop after 2 sales, so the sales are fixed and the doors are random. That needs another
    rule.
  difficulty: 3
  case_of: what-breaks-the-rule
- key: count-the-orders
  concept: binomial-distribution
  kind: check
  dimension: application
  format: steps
  code:
  - one_order = 0.5 * 0.5 * 0.5
  - orders = 1
  - 'print(one_order * orders)  # 0.125'
  solved:
  - Work the right answer out by hand first.
  - Say what each name holds, and in which unit.
  - Follow the numbers line by line until they part.
  - 'Smaller case: 2 coins, exactly 1 head. One order is 0.5 × 0.5 = 0.25, and there are two orders, HT and TH.
    Together 0.5.'
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 2
    miss: Write down all results with one head. Is there only one?
    reply: 'HTT, THT and TTH: three orders.'
  - kind: fix
    ask: Fix it.
    text: orders = {{3}}
    tiles:
    - t: '2'
      note: Heads can be first, second or third.
    - t: '8'
      note: That counts every result, also three heads.
    reply: 3 × 12.5% = 37.5%.
    typed: []
    slips:
    - t: orders = 6
      note: HTT, THT, TTH. Are there more?
  - kind: choice
    ask: When is 1 the right number of orders?
    right:
    - For three heads
    wrong:
    - t: For two heads
      note: 'HHT, HTH, THH: three again.'
    - t: If the coins aren’t fair
      note: Fair or not, one head has three orders.
    reply: HHH is a single order.
  prompt: Three coins. The code says that exactly one head comes up in 12.5% of throws.
  reference_answer: One head has three orders, and each comes up in 12.5%. Together 37.5%.
  difficulty: 2
- key: count-the-orders-2
  concept: binomial-distribution
  kind: check
  dimension: application
  format: steps
  code:
  - opened = 0.2
  - nobody = opened ** 10
  - 'print(round(nobody, 3))  # 0.0'
  solved:
  - Work the right answer out by hand first.
  - Say what each name holds, and in which unit.
  - Follow the numbers line by line until they part.
  - 'Smaller case: 2 coins, exactly 1 head. One order is 0.5 × 0.5 = 0.25, and there are two orders, HT and TH.
    Together 0.5.'
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 2
    miss: With 20% each, is it that rare that nobody opens one?
    reply: 0.2 to the power of 10 means that all ten are opened.
  - kind: fix
    ask: Fix it.
    text: nobody = {{(1 - opened)}} ** 10
    tiles:
    - t: opened * 2
      note: 'Nobody means: ten times not opened.'
    - t: 10 * opened
      note: That’s 2. A chance can’t be above 1.
    reply: 0.8 to the power of 10 is about 0.107.
    typed:
    - nobody = (1 - 0.2)**10
    - nobody = 0.8**10
    slips:
    - t: nobody = 1 - opened ** 10
      note: That’s the chance that not all ten are opened.
  - kind: choice
    ask: How do you get the chance of at least one?
    right:
    - 100% minus the chance of nobody
    wrong:
    - t: 10 × 20%, one for each email
      note: That’s 200%.
    - t: 20%, like for one email alone
      note: With ten tries it’s much likelier.
    reply: About 89%.
  prompt: 10 emails, each opened with a chance of 20%. The code says that it never happens that nobody opens one.
  reference_answer: '“Nobody” needs ten noes: 0.8 to the power of 10, about 10.7%.'
  difficulty: 2
  case_of: count-the-orders
- key: count-the-orders-3
  concept: binomial-distribution
  kind: check
  dimension: application
  format: steps
  code:
  - sides = [1, 2, 3, 4, 5, 6]
  - chance = 1 / len(sides)
  - 'print(round(chance, 2))   # 0.17'
  solved:
  - Work the right answer out by hand first.
  - Say what each name holds, and in which unit.
  - Follow the numbers line by line until they part.
  - 'Smaller case: 2 coins, exactly 1 head. One order is 0.5 × 0.5 = 0.25, and there are two orders, HT and TH.
    Together 0.5.'
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 0
    miss: Work it out by hand and compare. Sometimes the code is right.
    reply: Nothing’s wrong here.
  - kind: choice
    ask: How do you know it’s fine?
    right:
    - One dice is flat, without a middle
    wrong:
    - t: The code ran without an error
      note: Broken code often runs without one too.
    - t: 6 is likelier, since it’s the largest
      note: The sides don’t know their numbers.
    reply: Only the **sum** of several dice piles up in the middle.
  prompt: 'A fair dice. A tester says: “4 must be likelier than 6, because it’s closer to the average of 3.5!”'
  reference_answer: Every side comes up in about 17% of throws. An average of 3.5 doesn’t pull single throws toward
    it.
  difficulty: 2
  case_of: count-the-orders
- key: binomial-recall-1
  concept: binomial-distribution
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  text: Five is the {{likeliest}} count. But it comes up in only {{about a quarter}} of rounds, and four or six
    are {{almost as}} common.
  decoys:
  - only possible
  - nine tenths
  - never
  prompt: “Ten coins show five heads on average, so they nearly always show five.” Finish your answer.
  reference_answer: Exactly five comes up in about 1 of 4 rounds.
  difficulty: 1
- key: binomial-recall-2
  concept: binomial-distribution
  kind: end_check
  stage: recall
  dimension: recall
  format: numeric
  answer: 12.5
  tolerance: 0
  unit: '%'
  prompt: A drawer holds 8 different socks, and you grab one in the dark. What’s the chance of the red one, in %?
  reference_answer: 'All eight are equally likely: 100 ÷ 8 = 12.5.'
  difficulty: 1
- key: binomial-apply-1
  concept: binomial-distribution
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 37.5
  tolerance: 0
  unit: '%'
  prompt: You guess at 3 questions with 2 options each. What’s the chance of exactly 2 right ones, in %?
  reference_answer: Three orders with 12.5% each.
  difficulty: 2
- key: binomial-apply-2
  concept: binomial-distribution
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 18
  tolerance: 0
  unit: '%'
  prompt: Two lamps each fail this year with a chance of 10%, separately. What’s the chance of exactly one failure,
    in %?
  reference_answer: '10% of 90% is 9%, and there are two orders: 18%.'
  difficulty: 2
- key: binomial-distinguish-1
  concept: binomial-distribution
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  groups:
    'Yes':
    - Left-handers among 30 strangers
    - Broken eggs from 12 farms
    'No':
    - Flu cases in one family
    - Throws until the first six
  replies:
  - piece: Flu cases in one family
    note: They catch it from each other.
  - piece: Throws until the first six
    note: The number of throws isn’t fixed.
  prompt: Can you count this like coin throws?
  reference_answer: You need a fixed number of tries, one chance for all, and no links.
  difficulty: 3
- key: binomial-transfer-1
  concept: binomial-distribution
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  options:
  - text: That works about 1 time in 20
    correct: true
  - text: You’ll get 5 right, for sure
    note: 5 is likeliest, but only in a quarter of cases.
  - text: That works every second time
    note: One question does. Eight or more of ten is much rarer.
  prompt: A quiz has 10 true-or-false questions. You need 8 right ones to pass. A friend wants to guess. What do
    you say?
  reference_answer: '56 of 1,024 results have 8 or more right: about 5%.'
  difficulty: 3
- key: binomial-connect-1
  concept: binomial-distribution
  kind: end_check
  stage: connect
  dimension: synthesis
  format: fix
  code: true
  lines:
  - six = 1 / 6
  - one_order = six * (1 - six)
  - exactly_one = one_order
  - print(round(exactly_one * 100, 1))
  wrong: 2
  fix: exactly_one = 2 * one_order
  decoys:
  - exactly_one = one_order ** 2
  - exactly_one = six + six
  replies:
  - piece: exactly_one = six + six
    note: That’s 33.3% and counts a double six twice.
  prompt: 'The code should print the chance of exactly one six in two throws, in %: 27.8. Fix the wrong line.'
  reference_answer: 'Six first or six second: two orders.'
  difficulty: 3
---

## Exactly five? {#part-1}
<!-- locator: Idea 1 -->
<!-- concept: binomial-distribution -->
<!-- short -->

In a break, your friend throws ten coins again and again.

<!-- figure: 1 -->

### Throw them
<!-- figure: 2 -->

### More ways to be average
<!-- figure: 3 -->

<!-- task: exactly-this-many -->

<!-- task: flat-hump-or-neither -->

## When tries aren’t coins {#part-2}
<!-- locator: Idea 2 -->
<!-- concept: binomial-distribution -->
<!-- short -->

<!-- task: what-breaks-the-rule -->

<!-- task: count-the-orders -->

### Tell a friend
One fair dice is flat. Count yeses in many separate tries, and the middle wins, because more orders lead there.

Next puzzle: letters can come at any second. There are no tries to count. How do you get the chance of **none** in an hour?

## Flat and humped {#full-1}
<!-- locator: Full text -->

A fair dice is **uniform**: each side has the same chance. Its chart is flat.

Count how many of several tries succeed, and you get the **binomial** distribution. Three emails, each opened with 20%: how often is exactly one opened? One order is yes, no, no: 0.2 × 0.8 × 0.8 = 0.128. The yes can be first, second or third, so there are three orders: 3 × 12.8 = 38.4%.

The middle counts come up more often, because more orders lead to them. With ten coins, exactly one order gives ten heads, and 252 orders give five.

## Where it stops working {#full-2}
<!-- locator: Full text -->

The count works only if the number of tries is fixed, each try has the same chance, and no try changes another.

Links are the usual trouble. If rain keeps all friends at home at once, then “nobody comes” is far more common than the rule says. Before you multiply, ask what could hit all tries together.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Binomial distribution](https://openstax.org/books/introductory-statistics-2e/pages/4-3-binomial-distribution) in Introductory Statistics 2e by OpenStax, a free textbook.
- [Seeing Theory](https://seeing-theory.brown.edu/) from Brown University, where you can play with many distributions.
