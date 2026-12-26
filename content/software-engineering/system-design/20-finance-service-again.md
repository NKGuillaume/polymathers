---
slug: finance-service-again
title: The finance service again
objectives:
- Decide when a service should ask, and when it should be told
- Warn at the right moment, and only once
concepts:
- notices-not-polling
- limit-crossing-alerts
exercises:
- key: notices-not-polling-do-1
  concept: notices-not-polling
  kind: check
  dimension: application
  format: order
  prompt: A bank sends a notice about a payment. No notice may get lost. Put the steps in order.
  items:
  - The notice arrives at the app
  - The app checks the signature
  - The app puts the notice into a queue
  - The app answers "received"
  - A worker adds the payment to the total
  replies:
  - piece: The app puts the notice into a queue
    before: The app checks the signature
    note: Then a forged notice would be in the queue as well.
  - piece: The app answers "received"
    before: The app puts the notice into a queue
    note: If the app crashes right after the answer, the notice is lost, and the bank will not send it again.
  - piece: A worker adds the payment to the total
    before: The app answers "received"
    note: The bank should not wait for this work.
  reference_answer: Check, save, answer, and only then work.
  difficulty: 2
- key: notices-not-polling-do-2
  concept: notices-not-polling
  kind: check
  dimension: application
  format: blanks
  prompt: An app watches 864,000 accounts. Each has 5 payments a day. A day has 86,400 seconds.
  text: 'Asking every minute makes {{14,400}} questions a second.


    Notices make {{50}} messages a second.


    That is {{288}} times fewer.'
  decoys:
  - 864,000
  - '5'
  replies:
  - piece: 864,000
    gap: 1
    note: This is one round of questions. It is spread over 60 seconds.
  - piece: '50'
    gap: 1
    note: 'This is the number of notices: 864,000 x 5 / 86,400.'
  - piece: '288'
    gap: 2
    note: Divide the payments of a day, 864,000 x 5, by 86,400.
  - piece: '5'
    gap: 2
    note: This is the number for one account and a whole day.
  - piece: '5'
    gap: 3
    note: Divide the first result by the second one.
  reference_answer: 864,000 / 60 = 14,400. Then 4,320,000 / 86,400 = 50, and 14,400 / 50 = 288.
  difficulty: 2
- key: limit-crossing-alerts-do-1
  concept: limit-crossing-alerts
  kind: check
  dimension: application
  format: blanks
  prompt: The limit is 300. The program should warn once, at the moment of crossing, and print [330].
  code: true
  text: "total, limit = 280, 300\nalerts = []\nfor amount in [15, 35, 10]:\n    before = total\n    total += amount\n\
    \    if {{before}} <= limit < {{total}}:\n        alerts.append(total)\nprint(alerts)"
  decoys:
  - amount
  replies:
  - piece: amount
    gap: 1
    note: 'Every amount here is under 300. Then the last payment would warn again: [330, 340].'
  - piece: total
    gap: 1
    note: The new total cannot be under the limit and over it at once.
  - piece: before
    gap: 2
    note: This was the total before the payment.
  - piece: amount
    gap: 2
    note: One payment alone is not over 300.
  reference_answer: After 15 the total is 295, after 35 it is 330, after 10 it is 340. Only the second payment crosses
    the limit.
  difficulty: 2
- key: limit-crossing-alerts-do-2
  concept: limit-crossing-alerts
  kind: check
  dimension: application
  format: sort
  prompt: The limit is 100 euros, and the app warns when the total goes *over* it. What happens with each payment?
  groups:
    Warn:
    - Total 90, payment 20
    - Total 100, payment 1
    Stay silent:
    - Total 40, payment 60
    - Total 120, payment 30
  replies:
  - piece: Total 90, payment 20
    note: 'From 90 to 110: it crosses the limit.'
  - piece: Total 100, payment 1
    note: 100 is not over the limit yet, 101 is.
  - piece: Total 40, payment 60
    note: It is exactly 100, and that is not over.
  - piece: Total 120, payment 30
    note: It was over the limit before.
  reference_answer: 'Look at both numbers: not over before, and over afterwards.'
  difficulty: 1
