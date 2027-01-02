---
slug: uptime-targets
title: Uptime targets
objectives:
- Turn a percentage into minutes per month, and minutes into money
- Choose the target that costs least in total, and say when it counts
concepts:
- downtime-budgets
exercises:
- key: which-plan
  concept: downtime-budgets
  kind: check
  dimension: application
  format: steps
  confidence: true
  code:
  - plan  up       down    price
  - A     99%      7.2 h   $100
  - B     99.9%    0.7 h   $250
  - C     99.99%   0.07 h  $1,500
  solved:
  - Hours lost × cost per hour, plus the price of the plan.
  - Do the same for each plan, and compare the totals.
  - 'Smaller case: insurance for \$50, against a loss of \$20?'
  parts:
  - kind: number
    ask: 'Plan A: what do the lost hours cost, in dollars a month?'
    right: 1440
    slips:
    - t: 200
      note: That’s one hour. It’s 7.2.
    - t: 1540
      note: That’s with the price of the plan. Here it’s only the lost hours.
    reply: 7.2 × 200.
  - kind: number
    ask: 'Plan B: what do the lost hours and the plan cost together, in dollars?'
    right: 390
    slips:
    - t: 140
      note: Those are the lost hours. The plan costs, too.
    - t: 250
      note: That’s the plan. The lost hours cost, too.
    reply: 0.7 × 200 = 140, and 250.
  - kind: choice
    ask: 'Plan C has only 0.07 hours. Dr. Osei: “We’ll take the best one!” What do you say?'
    right:
    - “It costs \$1,250 more, and saves about \$126”
    wrong:
    - t: “Good, you should never cut corners on safety”
      note: On safety, no. Here it’s about a few minutes of booking.
    - t: “No, nobody needs to be online that much”
      note: A hospital does, perhaps. So show the numbers.
    reply: 'B: 140 + 250. C: 14 + 1,500. The step from B to C isn’t worth it *for this clinic*.'
  prompt: 'An hour without bookings costs the clinic about $200. Three plans (made-up prices). Look at the third
    column: that’s how long the system may be down in a month.'
  reference_answer: The best plan is the one with the smallest *total*. Not the one with the most nines.
  difficulty: 2
- key: which-plan-2
  concept: downtime-budgets
  kind: check
  dimension: application
  format: steps
  confidence: true
  code:
  - plan  up       down    price
  - A     99%      7.2 h   $150
  - B     99.9%    0.7 h   $400
  - C     99.99%   0.07 h  $2,000
  solved:
  - Hours lost × cost per hour, plus the price of the plan.
  - Do the same for each plan, and compare the totals.
  - 'Smaller case: insurance for \$50, against a loss of \$20?'
  parts:
  - kind: number
    ask: 'Plan B: what do the lost hours cost, in dollars a month?'
    right: 3500
    slips:
    - t: 5000
      note: That’s a whole hour. It’s 0.7.
    - t: 3900
      note: That’s with the price of the plan. Here it’s only the lost hours.
    reply: 0.7 × 5,000.
  - kind: number
    ask: 'Plan C: what do the lost hours and the plan cost together, in dollars?'
    right: 2350
    slips:
    - t: 350
      note: Those are the lost hours. The plan costs, too.
    - t: 2000
      note: That’s the plan. The lost hours cost, too.
    reply: 0.07 × 5,000 = 350, and 2,000.
  - kind: choice
    ask: At the clinic, plan B was right. And here?
    right:
    - Plan C, as an hour costs far more here
    wrong:
    - t: Plan B, since the sums are the same ones
      note: The sums are. The $5,000 aren’t.
    - t: Plan A, since tickets aren’t about health
      note: It’s about $36,000 a month.
    reply: 'B: 3,900. C: 2,350. Same prices, other result.'
  prompt: A ticket shop sells for $5,000 an hour. Three plans (made-up prices).
  reference_answer: There’s no right number of nines. There’s only the question of what an hour costs.
  difficulty: 2
  case_of: which-plan
- key: by-minutes
  concept: downtime-budgets
  kind: check
  dimension: application
  format: order
  items:
  - 99.99% in a month
  - 99.9% in a month
  - Two hours of updates each month
  - 99% in a month
  decoys:
  - 100% in a month
  replies:
  - piece: 100% in a month
    note: Nobody can keep that promise. Something breaks sooner or later.
  - piece: Two hours of updates each month
    before: 99.9% in a month
    note: 99.9% is 43 minutes.
  prompt: How long is it down? Bring them into order, from the shortest to the longest.
  reference_answer: 4 minutes, 43 minutes, 2 hours, 7 hours.
  difficulty: 2
