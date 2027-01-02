---
slug: estimating-the-monthly-bill
title: Estimating the monthly bill
objectives:
- Write a bill as counts times prices, all for the same month
- Give a low and a high figure, and name the assumption that makes the gap
concepts:
- bill-estimates
exercises:
- key: check-the-estimate
  concept: bill-estimates
  kind: check
  dimension: application
  format: steps
  confidence: true
  code:
  - server    $0.10 × 720 h      = $72
  - texts     200 × 2 × $0.01    = $4
  - database  fixed              = $90
  solved:
  - 'Each line: how many × price for one × how many days.'
  - Which line has left out a factor?
  - 'Smaller case: 2 coffees a day at \$3. In a month that’s 2 × 3 × 30 = \$180, not \$6.'
  parts:
  - kind: line
    ask: Tap the line with the mistake.
    right: 2
    miss: Which line is for a day and not for a month?
    reply: 200 × 2 × \$0.01 is \$4 a *day*.
  - kind: number
    ask: What does that line really come to, in dollars a month?
    right: 120
    slips:
    - t: 4
      note: That’s one day.
    - t: 60
      note: Each visit gets two texts.
    reply: 4 × 30.
  - kind: number
    ask: And the whole estimate, in dollars a month?
    right: 282
    slips:
    - t: 166
      note: That’s with the mistake.
    - t: 286
      note: The \$4 have to go out before the \$120 come in.
    reply: 72 + 120 + 90.
  prompt: 'A developer has made an estimate for the clinic (made-up prices): “$166 a month.” Each visit gets two
    texts. There are 200 visits a day. Count 30 days.'
  reference_answer: The mistake made the bill look 40% smaller. All of the numbers in the line were right. Only
    the “× 30” was missing.
  difficulty: 2
- key: check-the-estimate-2
  concept: bill-estimates
  kind: check
  dimension: application
  format: steps
  confidence: true
  code:
  - server    fixed                = $60
  - payments  100 × 30 × $0.0167  = $50
  - emails    100 × 30 × $0.001   = $3
  solved:
  - 'Each line: how many × price for one × how many days.'
  - Which line has left out a factor?
  - 'Smaller case: 2 coffees a day at \$3. In a month that’s 2 × 3 × 30 = \$180, not \$6.'
  parts:
  - kind: line
    ask: Tap the line with the mistake.
    right: 3
    miss: Which line has left out a factor?
    reply: 100 orders, but 3 emails each.
  - kind: number
    ask: What does that line really come to, in dollars a month?
    right: 9
    slips:
    - t: 3
      note: That’s with one email per order.
    - t: 0.3
      note: That’s for one day.
    reply: 100 × 3 × 30 × 0.001.
  - kind: number
    ask: And the whole estimate, in dollars a month?
    right: 119
    slips:
    - t: 113
      note: That’s with the mistake.
    - t: 122
      note: The \$3 have to go out before the \$9 come in.
    reply: 60 + 50 + 9.
  prompt: 'A pizza place estimates what its order page costs (made-up prices): “$113 a month.” Each order sends
    3 emails. There are 100 orders a day. Count 30 days.'
  reference_answer: 'A wrong line, and it hardly matters: $6. So check the large lines first.'
  difficulty: 2
  case_of: check-the-estimate
- key: how-to-estimate
  concept: bill-estimates
  kind: check
  dimension: application
  format: order
  items:
  - List everything that costs something
  - Write a count and a price at each one
  - Bring all lines to one month
  - Work out a quiet and a busy month
  - Name the assumption with the largest effect
  decoys:
  - Round up to what the client wants to hear
  replies:
  - piece: Round up to what the client wants to hear
    note: Then you’ll have to explain the real bill in a month.
  - piece: Bring all lines to one month
    before: Write a count and a price at each one
    note: You can only convert what’s already there.
  prompt: Bring the work on an estimate into order.
  reference_answer: First the list, as a line that’s missing is a bigger mistake than one that’s slightly off.
  difficulty: 2
- key: how-to-estimate-2
  concept: bill-estimates
  kind: check
  dimension: application
  format: order
  items:
  - List bus, food, beds, tickets
  - Write a price for one person at each
  - Multiply by people and by days
  - Work it out for 20 and for 28 students
  - 'Say: “It hangs on who’s coming”'
  decoys:
  - Take last year’s total and be done
  replies:
  - piece: Take last year’s total and be done
    note: Last year there were 24, and the bus was cheaper.
  - piece: Work it out for 20 and for 28 students
    before: Multiply by people and by days
    note: Without the sum for one group, there’s nothing to compare.
  prompt: Your class is going on a trip. Bring the work on the estimate into order.
  reference_answer: The same steps, with sandwiches.
  difficulty: 2
  case_of: how-to-estimate
