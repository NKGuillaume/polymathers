---
slug: why-expected-values-add-up
title: Why expected values add up
objectives:
- Get the average of a total from its parts
- Tell a total from “at least one”, where the link matters
concepts:
- adding-averages
exercises:
- key: their-own-hat
  concept: adding-averages
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - Forget the crowd. Look at one person.
  - Write 1 if they get their own, and 0 if not. The average of that is the chance. Then add up everybody.
  - 'Smaller case: 2 people, 2 hats. Half the time both are right, half the time none. On average 1, and that’s
    2 × 50%.'
  parts:
  - kind: number
    ask: Chance that one of them gets their own, in %?
    right: 10
    reply: 1 of 10 is 10%.
    slips:
    - t: 50
      note: Own or not own, but not equally likely.
  - kind: number
    ask: How many get their own back on average?
    right: 1
    reply: '10 people, each 10%: 10 × 10% is 1.'
    slips:
    - t: 0
      note: Sometimes nobody does. But often somebody does.
    - t: 5
      note: That would need a chance of 50% each.
  - kind: choice
    ask: If Ana has Bo’s, Bo can’t have his own. Does that spoil the sum?
    right:
    - No, sums don’t mind links
    wrong:
    - t: Yes, linked things can’t be added
      note: Linked chances can’t be multiplied. Adding averages is fine.
    - t: Yes, unless they take turns one by one
      note: The order changes nothing either.
    reply: That’s what makes this rule so strong.
  prompt: 10 friends drop their coats on one bed. In the dark, each takes one at random.
  reference_answer: Each one gets their own with a chance of 1 in 10, 10%. 10 times that is 1, whatever 10 is.
  difficulty: 2
- key: their-own-hat-2
  concept: adding-averages
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - Forget the crowd. Look at one person.
  - Write 1 if they get their own, and 0 if not. The average of that is the chance. Then add up everybody.
  - 'Smaller case: 2 people, 2 hats. Half the time both are right, half the time none. On average 1, and that’s
    2 × 50%.'
  parts:
  - kind: number
    ask: Chance that one of them gets their own, in %?
    right: 5
    reply: 1 of 20 is 5%.
    slips:
    - t: 20
      note: There are 20, and only one is the right one.
    - t: 50
      note: Own or not own, but not equally likely.
  - kind: number
    ask: How many get their own back on average?
    right: 1
    reply: '20 people, each 5%: 20 × 5% is 1.'
    slips:
    - t: 0
      note: Sometimes nobody does. But often somebody does.
    - t: 10
      note: That would need a chance of 50% each.
  - kind: choice
    ask: If Ana has Bo’s, Bo can’t have his own. Does that spoil the sum?
    right:
    - No, sums don’t mind links
    wrong:
    - t: Yes, linked things can’t be added
      note: Linked chances can’t be multiplied. Adding averages is fine.
    - t: Yes, unless they take turns one by one
      note: The order changes nothing either.
    reply: That’s what makes this rule so strong.
  prompt: 20 children drop their identical boots by the door. In the dark, each takes one at random.
  reference_answer: Each one gets their own with a chance of 1 in 20, 5%. 20 times that is 1, whatever 20 is.
  difficulty: 2
  case_of: their-own-hat
- key: their-own-hat-3
  concept: adding-averages
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - Forget the crowd. Look at one person.
  - Write 1 if they get their own, and 0 if not. The average of that is the chance. Then add up everybody.
  - 'Smaller case: 2 people, 2 hats. Half the time both are right, half the time none. On average 1, and that’s
    2 × 50%.'
  parts:
  - kind: number
    ask: Chance that one of them gets their own, in %?
    right: 20
    reply: 1 of 5 is 20%.
    slips:
    - t: 5
      note: There are 5, and only one is the right one.
    - t: 50
      note: Own or not own, but not equally likely.
  - kind: number
    ask: How many get their own back on average?
    right: 1
    reply: '5 people, each 20%: 5 × 20% is 1.'
    slips:
    - t: 0
      note: Sometimes nobody does. But often somebody does.
    - t: 2.5
      note: That would need a chance of 50% each.
  - kind: choice
    ask: If Ana has Bo’s, Bo can’t have his own. Does that spoil the sum?
    right:
    - No, sums don’t mind links
    wrong:
    - t: Yes, linked things can’t be added
      note: Linked chances can’t be multiplied. Adding averages is fine.
    - t: Yes, unless they take turns one by one
      note: The order changes nothing either.
    reply: That’s what makes this rule so strong.
  prompt: 5 guests drop their phones into one bowl. In the dark, each takes one at random.
  reference_answer: Each one gets their own with a chance of 1 in 5, 20%. 5 times that is 1, whatever 5 is.
  difficulty: 2
  case_of: their-own-hat
