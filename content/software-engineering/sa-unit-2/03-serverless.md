---
slug: serverless
title: Serverless
objectives:
- Work out from how many calls on a server is cheaper than paying per call
- Spot work that doesn’t suit a function
concepts:
- serverless-fit
exercises:
- key: calls-or-month
  concept: serverless-fit
  kind: check
  dimension: application
  format: steps
  solved:
  - Calls in millions × price per million. Compare that with the price per month.
  - Where are both the same? Divide the monthly price by the price per million.
  - 'Smaller case: \$3 a ride or \$60 a month. From 20 rides on, the pass is cheaper.'
  parts:
  - kind: number
    ask: What does the function cost a month, in dollars?
    right: 1.5
    slips:
    - t: 5
      note: That’s for a whole million.
    - t: 1500
      note: 300,000 is 0.3 million.
    reply: 0.3 × 5.
  - kind: number
    ask: From how many million calls a month is the server cheaper?
    right: 6
    slips:
    - t: 150
      note: That’s 30 × 5.
    - t: 25
      note: They don’t get subtracted.
    reply: 30 ÷ 5. At 6 million, both cost $30.
  - kind: choice
    ask: What does that say for the clinic?
    right:
    - It’d need 20 times the calls for a server to pay
    wrong:
    - t: The server is cheaper, as its price is fixed
      note: Fixed at \$30. The function costs \$1.50.
    - t: They cost the same, as both can do the job
      note: \$1.50 and \$30.
    reply: 6 million ÷ 0.3 million. Dr. Osei would have to open a lot of clinics.
  prompt: A function costs \$5 for each million calls. A small server costs \$30 a month and could handle all of
    it (made-up prices). The clinic’s booking page gets 300,000 calls a month.
  reference_answer: For little and uneven work, paying per call wins by far.
  difficulty: 2
- key: calls-or-month-2
  concept: serverless-fit
  kind: check
  dimension: application
  format: steps
  solved:
  - Calls in millions × price per million. Compare that with the price per month.
  - Where are both the same? Divide the monthly price by the price per million.
  - 'Smaller case: \$3 a ride or \$60 a month. From 20 rides on, the pass is cheaper.'
  parts:
  - kind: number
    ask: What does the function cost a month, in dollars?
    right: 200
    slips:
    - t: 8
      note: 40 ÷ 5. But each million costs 5.
    - t: 5
      note: That’s for one million.
    reply: 40 × 5.
  - kind: number
    ask: And the two servers, in dollars?
    right: 60
    slips:
    - t: 30
      note: There are two.
    - t: 1200
      note: They’re paid by the month, not per million calls.
    reply: 2 × 30.
  - kind: choice
    ask: What speaks for the function all the same?
    right:
    - If the calls come all at once, now and then
    wrong:
    - t: That it’s the more modern of the two
      note: The bill doesn’t know that.
    - t: That it costs less with every further call
      note: Each million costs another $5.
    reply: Two servers can handle 40 million spread over the month. If they all come within one evening, that’s
      another question.
  prompt: A news site uses the same function at \$5 for each million calls. It gets 40 million calls a month. Two
    servers at \$30 each could handle that (made-up prices).
  reference_answer: 'Steady and plenty: a server. Little, or in bursts: a function.'
  difficulty: 2
  case_of: calls-or-month
- key: fits-a-function
  concept: serverless-fit
  kind: check
  dimension: application
  format: sort
  groups:
    Suits it:
    - Send a text for each booking
    - Make a picture smaller after upload
    Doesn’t suit it:
    - A chat that stays open all day
    - Working out a forecast for 6 hours
  replies:
  - piece: A chat that stays open all day
    note: You’d be paying for the waiting.
  - piece: Working out a forecast for 6 hours
    note: Functions have a time limit, often well under an hour.
  prompt: Does this work suit a function that’s started for each call?
  reference_answer: 'Short, one at a time, and nothing to remember: that suits it.'
  difficulty: 2
- key: fits-a-function-2
  concept: serverless-fit
  kind: check
  dimension: application
  format: sort
  groups:
    Suits it:
    - Check a form when it’s sent
    - Once a night, delete old reminders
    Doesn’t suit it:
    - A game server that knows all players
    - Steady load, all machines busy
  replies:
  - piece: Once a night, delete old reminders
    note: One minute of work a day. A server would be idle for the other 1,439.
  prompt: Does this work suit a function that’s started for each call?
  reference_answer: A game keeps all its players in its head. A function forgets.
  difficulty: 2
  case_of: fits-a-function