- key: low-and-high
  concept: bill-estimates
  kind: check
  dimension: application
  format: steps
  solved:
  - Work out both ends. Then look at which line makes the difference.
  - Does the decision change between low and high?
  - 'Smaller case: a taxi costs \$10 to \$14. You have \$20. The gap doesn’t matter.'
  parts:
  - kind: number
    ask: 'Low: what does it cost with 150 visits a day, in dollars a month?'
    right: 252
    slips:
    - t: 90
      note: Those are the texts. There’s the fixed part, too.
    - t: 207
      note: Two texts for each visit.
    reply: 162 + 150 × 2 × 0.01 × 30.
  - kind: number
    ask: 'High: and with 400 visits a day?'
    right: 402
    slips:
    - t: 240
      note: Those are the texts.
    - t: 282
      note: Two texts for each visit.
    reply: 162 + 240.
  - kind: choice
    ask: 'Dr. Osei: “So is it in the budget or not?”'
    right:
    - Yes, even with 400 visits a day
    wrong:
    - t: No, there are two numbers, so nobody knows
      note: Both are below 500.
    - t: Only if the number of visits stays at 150
      note: $402 is fine as well.
    reply: The gap is $150. But it doesn’t change the answer.
  prompt: 'The clinic’s budget is \$500. Fixed: server and database for \$162. Texts: 2 per visit at \$0.01. Visits:
    at least 150 a day, at most 400. Count 30 days.'
  reference_answer: You don’t always have to know it exactly. You have to know whether the decision holds across
    the range.
  difficulty: 3
- key: low-and-high-2
  concept: bill-estimates
  kind: check
  dimension: application
  format: steps
  solved:
  - Work out both ends. Then look at which line makes the difference.
  - Does the decision change between low and high?
  - 'Smaller case: a taxi costs \$10 to \$14. You have \$20. The gap doesn’t matter.'
  parts:
  - kind: number
    ask: 'Low: what does it cost with 1,000 videos watched, in dollars a month?'
    right: 170
    slips:
    - t: 50
      note: Those are the videos. There’s the fixed part, too.
    - t: 120
      note: That’s with no videos.
    reply: 120 + 50.
  - kind: number
    ask: 'High: and with 6,000?'
    right: 420
    slips:
    - t: 300
      note: Those are the videos.
    - t: 720
      note: 6,000 × 0.05 is 300.
    reply: 120 + 300.
  - kind: choice
    ask: 'The club: “So is it in the budget or not?”'
    right:
    - That hangs on how often videos are watched
    wrong:
    - t: Yes, as the low figure’s far below 300
      note: And if the videos are a hit?
    - t: No, as the high figure’s above 300
      note: At 1,000 it’s far below.
    reply: Up to 3,600 it works. So find out before you sign, or set a limit.
  prompt: 'A sports club’s budget for its app is \$300. Fixed: \$120. Videos: \$0.05 for each time one’s watched.
    That’ll be at least 1,000 times a month, at most 6,000.'
  reference_answer: Here, the answer changes within the range. So it’s worth finding out more about that one number.
  difficulty: 3
  case_of: low-and-high
- key: bill-recall-1
  concept: bill-estimates
  kind: end_check
  stage: recall
  dimension: application
  format: blanks
  prompt: Each line of an estimate. Finish it.
  reference_answer: If units and time don’t match, the best numbers won’t help.
  difficulty: 1
  text: '{{How many}} × the price for {{one}}, and all for the same {{month}}. Then work it out twice: for a quiet
    and for a {{busy}} one.'
  decoys:
  - color
  - year
  - free
- key: bill-recall-2
  concept: bill-estimates
  kind: end_check
  stage: recall
  dimension: application
  format: numeric
  prompt: A server costs $0.05 an hour and runs day and night. What’s that for 30 days, in dollars?
  reference_answer: 0.05 × 24 × 30.
  difficulty: 1
  answer: 36
  tolerance: 0
  unit: dollars
- key: bill-recall-3
  concept: bill-estimates
  kind: end_check
  stage: recall
  dimension: application
  format: sort
  prompt: Is it on the first draft of most estimates, or does it get forgotten?
  reference_answer: 'The forgotten lines have one thing in common: no one sees them in a demo.'
  difficulty: 2
  groups:
    Usually there:
    - The server
    - The database
    Often forgotten:
    - A second system for testing
    - Data that leaves the cloud
    - Someone who picks up the phone at night
  replies:
  - piece: Data that leaves the cloud
    note: Bringing data in is often free. Taking it out often isn’t.
- key: bill-apply-1
  concept: bill-estimates
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: Your estimate for the clinic is $282. What do you tell Dr. Osei?
  reference_answer: A range, and what it hangs on. She can plan with that.
  difficulty: 2
  options:
  - text: “About \$250 to \$400, mostly because of the visits”
    correct: true
  - text: “$282.00 exactly”
    note: It’ll be wrong in the first month, and she’ll ask you why.
  - text: “Nobody can really know something like that in advance”
    note: You know quite a lot. Say what.