- key: by-minutes-2
  concept: downtime-budgets
  kind: check
  dimension: application
  format: order
  items:
  - 99.99% in a year
  - One hour a month
  - An hour and a half each month
  - A full day, once a year
  decoys:
  - Never, says the brochure
  replies:
  - piece: Never, says the brochure
    note: Then look in the small print for what they pay if it does.
  - piece: One hour a month
    before: 99.99% in a year
    note: An hour a month is 12 hours a year.
  prompt: 'Now over a whole year: how many hours is it down in total? Start with the fewest.'
  reference_answer: 53 minutes, 12 hours, 18 hours, 24 hours in a year.
  difficulty: 2
  case_of: by-minutes
- key: the-small-print
  concept: downtime-budgets
  kind: check
  dimension: application
  format: steps
  code:
  - we promise 99.9% per month
  - announced maintenance is not counted
  - 'if we miss it: 10% off the plan'
  solved:
  - Who counts, what counts, and what do you get if it’s broken?
  - What does the clinic lose, and what does it get back?
  - 'Smaller case: the train’s two hours late. You get $5 off your next ticket.'
  parts:
  - kind: line
    ask: Tap the line that lets the provider be down without breaking its promise.
    right: 2
    miss: Which line takes something out of the count?
    reply: Ten hours of maintenance don’t count, if it’s announced.
  - kind: number
    ask: The system’s down for 5 hours on a Monday. An hour costs the clinic \$200. The plan costs \$250. How much
      is the clinic left with as a loss, after the refund? In dollars.
    right: 975
    slips:
    - t: 1000
      note: There’s a small refund.
    - t: 25
      note: That’s the refund.
    reply: 5 × 200 = 1,000, minus 10% of 250.
  - kind: choice
    ask: So what’s a promise of 99.9% worth?
    right:
    - It shows what they aim at, not what you’d lose
    wrong:
    - t: It makes sure that it’s never down for longer
      note: It was. And you get $25.
    - t: Nothing at all, since it’s only on paper
      note: They have to pay if it’s broken often. That’s an incentive.
    reply: So you still need a plan of your own for Monday at 9.
  prompt: The provider’s contract. Look at what it promises.
  reference_answer: The refund is measured by what *you pay*, not by what *you lose*.
  difficulty: 3
- key: the-small-print-2
  concept: downtime-budgets
  kind: check
  dimension: application
  format: steps
  code:
  - 98% of deliveries on time
  - 'on time: within 30 minutes'
  - Saturdays are not counted
  solved:
  - Who counts, what counts, and what do you get if it’s broken?
  - What does the clinic lose, and what does it get back?
  - 'Smaller case: the train’s two hours late. You get $5 off your next ticket.'
  parts:
  - kind: line
    ask: Tap the line that lets the firm be late without breaking its promise.
    right: 3
    miss: Which line takes something out of the count?
    reply: Just when you need it most, it doesn’t count.
  - kind: number
    ask: 50 deliveries a month. How many may be late at 98%?
    right: 1
    slips:
    - t: 2
      note: 2% of 50, not 2 of 50.
    - t: 49
      note: Those are the ones on time.
    reply: 2% of 50.
  - kind: choice
    ask: That one is the wedding cake. What would you add to the contract?
    right:
    - That orders marked “event” count separately
    wrong:
    - t: That it’s 99% from now on
      note: Then it’s still the wedding cake, every other month.
    - t: That they’ll say sorry if it happens
      note: They’d do that anyway.
    reply: Not every minute and not every cake counts the same. Write down which ones do.
  prompt: 'A delivery firm promises a bakery: “98% on time.” Look at the contract.'
  reference_answer: An average treats all alike. Your worst moment doesn’t.
  difficulty: 3
  case_of: the-small-print
- key: uptime-recall-1
  concept: downtime-budgets
  kind: end_check
  stage: recall
  dimension: application
  format: numeric
  prompt: 99% of a month with 720 hours. For how many hours may it be down?
  reference_answer: 1% of 720.
  difficulty: 1
  answer: 7.2
  tolerance: 0.05
  unit: hours
- key: uptime-recall-2
  concept: downtime-budgets
  kind: end_check
  stage: recall
  dimension: application
  format: blanks
  prompt: What’s the right target? Finish the rule.
  reference_answer: A target without a price is only a wish.
  difficulty: 1
  text: Each further nine cuts the downtime to a {{tenth}} and costs more. Stop where the next nine costs {{more}}
    than it saves. For that, you need to know what an {{hour}} costs.
  decoys:
  - half
  - nothing
  - color
- key: uptime-recall-3
  concept: downtime-budgets
  kind: end_check
  stage: recall
  dimension: application
  format: sort
  prompt: Does it belong into an uptime target?
  reference_answer: The target says what has to hold. How it’s done comes later.
  difficulty: 2
  groups:
    'Yes':
    - How long it may be down
    - Who measures it, and where
    - Which hours count
    'No':
    - The brand of the server
  replies:
  - piece: Who measures it, and where
    note: If the provider measures inside its own building, the page may be up while nobody can get to it.