- key: failures-or-bad-days
  concept: adding-averages
  kind: check
  dimension: application
  format: steps
  solved:
  - Are you asked for failures, or for days?
  - Failures just add up. Days with two failures count once.
  - 'Smaller case: on 10 days, A fails twice and B twice, on the same 2 days. 4 failures, but only 2 bad days.'
  parts:
  - kind: number
    ask: How many failures are there in 100 days, both counted?
    right: 16
    reply: 10 + 6 = 16.
    slips:
    - t: 12
      note: That counts days. On some days, two things fail.
    - t: 60
      note: “And” is for chances. Here you count failures.
  - kind: number
    ask: On how many days does at least one fail?
    right: 12
    reply: 16 − 4 = 12.
    slips:
    - t: 16
      note: On 4 of them both fail, and each of those is counted twice.
    - t: 4
      note: That’s both at once.
  - kind: choice
    ask: You cut the link, and each fails as often as before. What changes?
    right:
    - More bad days, as many failures
    wrong:
    - t: There will be fewer failures in all of them
      note: Still 10 and 6. Only the days change.
    - t: Nothing changes
      note: The failures spread out over more days.
    reply: The sum doesn’t care about the link. The days do.
  prompt: In 100 days, the pump fails on 10 and the lamp on 6. Both hang on one cable, so they fail together on
    4.
  reference_answer: 'Failures: 10 + 6 = 16, linked or not. Days with at least one: 16 − 4 = 12.'
  difficulty: 2
- key: failures-or-bad-days-2
  concept: adding-averages
  kind: check
  dimension: application
  format: steps
  solved:
  - Are you asked for failures, or for days?
  - Failures just add up. Days with two failures count once.
  - 'Smaller case: on 10 days, A fails twice and B twice, on the same 2 days. 4 failures, but only 2 bad days.'
  parts:
  - kind: number
    ask: How many failures are there in 200 days, both counted?
    right: 50
    reply: 30 + 20 = 50.
    slips:
    - t: 35
      note: That counts days. On some days, two things fail.
    - t: 600
      note: “And” is for chances. Here you count failures.
  - kind: number
    ask: On how many days does at least one fail?
    right: 35
    reply: 50 − 15 = 35.
    slips:
    - t: 50
      note: On 15 of them both fail, and each of those is counted twice.
    - t: 15
      note: That’s both at once.
  - kind: choice
    ask: You cut the link, and each fails as often as before. What changes?
    right:
    - More bad days, as many failures
    wrong:
    - t: There will be fewer failures in all of them
      note: Still 30 and 20. Only the days change.
    - t: Nothing changes
      note: The failures spread out over more days.
    reply: The sum doesn’t care about the link. The days do.
  prompt: In 200 days, the website fails on 30 and the app on 20. Both use one server, so they fail together on
    15.
  reference_answer: 'Failures: 30 + 20 = 50, linked or not. Days with at least one: 50 − 15 = 35.'
  difficulty: 2
  case_of: failures-or-bad-days