- key: it-forgets
  concept: serverless-fit
  kind: check
  dimension: application
  format: steps
  confidence: true
  code:
  - 'tries = 0  # in memory'
  - 'def sign_in(user, word):'
  - '  tries = tries + 1'
  - '  if tries > 3: return "locked"'
  - '  return check(user, word)'
  solved:
  - Each call may get a fresh copy of the program. What was in its memory?
  - What has to outlast the call belongs in a store outside.
  - 'Smaller case: a new waiter for each guest. Who knows what table 4 has ordered?'
  parts:
  - kind: line
    ask: Tap the line that makes the lock useless.
    right: 1
    miss: Where does the number live, and for how long?
    reply: The count lives in the memory of one copy. The next copy starts at 0.
  - kind: fix
    ask: Where should the count live?
    text: tries = {{store.add_one(user)}}
    tiles:
    - t: 'tries + 1  # more carefully'
      note: Still in the memory of one copy.
    - t: '0'
      note: Then nobody is ever locked out.
    reply: Outside, where all copies see the same number.
  - kind: choice
    ask: Why did the test go well?
    right:
    - One copy handled all of its calls
    wrong:
    - t: The tester typed the right password
      note: Then the lock would never have been tried out.
    - t: The function was still new and fast
      note: Speed had nothing to do with it.
    reply: A copy is kept for a while and used again. So it seems as if it could remember.
  prompt: The clinic allows 3 tries at a sign-in, then it locks. The function counts them. In the test, with one
    person, it works. When it’s live, strangers try hundreds of times.
  reference_answer: It remembers sometimes. That’s worse than never, as the test goes well.
  difficulty: 3
- key: it-forgets-2
  concept: serverless-fit
  kind: check
  dimension: application
  format: steps
  confidence: true
  code:
  - 'n = 0  # in memory'
  - 'def order(item):'
  - '  n = n + 1'
  - '  if n <= 100: give_discount(item)'
  - '  return pay(item)'
  solved:
  - Each call may get a fresh copy of the program. What was in its memory?
  - What has to outlast the call belongs in a store outside.
  - 'Smaller case: a new waiter for each guest. Who knows what table 4 has ordered?'
  parts:
  - kind: line
    ask: Tap the line that gave away too much.
    right: 1
    miss: How many copies were there, and where did each begin?
    reply: Each copy counted its own first 100.
  - kind: fix
    ask: Where should the count live?
    text: n = {{store.add_one("sold")}}
    tiles:
    - t: n + 1
      note: Each copy would count on its own again.
    - t: '100'
      note: Then nobody gets a discount.
    reply: One number outside, which all copies add to.
  - kind: number
    ask: In the end, 740 orders had the discount. How many copies must there have been at least?
    right: 8
    slips:
    - t: 7
      note: 7 copies give away at most 700.
    - t: 7.4
      note: There’s no 0.4 of a copy.
    reply: 7 × 100 isn’t enough. So at least 8.
  prompt: A shop gives a discount to the first 100 orders. The function counts them. At the end of the day, 740
    orders had the discount.
  reference_answer: The number of copies follows the load. Nobody tells you how many there are.
  difficulty: 3
  case_of: it-forgets
- key: serverless-recall-1
  concept: serverless-fit
  kind: end_check
  stage: recall
  dimension: application
  format: blanks
  prompt: Finish the rule.
  reference_answer: There are servers, of course. They’re just not yours to look after.
  difficulty: 1
  text: You pay per {{call}}, not per month. So it suits work that’s short, {{uneven}} and remembers {{nothing}}
    between two calls.
  decoys:
  - server
  - steady
  - everything
- key: serverless-recall-2
  concept: serverless-fit
  kind: end_check
  stage: recall
  dimension: application
  format: numeric
  prompt: A function costs \$4 for each million calls. A server costs \$20 a month. At how many million calls do
    they cost the same?
  reference_answer: 20 ÷ 4.
  difficulty: 1
  answer: 5
  tolerance: 0
  unit: million calls
- key: serverless-recall-3
  concept: serverless-fit
  kind: end_check
  stage: recall
  dimension: application
  format: sort
  prompt: Who looks after it with a function?
  reference_answer: Less to do, but not nothing.
  difficulty: 2
  groups:
    The provider:
    - That there are enough copies
    - Updates for the machines
    You:
    - Errors in your code
    - Where the data is stored
  replies:
  - piece: That there are enough copies
    note: It starts more when more is going on. That’s the best thing about it.
- key: serverless-apply-1
  concept: serverless-fit
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: The first booking in the morning takes 3 seconds, all others 0.2. What’s the likely cause?
  reference_answer: It’s called a *cold start*. For one booking in the morning, that’s fine. For a heart monitor
    it isn’t.
  difficulty: 2
  options:
  - text: The first copy has to start up
    correct: true
  - text: The first patient has a slow phone
    note: Every morning another patient, and always the same?
  - text: The database is asleep at night
    note: Possible with some. But it’s the function that starts from nothing each day.