- key: notices-not-polling-recall-1
  concept: notices-not-polling
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: Type the missing word.
  typed: true
  text: The app does not ask every minute. The bank sends a {{notice}} for each payment.
  decoys:
  - question
  accept:
  - - Notice
    - NOTICE
    - message
    - Message
    - MESSAGE
    - webhook
    - Webhook
    - WEBHOOK
    - notification
    - Notification
    - NOTIFICATION
    - signal
    - Signal
    - SIGNAL
    - call
    - Call
    - CALL
    - note
    - Note
    - NOTE
    - push message
    - Push message
    - event
    - Event
    - EVENT
  replies:
  - piece: question
    gap: 1
    note: The app no longer asks. What does the bank do by itself?
  reference_answer: There is traffic only when something has happened.
  difficulty: 1
- key: notices-not-polling-recall-2
  concept: notices-not-polling
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: A notice can get lost without anybody noticing. Type the missing word.
  typed: true
  text: So the daily {{refresh}} stays, as a safety net.
  decoys:
  - warning
  accept:
  - - Refresh
    - REFRESH
    - check
    - Check
    - CHECK
    - update
    - Update
    - UPDATE
    - sync
    - Sync
    - SYNC
    - poll
    - Poll
    - POLL
    - query
    - Query
    - QUERY
    - full refresh
    - Full refresh
    - request
    - Request
    - REQUEST
    - comparison
    - Comparison
    - COMPARISON
    - question
    - Question
    - QUESTION
    - fetch
    - Fetch
    - FETCH
    - reload
    - Reload
    - RELOAD
  replies:
  - piece: warning
    gap: 1
    note: What did the first design do once a day?
  reference_answer: It finds every payment whose notice did not arrive.
  difficulty: 1
- key: notices-not-polling-apply-1
  concept: notices-not-polling
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: An account has 6 payments a day. The app asks the bank once a minute, so 1,440 times a day. How many of
    these questions find nothing new, at the least?
  answer: 1434
  tolerance: 0
  reference_answer: At best, each of the 6 payments is found by a question of its own. 1,440 - 6 = 1,434 are for
    nothing.
  difficulty: 2
- key: notices-not-polling-apply-2
  concept: notices-not-polling
  kind: end_check
  stage: apply
  setting: incident
  dimension: application
  format: choice
  prompt: The app does all the work for a notice before it answers. This takes 20 seconds. The bank waits 10 seconds,
    then sends the notice again. The load grows and grows. What helps?
  options:
  - text: Ask the bank to wait for 30 seconds
    note: On a busier day, the work would take longer again.
  - text: Save it in a queue, and answer at once
    correct: true
  - text: Throw away every second notice
    note: Then some payments would never be counted.
  reference_answer: Saving takes milliseconds. The bank gets its answer, and the work waits in the queue.
  difficulty: 2
- key: notices-not-polling-distinguish-1
  concept: notices-not-polling
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Is it better to ask now and then, or to let the source send notices?
  groups:
    Ask now and then:
    - The source cannot send anything
    - It changes every second, you need it hourly
    Let it send notices:
    - Changes are rare but count at once
    - A million sources, and few ever change
  replies:
  - piece: The source cannot send anything
    note: Then asking is the only way.
  - piece: It changes every second, you need it hourly
    note: Notices would bring 3,600 changes for each one that you use.
  - piece: Changes are rare but count at once
    note: Nearly every question would be for nothing.
  - piece: A million sources, and few ever change
    note: You would ask a million times to find a few changes.
  reference_answer: Compare how often it changes with how often, and how soon, you need to know.
  difficulty: 3
- key: notices-not-polling-transfer-1
  concept: notices-not-polling
  kind: end_check
  stage: transfer
  setting: design
  dimension: synthesis
  format: choice
  prompt: A school bus is late about once a month. Parents want to know as soon as it happens. What fits best?
  options:
  - text: The school writes to them when the bus is late
    correct: true
  - text: The school writes every minute where the bus is
    note: Parents would get hundreds of messages about nothing.
  - text: Parents ring the school every five minutes
    note: Nearly every call is for nothing, and the phone is always busy.
  reference_answer: Changes are rare and urgent, so the one who knows sends a message, and only when there is news.
  difficulty: 2
- key: limit-crossing-alerts-recall-1
  concept: limit-crossing-alerts
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: Type the missing word.
  typed: true
  text: The app warns when the total {{crosses}} the limit, and not at each payment while it is above it.
  decoys:
  - equals
  accept:
  - - Crosses
    - CROSSES
    - passes
    - Passes
    - PASSES
    - goes over
    - Goes over
    - goes past
    - Goes past
    - steps over
    - Steps over
    - moves over
    - Moves over
    - moves past
    - Moves past
    - gets over
    - Gets over
    - rises over
    - Rises over
    - rises above
    - Rises above
    - goes above
    - Goes above
  replies:
  - piece: equals
    gap: 1
    note: A total can jump from 280 to 315. It never equals 300.
  reference_answer: It is a moment, not a state.
  difficulty: 1