- key: failures-or-bad-days-3
  concept: adding-averages
  kind: check
  dimension: application
  format: steps
  solved:
  - Are you asked for failures, or for days?
  - Failures just add up. Days with two failures count once.
  - 'Smaller case: on 10 days, A fails twice and B twice, on the same 2 days. 4 failures, but only 2 bad days.'
  parts:
  - kind: number
    ask: How many failures are there in 50 school days, both counted?
    right: 13
    reply: 8 + 5 = 13.
    slips:
    - t: 10
      note: That counts days. On some days, two things fail.
    - t: 40
      note: “And” is for chances. Here you count failures.
  - kind: number
    ask: On how many school days does at least one fail?
    right: 10
    reply: 13 − 3 = 10.
    slips:
    - t: 13
      note: On 3 of them both fail, and each of those is counted twice.
    - t: 3
      note: That’s both at once.
  - kind: choice
    ask: You cut the link, and each fails as often as before. What changes?
    right:
    - More bad days, as many failures
    wrong:
    - t: There will be fewer failures in all of them
      note: Still 8 and 5. Only the days change.
    - t: Nothing changes
      note: The failures spread out over more days.
    reply: The sum doesn’t care about the link. The days do.
  prompt: In 50 school days, Ana fails on 8 and Bo on 5. Ana and Bo ride one bus, so they fail together on 3.
  reference_answer: 'Failures: 8 + 5 = 13, linked or not. Days with at least one: 13 − 3 = 10.'
  difficulty: 2
  case_of: failures-or-bad-days
- key: can-you-add-them
  concept: adding-averages
  kind: check
  dimension: application
  format: sort
  groups:
    Just add the averages:
    - Total cost of two linked repairs
    - Plants added by two best friends
    Adding goes wrong:
    - Chance that at least one of two fails
    - The longer of two waits
  replies:
  - piece: The longer of two waits
    note: That picks one wait. It isn’t a sum.
  - piece: Plants added by two best friends
    note: They copy each other, and the total is still a sum.
  prompt: You know the average of each part. Can you add them to get this?
  reference_answer: A total is a sum, so averages add up, linked or not. “At least one”, “the longest” and products
    aren’t sums.
  difficulty: 2
- key: can-you-add-them-2
  concept: adding-averages
  kind: check
  dimension: application
  format: sort
  groups:
    Just add the averages:
    - Minutes for cooking and then eating
    - Goals of both teams in one match
    Adding goes wrong:
    - Chance of rain on Saturday or Sunday
    - Price times number sold
  replies:
  - piece: Price times number sold
    note: At a high price fewer are sold. That’s a product, and the link matters.
  - piece: Goals of both teams in one match
    note: One team’s goals can change the other’s. The total is still a sum.
  prompt: You know the average of each part. Can you add them to get this?
  reference_answer: A total is a sum, so averages add up, linked or not. “At least one”, “the longest” and products
    aren’t sums.
  difficulty: 2
  case_of: can-you-add-them
- key: can-you-add-them-3
  concept: adding-averages
  kind: check
  dimension: application
  format: sort
  groups:
    Just add the averages:
    - Messages sent by 100 users together
    - Weight of a parcel and its box
    Adding goes wrong:
    - The earliest of three arrivals
    - Chance that anybody answers
  replies:
  - piece: The earliest of three arrivals
    note: That picks one of them. It isn’t a sum.
  - piece: Messages sent by 100 users together
    note: Add up 100 averages.
  prompt: You know the average of each part. Can you add them to get this?
  reference_answer: A total is a sum, so averages add up, linked or not. “At least one”, “the longest” and products
    aren’t sums.
  difficulty: 2
  case_of: can-you-add-them
- key: the-ai-objects
  concept: adding-averages
  kind: check
  dimension: application
  format: steps
  code:
  - The pump costs $30 on average
  - The lamp costs $20 on average
  - They often break together
  - So you can’t add to get $50
  solved:
  - Which lines are counts, and which one is a rule?
  - Adding averages works for linked things as well. What doesn’t work is multiplying chances.
  - 'Smaller case: a pair of shoes costs \$50 and socks cost \$5, and people buy them together. A pair of each is
    still \$55.'
  parts:
  - kind: line
    ask: Tap the line that’s wrong.
    right: 4
    miss: Three lines were counted. One is a rule. Is the rule right?
    reply: A total is a sum. The link doesn’t matter.
    isLog: true
  - kind: number
    ask: What do both cost on average, per month, in $?
    right: 50
    reply: 30 + 20 = 50.
    slips:
    - t: 25
      note: That’s the average of the two. You pay both.
    - t: 10
      note: That’s the difference.
  - kind: choice
    ask: Where would the link matter?
    right:
    - In how bad one month gets
    wrong:
    - t: In the total over ten years
      note: Ten years are 120 months of $50 on average.
    - t: In the cost of one repair
      note: A repair costs the same, whatever else breaks.
    reply: Together, they make some months very expensive and others free.
  prompt: You ask an AI what repairs will cost next month.
  reference_answer: 'Averages add up even if things are linked: $50. The link only makes the months more uneven.'
  difficulty: 3
