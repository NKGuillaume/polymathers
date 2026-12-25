---
slug: design-a-finance-service
title: Design a personal finance service
objectives:
- Turn a daily job for millions of accounts into an even flow
- Choose between adding up on read and keeping running totals
concepts:
- spread-out-refreshes
- running-totals
exercises:
- key: spread-out-refreshes-recall-1
  concept: spread-out-refreshes
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What changes when a daily job is spread over 24 hours?
  options:
  - text: The peak gets lower
    correct: true
  - text: The total work gets smaller
    note: Each account is still refreshed once a day.
  - text: Each refresh gets quicker
    note: One refresh takes as long as before.
  reference_answer: The same work in more time means less at any one moment.
  difficulty: 1
- key: spread-out-refreshes-recall-2
  concept: spread-out-refreshes
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Why does the service refresh only users who were active in the past 30 days?
  options:
  - text: It saves work that nobody would look at
    correct: true
  - text: Inactive users have closed their bank accounts
    note: They may still have them. They just do not open the app.
  - text: Old payments may not be stored for longer
    note: What is already stored can stay. This is about fetching new data.
  reference_answer: Here it cuts 30 million refreshes to 12 million.
  difficulty: 1
- key: spread-out-refreshes-apply-1
  concept: spread-out-refreshes
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: 8,640,000 accounts are refreshed evenly over a day of 86,400 seconds. Each refresh waits 4 seconds for
    the bank. How many refreshes are in progress at any time?
  answer: 400
  tolerance: 0
  unit: refreshes
  reference_answer: '100 start each second, and each lasts 4 seconds: 100 × 4 = 400.'
  difficulty: 2
- key: running-totals-recall-1
  concept: running-totals
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What is a running total?
  options:
  - text: A stored sum, changed with each new record
    correct: true
  - text: A sum that is worked out for each page view
    note: That is adding up on read.
  - text: The number of records that came in today
    note: That is a count of records, not a sum that is kept.
  reference_answer: The work moves from reading to writing.
  difficulty: 1
- key: running-totals-recall-2
  concept: running-totals
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Why are the payments kept, if the totals are stored?
  options:
  - text: To work out the totals again after an error
    correct: true
  - text: Because the totals take up more space
    note: 'They take far less: 10 rows for 500 payments.'
  - text: Because a page always reads both tables
    note: The overview needs only the totals.
  reference_answer: The payments are the source. The totals are made from them.
  difficulty: 1
- key: running-totals-apply-1
  concept: running-totals
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A user has 600 payments a month in 12 categories. By what factor does a page read fewer rows with running
    totals for each category?
  answer: 50
  tolerance: 0
  unit: times
  reference_answer: 12 rows instead of 600.
  difficulty: 2
- key: running-totals-connect-1
  concept: running-totals
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: 'A bank connection breaks in the middle of a refresh, and the job runs again. Users then see doubled spending.
    The interviewer asks: "How do you stop this?"'
  options:
  - text: Insert the payment and add to the total in one transaction
    correct: true
  - text: Refresh each account only once a month from now on
    note: A repeat would still count twice. It would only be rarer.
  - text: Run all of the refreshes in one hour at midnight
    note: The time of day has nothing to do with it, and the peak returns.
  reference_answer: The unique payment id makes the second insert fail, and the addition is undone with it. The
    repeat is now harmless.
  difficulty: 3
- key: spread-out-refreshes-do-1
  concept: spread-out-refreshes
  kind: check
  dimension: application
  format: blanks
  prompt: 21,600,000 accounts are refreshed once a day. One refresh takes 2 seconds.
  text: Spread over 86,400 seconds, that is {{250}} starts per second, with {{500}} in progress. If all start within
    one hour, it is {{6,000}} starts per second.
  decoys:
  - 1,000
  - '125'
  - 360,000
  reference_answer: 21,600,000 / 86,400 = 250. 250 × 2 = 500. 21,600,000 / 3,600 = 6,000.
  difficulty: 2
- key: spread-out-refreshes-do-2
  concept: spread-out-refreshes
  kind: check
  dimension: application
  format: order
  prompt: A daily refresh, spread over the day. Put the path of one account in order.
  items:
  - Its minute of the day arrives
  - A job for it goes into the queue
  - A worker takes the job and asks the bank
  - The new payments are saved
  - The worker confirms the job as done
  reference_answer: Confirm last. If the worker dies before that, the job comes back.
  difficulty: 2