- key: limit-crossing-alerts-recall-2
  concept: limit-crossing-alerts
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: A refund can bring a total back under its limit. Type the missing word.
  typed: true
  text: To warn only once a month, the app saves a {{note}} that it has warned.
  decoys:
  - payment
  accept:
  - - Note
    - NOTE
    - record
    - Record
    - RECORD
    - row
    - Row
    - ROW
    - flag
    - Flag
    - FLAG
    - mark
    - Mark
    - MARK
    - marker
    - Marker
    - MARKER
    - entry
    - Entry
    - ENTRY
    - reminder
    - Reminder
    - REMINDER
  replies:
  - piece: payment
    gap: 1
    note: The payments are saved anyway. What does the app have to remember?
  reference_answer: Before the next warning, it looks for the note.
  difficulty: 1
- key: limit-crossing-alerts-apply-1
  concept: limit-crossing-alerts
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: The limit is 300. The payments of the month are 120, 90, 60, 50 and 20, in this order. At which payment
    does the warning come? Give its position, from 1 to 5.
  answer: 4
  tolerance: 0
  reference_answer: The totals are 120, 210, 270, 320 and 340. The fourth payment crosses the limit.
  difficulty: 2
- key: limit-crossing-alerts-apply-2
  concept: limit-crossing-alerts
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: The limit is 300, and Nia was warned at 310. A refund brings the total to 290. The next payment makes
    it 305. She wants only one warning for each month. What prevents a second one?
  options:
  - text: The rule "not over before, and over now"
    note: 'It is true here again: 290 before, and 305 now.'
  - text: A new limit of 320 after the first warning
    note: At 321, she would be warned a second time.
  - text: 'A saved note: warned this month, for food'
    correct: true
  reference_answer: The crossing is real, but the note says that this warning has been sent.
  difficulty: 3
- key: limit-crossing-alerts-distinguish-1
  concept: limit-crossing-alerts
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Does each signal mark a moment of crossing, or a state that lasts?
  groups:
    A moment:
    - An email goes out at 301 euros
    - A bell rings when a guest comes in
    A state:
    - The bar is red while you are over
    - A lamp burns while the door is open
  replies:
  - piece: An email goes out at 301 euros
    note: It is sent once, when the limit is crossed.
  - piece: A bell rings when a guest comes in
    note: It rings at the door, not all evening.
  - piece: The bar is red while you are over
    note: It stays red as long as the total is too high.
  - piece: A lamp burns while the door is open
    note: It goes out when the door is closed.
  reference_answer: A state may be shown all the time. A message about it should come once.
  difficulty: 2
- key: limit-crossing-alerts-transfer-1
  concept: limit-crossing-alerts
  kind: end_check
  stage: transfer
  setting: design
  dimension: synthesis
  format: choice
  prompt: An alarm sounds when a river rises over 4 metres. Tonight the water goes up and down between 3.9 and 4.1,
    and the alarm has sounded 20 times. People want one alarm for each flood. What helps?
  options:
  - text: Sound it for each measurement over 4 metres
    note: Then it would sound even more often.
  - text: Sound it again only after a fall below 3 metres
    correct: true
  - text: Sound it only from 5 metres on
    note: Then the first alarm comes too late, and 5 can be crossed often too.
  reference_answer: Each small wave crosses the line again. With a second line lower down, the flood counts as over
    only when the water has really gone.
  difficulty: 4
- key: limit-crossing-alerts-connect-1
  concept: limit-crossing-alerts
  kind: end_check
  stage: connect
  setting: incident
  dimension: synthesis
  format: choice
  prompt: The limit is 300, and the total is 280. The bank sends the notice for a payment of 15 twice. The app counts
    it twice, reaches 310 and warns, although only 295 was spent. What is the right repair?
  options:
  - text: Count each payment id only once
    correct: true
  - text: Check the limit first, and then count
    note: The payment is still counted twice, and the next one would warn.
  - text: Warn only if two notices have arrived
    note: Most payments send one notice. They would never cause a warning.
  reference_answer: A notice can come twice, so the total must not trust it blindly. With right totals, the crossing
    is right too.
  difficulty: 4