- key: the-ai-objects-2
  concept: adding-averages
  kind: check
  dimension: application
  format: steps
  code:
  - Ana sends 12 a day on average
  - Bo sends 8 a day on average
  - They mostly write to each other
  - So together it’s less than 20
  solved:
  - Which lines are counts, and which one is a rule?
  - Adding averages works for linked things as well. What doesn’t work is multiplying chances.
  - 'Smaller case: a pair of shoes costs \$50 and socks cost \$5, and people buy them together. A pair of each is
    still \$55.'
  parts:
  - kind: line
    ask: Tap the line that’s wrong.
    right: 4
    miss: Three lines were counted. Which one was concluded?
    reply: Linked or not, the total is the sum.
    isLog: true
  - kind: number
    ask: How many do both send together on average?
    right: 20
    reply: 12 + 8 = 20.
    slips:
    - t: 10
      note: That’s the average of the two.
    - t: 96
      note: That multiplies. A total is a sum.
  - kind: choice
    ask: Where would the link matter?
    right:
    - In how busy one day can be
    wrong:
    - t: In the number of messages per week
      note: 7 × 20 on average, linked or not.
    - t: In the price of a message
      note: Nobody asked about prices.
    reply: When Ana writes a lot, Bo does, too.
  prompt: You ask an AI how many messages two users send in a day.
  reference_answer: 12 + 8 = 20 on average. That they write to each other makes busy days busier, and quiet ones
    quieter.
  difficulty: 3
  case_of: the-ai-objects
- key: the-ai-objects-3
  concept: adding-averages
  kind: check
  dimension: application
  format: steps
  code:
  - 'Shower: 10 minutes on average'
  - 'Breakfast: 15 minutes on average'
  - After a long shower, you eat faster
  - So 25 minutes is too long
  solved:
  - Which lines are counts, and which one is a rule?
  - Adding averages works for linked things as well. What doesn’t work is multiplying chances.
  - 'Smaller case: a pair of shoes costs \$50 and socks cost \$5, and people buy them together. A pair of each is
    still \$55.'
  parts:
  - kind: line
    ask: Tap the line that’s wrong.
    right: 4
    miss: Three lines describe your mornings. Which one draws a conclusion?
    reply: The 15 minutes already include the fast mornings.
    isLog: true
  - kind: number
    ask: How long do both take on average, in minutes?
    right: 25
    reply: 10 + 15 = 25.
    slips:
    - t: 150
      note: That multiplies. One comes after the other, so add.
    - t: 5
      note: That’s the difference.
  - kind: choice
    ask: Where would the link matter?
    right:
    - In how much the mornings differ
    wrong:
    - t: In the average of a whole year
      note: It’s 25 minutes, linked or not.
    - t: In the time the shower takes
      note: That’s 10 minutes on average in any case.
    reply: A long shower and a quick breakfast even each other out.
  prompt: You ask an AI how long the morning takes.
  reference_answer: 10 + 15 = 25. Here the link makes mornings more alike, but doesn’t move the average.
  difficulty: 3
  case_of: the-ai-objects
- key: adds-recall-1
  concept: adding-averages
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  text: 'For the {{average total}}, I can: it’s {{$600}}, {{linked or not}}.'
  decoys:
  - worst month
  - $300
  - only if separate
  prompt: Rent is \$500 and heating \$100 on average. “They rise together, so you can’t just add!” Finish your answer.
  reference_answer: 'Averages add up, linked or not: $600.'
  difficulty: 1
- key: adds-recall-2
  concept: adding-averages
  kind: end_check
  stage: recall
  dimension: recall
  format: numeric
  answer: 100
  tolerance: 0
  unit: plants
  prompt: Each of 50 users adds 2 plants on average. Friends copy each other. How many plants do all 50 add on average?
  reference_answer: 50 × 2 = 100. That friends copy each other doesn’t change the average.
  difficulty: 1
- key: adds-apply-1
  concept: adding-averages
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 1
  tolerance: 0
  unit: students
  prompt: 30 students hand in tests. The teacher hands them back at random. How many get their own on average?
  reference_answer: Each has a chance of 1 in 30. 30 times 1 in 30 is 1.
  difficulty: 2