- key: serverless-apply-2
  concept: serverless-fit
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A bug makes a function call itself again and again over the weekend. What’s different from the same bug
    on a server?
  reference_answer: 'Pay per call also means: pay per mistake. So set an upper limit and an alarm.'
  difficulty: 3
  options:
  - text: The bill grows with each call
    correct: true
  - text: Nothing, a bug stays a bug
    note: The server would be stuck, for its $30.
  - text: The function stops by itself after a day
    note: Only if somebody has set a limit.
- key: serverless-distinguish-1
  concept: serverless-fit
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Function or server? Look at the pattern of the load.
  reference_answer: It isn’t how *much* there is that counts first, but how *evenly* it comes.
  difficulty: 3
  groups:
    Function:
    - Busy for 10 minutes a day
    - Quiet, except on election night
    Server:
    - The same load day and night
  replies:
  - piece: Quiet, except on election night
    note: One night of a crowd, 364 of nothing. A server for the crowd would be idle all year.
- key: serverless-transfer-1
  concept: serverless-fit
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: A family needs a car twice a month. Another one drives to work every day. Who should use car sharing at
    $12 an hour, and what would turn it around?
  reference_answer: Work out at how many hours a month the two are even. It’s the same sum as with calls.
  difficulty: 3
  options:
  - text: The first, unless it starts to drive often
    correct: true
  - text: Both, since sharing is always cheaper
    note: Every day for two hours? That’s over $500 a month.
  - text: Neither, as you never know who had it before
    note: That’s about taste, not about the sum.
- key: serverless-connect-1
  concept: serverless-fit
  kind: end_check
  stage: connect
  dimension: synthesis
  format: fix
  prompt: One line of the record mixes up two things. Fix it.
  reference_answer: What’s remembered belongs in the database. The function comes, sends, and forgets.
  difficulty: 3
  lines:
  - Reminders run as a function
  - Because it remembers each patient
  - Reopen above 6 million calls
  wrong: 1
  fix: Because it’s short work, 200 times a day
  decoys:
  - Because there are no servers at all
  - Because it can run for six hours
  replies:
  - piece: Because there are no servers at all
    note: There are. They belong to someone else.
  - piece: Because it can run for six hours
    note: That’s just what it can’t do.
---

## Paid for nothing {#part-1}
<!-- locator: Idea 1 -->
<!-- concept: serverless-fit -->
<!-- short -->

The first bill is here. The machine ran for 720 hours. In about 500 of them, nobody was there.

<!-- figure: 1 -->

### Make it busier
<!-- figure: 2 -->

### Cheap turns dear
<!-- figure: 3 -->

<!-- task: calls-or-month -->

<!-- task: fits-a-function -->

## It forgets {#part-2}
<!-- locator: Idea 2 -->
<!-- concept: serverless-fit -->
<!-- short -->

A function may get a *fresh copy* for each call. So whatever it notes down in its memory can be gone by the next one.

<!-- task: it-forgets -->

### Flu season
<!-- figure: 4 -->

### Tell a friend
Pay per call if the work is **short, uneven and forgetful**. Work out at how many calls a server would be cheaper. And look at **what stands behind it**: can that keep up?

Next puzzle: 500 GB of old X-rays. There’s a shelf that costs a fifth. **What’s the catch?**

## Limits you should look up {#full-1}
<!-- locator: Full text -->

Limits differ from provider to provider, and they change. So look them up when you need them, and write down the date.

An example: for years, a function at Amazon could run for 15 minutes at most. When this lesson was written, their documentation said 30 minutes for normal functions. If you’d relied on an old blog post, you’d have ruled something out that works by now.

Four numbers to look up:

- **Longest run.** Is your longest job safely below it?
- **Copies at once.** How many does your account allow?
- **Memory.** It often decides how fast the function runs, too.
- **Size of a request.** An X-ray may not fit through.

## Why “nearly nothing” {#full-2}
<!-- locator: Full text -->

At zero calls, the function costs nothing. But what’s around it may: the database behind it, stored logs, a fixed address on the internet. So ask of each part: what does it cost if nobody comes for a month?

The opposite is true as well. Some functions can be kept warm so that the first call is quick. Then you’re paying for waiting again. That can be right. It’s just no longer “only per call”.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Lambda quotas](https://docs.aws.amazon.com/lambda/latest/dg/gettingstarted-limits.html) Amazon’s current limits.
- [Understanding the execution environment](https://docs.aws.amazon.com/lambda/latest/dg/lambda-runtime-environment.md) on copies that are started, kept and reused.
- [AWS Fargate or AWS Lambda?](https://docs.aws.amazon.com/decision-guides/latest/decision-guides/fargate-or-lambda.html) a guide for choosing between the two kinds.