---

## A doorbell for payments {#notices-not-polling}
<!-- locator: Idea 1 -->
<!-- concept: notices-not-polling -->
<!-- level: beginner -->

An app shows people what they spend. Once a day, it asks the banks for new payments. Now one need changes: Nia wants a warning *within a minute* when she spends too much on food.

Asking each bank once a minute would mean 1,440 questions a day for each account. About 14 of them would find a new payment.

So the bank calls the app: "New payment on account 81."

**Do not keep asking if something is new. Let the one who knows send a notice.**

It is like a doorbell. You do not walk to the door every minute.

The picture stops here: a broken doorbell is silent, and so is an empty street. So the app still asks once a day.

<!-- level: intermediate -->

The first design of this finance app asked for the payments of 12 million accounts once a day. One need changes: warn within a *minute* when somebody spends too much.

| Way | Per second |
|---|---|
| ask once a day | 139 |
| ask every minute | 200,000 |
| a notice for each payment | 1,929 |

**Do not keep asking if something is new. Let the one who knows send a notice.** Such a call from the bank to the app is a **webhook**. The app checks its signature, puts it into a queue and answers "received" at once. Workers do the rest.

A doorbell saves many trips to the door. But a broken one is silent, just like an empty street. So the daily refresh stays, as a safety net for lost notices.

<!-- level: advanced -->

**Where does 1,929 come from?** 5 billion payments in 30 days: 5,000,000,000 / 2,592,000 seconds.

**Why check a signature?** The address is open to the internet. Without a check, anybody could invent payments.

**Why answer at once?** After a long silence, the sender believes that the notice was lost, and sends it again.

**Twice, or in the wrong order?** Both happen. Each payment has an id, and an id that was seen before is skipped: see [safe repeats](concept:idempotent-operations).

**The bank sends no notices?** Then ask often, but only for the few users who have set a limit and are active now.

**Where the picture breaks down:** you hear the bell or not. A notice that got no answer is usually sent again, for hours or days.


## Over the line, once {#limit-crossing-alerts}
<!-- locator: Idea 2 -->
<!-- concept: limit-crossing-alerts -->
<!-- level: beginner -->

Nia has set a limit of 300 euros for food. This month's total is 280. A payment of 35 comes in, and the total is 315: the app warns her.

Then she buys bread for 5 euros. The total is 320. If the app only looks at "over 300", it warns again, and again with each apple.

**Warn when the total crosses the limit: before it was not over, and now it is.**

It is like the bell of a shop door. It rings when you walk in, not all the time while you are inside.

The picture stops here: whoever goes out and in again rings twice. After a refund, a total can do the same. So the app saves a note that it has warned her.

<!-- level: intermediate -->

The app keeps a running total for each user, month and category. The limit for food is 300 euros.

| Payment | Before | After | |
|---|---|---|---|
| 15 | 265 | 280 | |
| 35 | 280 | 315 | warn |
| 5 | 315 | 320 | |

**Warn when the total crosses the limit: before it was not over, and now it is.** So each change needs two numbers, before and after. The third payment finds the total already over, and stays silent.

A shop bell rings when you walk in, not while you are inside. But if you go out and in again, it rings again. A refund can bring the total back under the limit. For *one* warning a month, save a note: "warned: Nia, March, food".

<!-- level: advanced -->

**Two payments in the same moment?** The total is 280. Two workers both read 280 and add 15 each. Both write 295, and nobody warns, although 310 was spent. So let the database add in one step and return the new total. See [lost updates](concept:lost-updates).

**Two workers, one note?** The database accepts one row for each user, month and category. Whoever inserts it sends the warning.

**The user lowers the limit?** Then check at this moment too.

**A payment from last month arrives today?** It counts for the month in which it was made.

**Where the picture breaks down:** a bell rings once and is done. A message can fail on its way, so sending it is a job in a queue.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

The first design, with its daily refresh and its totals, is "Design a personal finance service" in [System Design Interview Prep](/pathways/system-design-interview).

- [Design Mint.com](https://github.com/donnemartin/system-design-primer/blob/master/solutions/system_design/mint/README.md), in The System Design Primer by Donne Martin (CC BY 4.0): the first design, adapted, with one need changed.
- [Receive events in your webhook endpoint](https://docs.stripe.com/webhooks), in the Stripe documentation: signatures, quick answers and repeated events.