- key: spread-out-refreshes-solve-3
  concept: spread-out-refreshes
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: Every account should get its own minute of the day, from 0 to 1439. Find the line that creates a peak,
    and fix it.
  code: true
  lines:
  - MINUTES = 24 * 60
  - 'def minute_of_day(account_id):'
  - '    return 0'
  wrong: 2
  fix: '    return account_id % MINUTES'
  decoys:
  - '    return account_id // MINUTES'
  - '    return MINUTES - 1'
  reference_answer: The remainder spreads the accounts evenly. The division gives numbers above 1439, and a fixed
    minute brings the peak back.
  difficulty: 2
- key: running-totals-do-1
  concept: running-totals
  kind: check
  dimension: application
  format: blanks
  prompt: A payment moves from "shopping" to "food". Fill the gaps so that both totals stay right. The program prints
    230 and 70.
  code: true
  text: |-
    total = {"food": 200, "shopping": 100}
    amount = 30
    total["shopping"] {{-=}} amount
    total["food"] {{+=}} amount
    print(total["food"], total[{{"shopping"}}])
  decoys:
  - '='
  - '*='
  - '"total"'
  reference_answer: Take it out of the old total and add it to the new one. The sum of both stays 300.
  difficulty: 2
- key: running-totals-do-2
  concept: running-totals
  kind: check
  dimension: application
  format: sort
  prompt: Add up on read, or keep running totals?
  groups:
    Keep running totals:
    - 5,000 views per second, and each would read 500 rows
    Add up on read:
    - A report that one person opens once a year
    - A list with 20 rows, opened now and then
  reference_answer: Totals pay off if there is a lot to add up and somebody asks often.
  difficulty: 2
- key: running-totals-solve-3
  concept: running-totals
  kind: end_check
  stage: apply
  dimension: application
  format: order
  prompt: A payment arrives, perhaps for the second time. Put the steps in order, so that a repeat does no harm.
  items:
  - Begin a transaction
  - Insert the payment with its unique id, and stop if the id exists
  - Add the amount to the total
  - Commit both changes together
  reference_answer: If the id exists, the addition is never reached. If something fails in between, neither change
    stays.
  difficulty: 3
- key: spread-out-refreshes-distinguish-1
  concept: spread-out-refreshes
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: A daily job refreshes every account. Does each change only move the work, or remove some of it?
  groups:
    Same work, moved:
    - Give each account its own minute
    - Spread a one hour run over six hours
    - Put the biggest bank at night
    Less work:
    - Skip users who were away for 30 days
    - Refresh every second day, not daily
    - Drop accounts that were closed
  replies:
  - piece: Give each account its own minute
    note: Each account is still refreshed once a day.
  - piece: Spread a one hour run over six hours
    note: The same refreshes take more time.
  - piece: Put the biggest bank at night
    note: It is done at another hour, and still done.
  - piece: Skip users who were away for 30 days
    note: Their refreshes are not made at all.
  - piece: Refresh every second day, not daily
    note: Half as many refreshes are made.
  - piece: Drop accounts that were closed
    note: These refreshes are gone.
  reference_answer: Spreading lowers the peak and leaves the total the same. Skipping or refreshing less often lowers
    the total.
  difficulty: 3
- key: spread-out-refreshes-transfer-1
  concept: spread-out-refreshes
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: A water company reads 1,296,000 smart meters once each, spread evenly over a 6 hour night. Each reading
    keeps a connection open for 5 seconds. How many connections are open at any time, once the flow is steady?
  answer: 300
  tolerance: 0
  unit: connections
  reference_answer: '1,296,000 / 21,600 s = 60 starts per second, and each lasts 5 s: 60 x 5 = 300.'
  difficulty: 3
- key: running-totals-distinguish-1
  concept: running-totals
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: blanks
  prompt: A new payment arrives. With it, a user has 300 payments this month in 5 categories. Later the user opens
    the overview by category.
  text: |-
    Running totals: the payment writes {{2}} rows, the view reads {{5}}.
    Adding up on read: it writes {{1}} row, the view reads {{300}}.
  decoys:
  - '301'
  - '10'
  replies:
  - piece: '301'
    note: The new payment is one of the 300 named in the question.
  - piece: '10'
    note: There are 5 categories for this user and month, so 5 total rows.
  reference_answer: 'Running totals do more on writing: the payment and its total. Then a view reads 5 rows and not
    300.'
  difficulty: 3