- key: bill-apply-2
  concept: bill-estimates
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: 'Two lines are uncertain. Texts: between \$90 and \$240. Emails: between \$1 and \$5. You have one hour.
    What do you look into?'
  reference_answer: Look where the dollars are, not where the percentages are.
  difficulty: 2
  options:
  - text: The number of texts
    correct: true
  - text: The emails, as they vary by a factor of five
    note: From almost nothing to nearly nothing.
  - text: Both, half an hour each
    note: One’s \$150 apart, the other’s \$4.
- key: bill-distinguish-1
  concept: bill-estimates
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: What’s wrong with the line?
  reference_answer: Three ways to get a wrong bill out of right numbers.
  difficulty: 3
  groups:
    The time doesn’t match:
    - “\$3 a day, so \$3 on the bill”
    The unit doesn’t match:
    - “Price per 1,000 texts × number of texts”
    Something’s missing:
    - '“Server: $72. That’s all.”'
  replies:
  - piece: “Price per 1,000 texts × number of texts”
    note: That’s a thousand times too much. At least you’d notice that one.
- key: bill-transfer-1
  concept: bill-estimates
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: A friend buys a used car for \$2,000. “Cheaper than the train, which is \$150 a month!” Which question
    helps most?
  reference_answer: Gas, insurance, repairs, parking. The purchase is just the first line.
  difficulty: 3
  options:
  - text: “What does it cost you in a month, all in all?”
    correct: true
  - text: “How much did it cost back when it was new?”
    note: Interesting. Your friend isn’t paying for that.
  - text: “Does the train go on Sundays, too?”
    note: Good to know. It isn’t a cost of the car.
- key: bill-connect-1
  concept: bill-estimates
  kind: end_check
  stage: connect
  dimension: synthesis
  format: fix
  prompt: One line mixes up two times. Fix it.
  reference_answer: 72 + 4 × 30.
  difficulty: 3
  lines:
  - 'Server: $72 a month'
  - 'Texts: $4 a day'
  - 'Total: $76 a month'
  wrong: 2
  fix: 'Total: $192 a month'
  decoys:
  - 'Total: $76 a day'
  - 'Total: $288 a month'
  replies:
  - piece: 'Total: $76 a day'
    note: The server isn’t paid by the day.
  - piece: 'Total: $288 a month'
    note: That’s 4 × 72. Nobody asked for that.
---

## “$72? Wonderful!” {#part-1}
<!-- locator: Idea 1 -->
<!-- concept: bill-estimates -->
<!-- short -->

Dr. Osei wants a number. You have one: the price of the server.

<!-- figure: 1 -->

### The list gets longer
<!-- figure: 2 -->

### All prices were right
<!-- figure: 3 -->

<!-- task: how-to-estimate -->

<!-- task: check-the-estimate -->

## One number, or two? {#part-2}
<!-- locator: Idea 2 -->
<!-- concept: bill-estimates -->
<!-- short -->

### Play with the bill
<!-- figure: 4 -->

<!-- task: low-and-high -->

### Tell a friend
First the **whole list**, then count × price, all **for one month**. Give a **range**, and say what it hangs on. A single number with cents is a promise that you can’t keep.

Next puzzle: in January, the recordings of phone calls cost $20. Nobody paid any attention. **By summer, they’re the largest line.**

## Lines that are easy to forget {#full-1}
<!-- locator: Full text -->

Go through this list once for every estimate:

- **Data that leaves the cloud.** Coming in is often free, going out is charged by the GB with many providers.
- **Backups,** and how long you keep them.
- **Logs.** Each line that your program writes is stored, and sometimes charged twice: for taking it in and for keeping it.
- **A test system.** You need one. It doesn’t have to run at night.
- **Services by others:** texts, email, payments, maps.
- **Support,** if you want someone to answer within the hour.
- **People.** An hour a week of looking after it is four hours a month. That’s often more than the server.

## How exact does it have to be? {#full-2}
<!-- locator: Full text -->

At the beginning, being right to within a factor of two is fine, as long as you say so. You want to know whether the plan fits the budget, and which line decides.

It gets better by itself. After a week of real use, you put measured numbers in place of the guesses. Look at the bill in the first month every few days, not at the end. And set an alarm at the provider: “tell me when we pass $300”. An alarm doesn’t usually *stop* anything, it only tells you. Look up which of the two yours does.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [S3 pricing](https://aws.amazon.com/s3/pricing/) a real price list. Count how many different things are charged.
- [Measure unit costs](https://www.finops.org/framework/capabilities/measure-unit-costs/) from the FinOps Foundation, for the next lesson.