- key: uptime-apply-1
  concept: downtime-budgets
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: The clinic is open from 8 to 6 on weekdays. Updates take the page down for 30 minutes a month. What’s
    the cheapest way to lose fewer bookings?
  reference_answer: Same minutes, other hour. It costs nothing.
  difficulty: 2
  options:
  - text: Do the updates at 3 in the morning
    correct: true
  - text: Buy a plan with one more nine
    note: For 30 minutes that you can put where you like?
  - text: Do without the updates from now on
    note: Until one of them would’ve closed a hole.
- key: uptime-apply-2
  concept: downtime-budgets
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: 99.9% costs \$250. It leaves 0.7 hours a month. From what loss per hour on is a plan worth it that costs
    \$670 and is *hardly ever* down? Count it as 0 hours. In dollars.
  reference_answer: 670 − 250 = 420 more. 420 ÷ 0.7.
  difficulty: 4
  answer: 600
  tolerance: 0
  unit: dollars
- key: uptime-distinguish-1
  concept: downtime-budgets
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Same 43 minutes. Does it hurt the clinic much or little?
  reference_answer: The percentage is the same in all three cases.
  difficulty: 3
  groups:
    Much:
    - Monday, 8 am, in one piece
    - One minute, each time someone taps “book”
    Little:
    - Sunday, 3 am, in one piece
  replies:
  - piece: One minute, each time someone taps “book”
    note: On paper that’s hardly any downtime at all. To patients it’s always broken.
- key: uptime-transfer-1
  concept: downtime-budgets
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: A town plans for snow. One plow keeps the roads clear on 98 of 100 days. A second one would make it 99.
    What do you need to know first?
  reference_answer: For a village with a hospital, it’s a different sum than for one with a ski lift.
  difficulty: 3
  options:
  - text: What a day with snowed-in roads costs
    correct: true
  - text: How many plows the next town has
    note: It may have more hills.
  - text: How much snow fell in the last century
    note: Good for the 98. It doesn’t tell you whether the 2 days matter.
- key: uptime-connect-1
  concept: downtime-budgets
  kind: end_check
  stage: connect
  dimension: synthesis
  format: fix
  prompt: One line of the plan is a wish and not a target. Fix it.
  reference_answer: A number that can be missed is one that can be kept.
  difficulty: 3
  lines:
  - 'Bookings: 99.9% a month'
  - Measured from outside, 8 to 6
  - 'X-rays: always available'
  wrong: 2
  fix: 'X-rays: back within 4 hours'
  decoys:
  - 'X-rays: as good as possible'
  - 'X-rays: 100%, from June on'
  replies:
  - piece: 'X-rays: as good as possible'
    note: Who’d check that?
  - piece: 'X-rays: 100%, from June on'
    note: In June, disks break, too.
---

## Almost a hundred {#part-1}
<!-- locator: Idea 1 -->
<!-- concept: downtime-budgets -->
<!-- short -->

The new system is running. The contract with the provider is on the table. Dr. Osei is pleased with a number.

<!-- figure: 1 -->

### Three targets
<!-- figure: 2 -->

### One more nine?
<!-- figure: 3 -->

<!-- task: by-minutes -->

<!-- task: which-plan -->

## 43 minutes, and 43 minutes {#part-2}
<!-- locator: Idea 2 -->
<!-- concept: downtime-budgets -->
<!-- short -->

### The same number twice
<!-- figure: 4 -->

<!-- task: the-small-print -->

### Tell a friend
Percent into **minutes**, minutes into **money**, and then compare with the price. Say *when* it counts. 100% isn’t a target. It’s a sentence from a brochure.

Next puzzle: for the minutes that it’s down, you’ve got a target. But one day at 5 pm, **the whole database is gone**. How much of today can you get back?

## Nines and minutes {#full-1}
<!-- locator: Full text -->

For a month of 30 days, so 43,200 minutes:

| Target | Down per month | Down per year |
|---|---|---|
| 99% | 7 h 12 min | 3.7 days |
| 99.5% | 3 h 36 min | 1.8 days |
| 99.9% | 43 min | 8.8 h |
| 99.95% | 22 min | 4.4 h |
| 99.99% | 4.3 min | 53 min |

With 4 minutes a month, no human being can fix anything by hand: before someone’s awake and logged in, the budget’s gone. From there on, machines have to switch over by themselves, and it all has to be there twice. That’s why this step costs so much.

## A budget that you may spend {#full-2}
<!-- locator: Full text -->

Google’s engineers look at the missing 0.1% as an **error budget**. As long as some of it is left, you may take risks: release something new, try something out. Once it’s used up, the next weeks are for repairs.

That settles an old argument. Some people want to change a lot, others want nothing to break. With the budget, both look at the same number.

There’s a thought behind it that sounds odd at first: a service that’s *better* than promised is giving something away. It could’ve been built faster or cheaper. And its users get used to it.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Embracing Risk](https://sre.google/sre-book/embracing-risk/) why Google doesn’t aim for 100%.
- [Service Level Objectives](https://sre.google/sre-book/service-level-objectives/) how to choose a target and measure it.