- key: running-totals-transfer-1
  concept: running-totals
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: fix
  code: true
  prompt: A shop keeps a running stock count, starting at 10. A scanner may report the same box twice. The program
    should print 17. Fix the line.
  lines:
  - seen = set()
  - stock = 10
  - 'for box, n in [(''b1'', 5), (''b1'', 5), (''b2'', 2)]:'
  - '    stock += n'
  - '    seen.add(box)'
  - print(stock)
  wrong: 3
  fix: '    if box not in seen: stock += n'
  decoys:
  - '    if box in seen: stock += n'
  - '    if box not in seen: stock = n'
  replies:
  - piece: '    if box in seen: stock += n'
    note: This counts only the repeated scans.
  - piece: '    if box not in seen: stock = n'
    note: This replaces the running total with one box.
  reference_answer: A running total must not count a repeat. Each box has an id, so check it before you add.
  difficulty: 3
---

## Not everybody at midnight {#spread-out-refreshes}
<!-- locator: Idea 1 -->
<!-- concept: spread-out-refreshes -->
<!-- level: beginner -->

A baker must deliver bread to 1,440 houses each day. If they all want it at midnight, the baker needs 1,440 vans, which stand still for the rest of the day.

If each house gets its own minute, one van is enough. Every house still gets bread once a day.

A finance app fetches new payments from the bank once a day, for millions of accounts. The same trick works: give every account its own minute. The total work stays the same. The peak is gone.

<!-- level: intermediate -->

**The question:** an app shows spending by category. Assume 10 million users, 30 million bank accounts, 5 billion payments a month. Accounts are refreshed daily, but only for users active in the past 30 days: say 12 million accounts.

One refresh waits 3 seconds for the bank.

- **All within one hour:** 12 million / 3,600 = 3,333 starts per second, so 10,000 in progress at a time.
- **Over 24 hours:** 12 million / 86,400 = 139 per second, so 417 in progress.

Give each account a minute of the day, such as `account_id % 1440`. Each minute, put the accounts that are due into a queue. Workers fetch them.

<!-- level: advanced -->

Skipping inactive users saves more than any tuning: 12 million refreshes instead of 30 million. When someone comes back after two months, refresh at once and show the old data with its date in the meantime.

Banks limit how many requests they accept, so give each bank its own limit and its own queue. Then one slow bank does not hold up the others. The System Design Primer stores the user's bank login. Do not design it that way today: in many countries the user gives consent at the bank, and the app gets a token with limited rights that can be withdrawn. Also, a *hash* of a password would be useless here, since nobody can log in to a bank with a hash.


## Keep the sum, not only the slips {#running-totals}
<!-- locator: Idea 2 -->
<!-- concept: running-totals -->
<!-- level: beginner -->

You want to know what you spent on food this month. You could keep all the slips in a box and add them up each time you ask.

Or you keep a small notebook: "Food: 212." With each new slip you change the number. Now the answer is there at once.

The slips stay in the box. If the notebook gets wet, you can add them up again.

But be careful: if you enter the same slip twice, the sum is wrong, and you will not notice.

<!-- level: intermediate -->

5 billion payments a month for 10 million users are 500 per user. A page that adds them up reads 500 rows. With 10 categories, a table of **running totals** gives the same page 10 rows: 50 times fewer.

The key is (user, month, category). When a payment arrives, one transaction does two things:

1. Insert the payment, with a unique id from the bank.
2. Add its amount to the total.

If the same payment comes again, step 1 fails, so step 2 does not happen. When a user moves a payment to another category, subtract it from the old total and add it to the new one.

Store money as whole cents.

<!-- level: advanced -->

Is it worth it? The service gets about 1,929 payments and 193 page views per second. With totals, each payment costs one more write, and each view saves 490 rows. That is 1,929 extra writes against about 95,000 rows not read. If hardly anybody looked at the pages, adding up on read would win.

Totals drift: a bug or a manual repair changes one side and not the other. So recompute them from the payments from time to time and compare. A third way is to compute totals in a batch job at night. It is simple and easy to repeat, but a budget warning then comes a day late.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Design Mint.com](https://github.com/donnemartin/system-design-primer/blob/master/solutions/system_design/mint/README.md), in The System Design Primer, adapted and recalculated.
- [OAuth 2.0](https://oauth.net/2/): how a user can give an app limited access without sharing a password.