- key: adds-apply-2
  concept: adding-averages
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 7
  tolerance: 0
  unit: ''
  prompt: You throw two dice. One dice shows 3.5 on average. What’s the average of both together?
  reference_answer: 3.5 + 3.5 = 7.
  difficulty: 2
- key: adds-distinguish-1
  concept: adding-averages
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  groups:
    Stays the same:
    - 'Failures in 100 days: 20'
    Goes down:
    - Days with at least one failure
    Goes up:
    - Days when both fail
  replies:
  - piece: 'Failures in 100 days: 20'
    note: 10 + 10 is 20, on shared days or separate ones.
  prompt: A fails on 10 of 100 days, B on 10. What changes if both hang on one battery and always fail together?
  reference_answer: The sum of failures stays. The days with trouble shrink, and the days with double trouble grow.
  difficulty: 3
- key: adds-transfer-1
  concept: adding-averages
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  options:
  - text: 8 hours, but single trips differ a lot
    correct: true
  - text: More than 8 hours, since delays pile up
    note: The 2 hours already include the slow trips.
  - text: The friend is right
    note: You can’t say how long one trip takes. The average you can.
  prompt: 'A road trip has 4 parts. Each takes 2 hours on average, and if one is slow, the next often is as well.
    A friend says: “So nobody can say how long it takes on average.” What do you reply?'
  reference_answer: The average of a total is the sum of the averages.
  difficulty: 3
- key: adds-connect-1
  concept: adding-averages
  kind: end_check
  stage: connect
  dimension: synthesis
  format: fix
  code: true
  lines:
  - guests = 20
  - chance = 1 / guests
  - own = chance ** guests
  - print(own)
  wrong: 2
  fix: own = chance * guests
  decoys:
  - own = chance / guests
  - own = guests / 2
  replies:
  - piece: own = chance / guests
    note: There are 20 guests, so 20 times the chance.
  prompt: 'Each of 20 guests takes a random coat of 20. The code should print how many get their own on average:
    1.0. Fix the wrong line.'
  reference_answer: Add up 20 chances of 1 in 20. Don’t multiply them.
  difficulty: 3
---

## Count openings, not people {#part-1}
<!-- locator: Idea 1 -->
<!-- concept: adding-averages -->
<!-- short -->

Sprout sends an email and a push message. Friends often open both.

<!-- figure: 1 -->

### Pull the link tighter
<!-- figure: 2 -->

### The sum that never moved
<!-- figure: 3 -->

<!-- task: failures-or-bad-days -->

<!-- task: their-own-hat -->

## Is it a sum? {#part-2}
<!-- locator: Idea 2 -->
<!-- concept: adding-averages -->
<!-- short -->

### Cheap pots, dear pots
<!-- figure: 4 -->

<!-- task: can-you-add-them -->

### The AI objects
<!-- task: the-ai-objects -->

### Tell a friend
For the average of a total, just add the averages. You don’t have to know whether the parts are linked. You do for “at least one” and for products.

Next puzzle: two pumps both give 5 cups a day **on average**. One of them kills your fern. How?

## Averages add up {#full-1}
<!-- locator: Full text -->

If a pump costs \$30 a month on average and a lamp \$20, both cost \$50 a month on average. That holds even if they always break together.

Why? Write down 100 months. Add up the pump’s costs, then the lamp’s, or add month by month: you get the same total. Nothing in that depends on which months they fall into.

It makes hard questions easy. Ten friends grab coats in the dark. Who ends up with their own depends on everybody else. But each has a chance of 1 in 10, and 10 times 1 in 10 is 1. On average, one friend gets their own, and with 1,000 friends it’s still one.

## Where it stops working {#full-2}
<!-- locator: Full text -->

The rule is for **sums**. It isn’t for “at least one”: there, the overlap counts twice. It isn’t for “the longest of three waits”, which picks one of them. And it isn’t for products. If you sell fewer pots at a high price, average price times average number is too much.

It also says nothing about single months. If the pump and the lamp break together, the average stays at $50, but some months cost far more.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Probability course, lecture on expectation](https://stat110.hsites.harvard.edu/) Harvard’s Statistics 110, free videos that use this rule again and again.
