---
slug: find-it-then-undo-it
title: Find it, then undo it
objectives:
- Read a trace, and find the part where the time is spent
- Decide when to go back to the last good version, and what that does not repair
concepts:
- request-tracing
- rollback-first
exercises:
- key: request-tracing-do-1
  concept: request-tracing
  kind: check
  dimension: application
  format: blanks
  prompt: A search takes 600 ms. The page runs from 0 to 600 and calls the search part, which runs from 50 to 540.
    The search part calls the database, which runs from 60 to 500. What is the own time of each?
  text: 'The page: {{110}} ms


    The search part: {{50}} ms


    The database: {{440}} ms'
  decoys:
  - '600'
  - '490'
  replies:
  - piece: '600'
    gap: 1
    note: This is its whole time. Take away the 490 ms of the search part.
  - piece: '490'
    gap: 2
    note: This is its whole time. Take away the 440 ms of the database.
  - piece: '490'
    gap: 1
    note: This is the time of the search part. How much of the 600 is left?
  - piece: '110'
    gap: 2
    note: This is 600 - 490, so it belongs to the page.
  - piece: '440'
    gap: 2
    note: This is the part that it calls. How much of the 490 is left?
  - piece: '600'
    gap: 3
    note: 'It calls nobody, so its own time is its whole time: from 60 to 500.'
  reference_answer: 110 + 50 + 440 = 600. The own times add up to the whole wait.
  difficulty: 2
- key: request-tracing-do-2
  concept: request-tracing
  kind: check
  setting: incident
  dimension: application
  format: order
  prompt: Some orders are slow, and nobody knows why. Put the search in order.
  items:
  - Pick one slow order and read its number
  - Collect the notes of all parts with this number
  - Work out the own time of each part
  - Look inside the part with the most own time
  replies:
  - piece: Collect the notes of all parts with this number
    before: Pick one slow order and read its number
    note: Which notes? First you need the number.
  - piece: Work out the own time of each part
    before: Collect the notes of all parts with this number
    note: The times are in the notes.
  - piece: Look inside the part with the most own time
    before: Work out the own time of each part
    note: You do not know yet which part that is.
  reference_answer: The number leads to the notes, the notes to the times, and the times to one part.
  difficulty: 1
- key: rollback-first-do-1
  concept: rollback-first
  kind: check
  setting: incident
  dimension: application
  format: order
  prompt: A release goes wrong. Customers are leaving. Put the steps in order.
  items:
  - Version 42 goes online
  - Errors rise within minutes
  - Put version 41 back
  - See that the errors are gone
  - Search for the mistake in version 42
  - Put the repaired version 43 online
  replies:
  - piece: Put version 41 back
    before: Errors rise within minutes
    note: Without any trouble, there is no reason to go back.
  - piece: Search for the mistake in version 42
    before: Put version 41 back
    note: Customers are leaving while you search.
  - piece: See that the errors are gone
    before: Put version 41 back
    note: First do something against them.
  - piece: Search for the mistake in version 42
    before: See that the errors are gone
    note: If the errors stay, version 42 was not to blame, and you would search in vain.
  - piece: Put the repaired version 43 online
    before: Search for the mistake in version 42
    note: What would be repaired? First find the mistake.
  reference_answer: Undo, check, and only then understand.
  difficulty: 1
- key: rollback-first-do-2
  concept: rollback-first
  kind: check
  setting: incident
  dimension: application
  format: sort
  prompt: Would going back to the version before help?
  groups:
    Probably yes:
    - Errors began just after a release
    - Pages got slow after a new setting
    Probably no:
    - Ten times more visitors than ever
    - The bank that takes payments is down
  replies:
  - piece: Errors began just after a release
    note: The change is the first suspect.
  - piece: Pages got slow after a new setting
    note: A setting is a change too, and it can be set back.
  - piece: Ten times more visitors than ever
    note: The old version would drown in the same crowd.
  - piece: The bank that takes payments is down
    note: No version of your site can repair the bank.
  reference_answer: Ask what changed on your side just before the trouble. If nothing did, there is nothing to undo.
  difficulty: 2
- key: request-tracing-recall-1
  concept: request-tracing
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: Type the missing word.
  typed: true
  text: To follow one request, every part writes down its times next to the same {{number}}.
  decoys:
  - password
  accept:
  - - Number
    - NUMBER
    - id
    - Id
    - ID
    - identifier
    - Identifier
    - IDENTIFIER
    - code
    - Code
    - CODE
    - key
    - Key
    - KEY
    - trace id
    - Trace id
    - trace number
    - Trace number
    - request id
    - Request id
    - request number
    - Request number
    - tracking number
    - Tracking number
    - label
    - Label
    - LABEL
  replies:
  - piece: password
    gap: 1
    note: Nothing is secret here. What do a parcel and a request have in common?
  reference_answer: With the number, notes from many machines can be put side by side.
  difficulty: 1
- key: request-tracing-recall-2
  concept: request-tracing
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: Type the missing word.
  typed: true
  text: Own time is the whole time of a part, minus the time in which it {{waits}} for other parts.
  decoys:
  - works
  accept:
  - - Waits
    - WAITS
    - is waiting
    - Is waiting
    - waited
    - Waited
    - WAITED
    - has to wait
    - Has to wait
    - sits waiting
    - Sits waiting
  replies:
  - piece: works
    gap: 1
    note: Its own work is what remains. What is taken away?
  reference_answer: A part that only waits is not the slow one.
  difficulty: 1
- key: request-tracing-apply-1
  concept: request-tracing
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A part takes 700 ms in all. In this time, it calls one service for 150 ms and then another for 380 ms.
    What is its own time in ms?
  answer: 170
  tolerance: 0
  reference_answer: 700 - 150 - 380 = 170. The two calls come one after the other, so both are taken away.
  difficulty: 2
- key: request-tracing-apply-2
  concept: request-tracing
  kind: end_check
  stage: apply
  setting: incident
  dimension: application
  format: choice
  prompt: A slow trace. The website takes 1,000 ms in all and calls "checkout", which takes 960. "Checkout" calls
    "addresses" for 30 ms and then "payments" for 40. Where do you look first?
  options:
  - text: In the website, which takes the longest in all
    note: 960 of its 1,000 ms are spent waiting for checkout.
  - text: In payments, which comes last in the chain
    note: It takes only 40 ms.
  - text: In checkout, which waits for only 70 ms
    correct: true
  reference_answer: 'Own times: website 40, checkout 890, addresses 30, payments 40.'
  difficulty: 2
- key: request-tracing-distinguish-1
  concept: request-tracing
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: 'What answers each question: one trace, or a count over all requests?'
  groups:
    One trace:
    - Where did order 7f3 wait?
    - Did this page ask for the stock twice?
    A count over all:
    - How many orders failed today?
    - What share takes over a second?
  replies:
  - piece: Where did order 7f3 wait?
    note: It is about one request and its path.
  - piece: Did this page ask for the stock twice?
    note: The trace shows each call that the page made.
  - piece: How many orders failed today?
    note: One request cannot tell you how many there are.
  - piece: What share takes over a second?
    note: A share needs all requests, or a large sample.
  reference_answer: Counts say that something is wrong and how often. A trace says where.
  difficulty: 3
- key: request-tracing-transfer-1
  concept: request-tracing
  kind: end_check
  stage: transfer
  setting: incident
  dimension: synthesis
  format: choice
  prompt: 'A passport takes 30 days. The stamps on one form: reception, day 0 to 2. Check, day 2 to 5. Printing,
    day 26 to 30. Where should the office look first?'
  options:
  - text: At the printing, the longest of the three jobs
    note: It takes 4 days. A much longer time has no stamp at all.
  - text: At the three weeks between check and printing
    correct: true
  - text: At the reception, since everything starts there
    note: It takes 2 days. Ask where most of the 30 days went.
  reference_answer: For 21 days the form lay in a tray. Time that belongs to no part is a queue.
  difficulty: 3
- key: rollback-first-recall-1
  concept: rollback-first
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: Type the missing word.
  typed: true
  text: If a change broke the system, first go back to the last {{good}} version.
  decoys:
  - new
  accept:
  - - Good
    - GOOD
    - working
    - Working
    - WORKING
    - healthy
    - Healthy
    - HEALTHY
    - stable
    - Stable
    - STABLE
    - known good
    - Known good
    - safe
    - Safe
    - SAFE
    - correct
    - Correct
    - CORRECT
    - intact
    - Intact
    - INTACT
    - functioning
    - Functioning
    - FUNCTIONING
    - error-free
    - Error-free
    - sound
    - Sound
    - SOUND
  replies:
  - piece: new
    gap: 1
    note: The newest version is the one that broke it.
  reference_answer: It is known to work, so the harm ends at once.
  difficulty: 1
- key: rollback-first-recall-2
  concept: rollback-first
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: A rollback has helped, and the users are safe. Type the missing word.
  typed: true
  text: Now it is time to look for the {{cause}}.
  decoys:
  - version
  accept:
  - - Cause
    - CAUSE
    - reason
    - Reason
    - REASON
    - bug
    - Bug
    - BUG
    - error
    - Error
    - ERROR
    - mistake
    - Mistake
    - MISTAKE
    - fault
    - Fault
    - FAULT
    - root cause
    - Root cause
    - problem
    - Problem
    - PROBLEM
    - defect
    - Defect
    - DEFECT
  replies:
  - piece: version
    gap: 1
    note: It is known which version was bad. What is not known yet?
  reference_answer: Without the cause, the next release would bring the same trouble back.
  difficulty: 1
- key: rollback-first-apply-1
  concept: rollback-first
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A fault costs a shop 30 orders a minute. Finding and repairing it takes 45 minutes. Going back to the
    old version takes 5. How many orders does the shop save by going back first?
  answer: 1200
  tolerance: 0
  reference_answer: 45 x 30 = 1,350 lost orders against 5 x 30 = 150. The difference is 1,200.
  difficulty: 2
- key: rollback-first-apply-2
  concept: rollback-first
  kind: end_check
  stage: apply
  setting: review
  dimension: application
  format: choice
  prompt: 'Version 42 saves addresses in a new form. It has another mistake, but nobody can go back: version 41
    crashes on the new addresses. What should have come before version 42?'
  options:
  - text: A release that can read both forms
    correct: true
  - text: A longer test of version 42 in the office
    note: Some mistakes slip through every test. The way back would still be blocked.
  - text: A backup of all addresses in the old form
    note: It would help to repair the data, but orders since then would be missing from it.
  reference_answer: If every running program can read the new form first, going back stays possible.
  difficulty: 3
- key: rollback-first-distinguish-1
  concept: rollback-first
  kind: end_check
  stage: distinguish
  setting: incident
  dimension: analysis
  format: sort
  prompt: A bad version ran for an hour. Then the old one came back. What is right again by itself?
  groups:
    Right again:
    - The speed of the search page
    - The buttons that had disappeared
    Still wrong:
    - 500 orders saved with a wrong price
    - Emails sent to the wrong people
  replies:
  - piece: The speed of the search page
    note: It depends only on the running program.
  - piece: The buttons that had disappeared
    note: They are part of the program, and the old one has them.
  - piece: 500 orders saved with a wrong price
    note: They are in the database. A program change does not touch them.
  - piece: Emails sent to the wrong people
    note: They have left the house.
  reference_answer: A rollback changes the program, not what the program has already done.
  difficulty: 3
- key: rollback-first-transfer-1
  concept: rollback-first
  kind: end_check
  stage: transfer
  setting: incident
  dimension: synthesis
  format: choice
  prompt: A bakery uses a new flour since this morning, and the bread does not rise. The shop opens in an hour.
    What should the baker do?
  options:
  - text: Find out what is wrong with the new flour
    note: That may take days, and the shop opens in an hour.
  - text: Bake the next loaves with the old flour
    correct: true
  - text: Bake again with the new flour, but longer
    note: This is a guess, and the shelves may stay empty.
  reference_answer: The old flour is the last good version. The new one can be examined in the afternoon.
  difficulty: 2
- key: rollback-first-connect-1
  concept: rollback-first
  kind: end_check
  stage: connect
  setting: incident
  dimension: synthesis
  format: choice
  prompt: A release at 10:00. At 10:10, the checkout takes 3 seconds, not 0.3 as before, and customers leave. A
    trace shows that 2.8 seconds are own time of "checkout", the part that was changed. What now?
  options:
  - text: Read the new code of "checkout" first
    note: The trace shows where to read, but customers leave while you read.
  - text: Put more servers behind "checkout"
    note: More servers do not make one slow piece of work quicker.
  - text: Go back first, then read that code
    correct: true
  reference_answer: 'The trace points to the changed part, so going back will very probably help. Keep the trace:
    it shows where to search afterwards.'
  difficulty: 4
---

## One number for the whole trip {#request-tracing}
<!-- locator: Idea 1 -->
<!-- concept: request-tracing -->
<!-- level: beginner -->

A customer of a pizza shop taps "order" and waits. The request passes four parts: website, orders, stock and prices. Each team says: "Our part is fine."

So the website gives the request a number, 7f3, and passes it on. Each part writes down 7f3 with its start and end. The website and orders mostly waited for others. Prices alone took 650 of the 900 milliseconds.

**Give each request a number and pass it on. The notes with this number show where the time went.** Together they are a **trace**.

It is like the tracking number of a parcel, which is scanned at every stop.

The picture stops here: a parcel is in one place at a time. A request can be in two parts at once.

<!-- level: intermediate -->

An order takes 900 ms. All four parts noted their times under the same number, 7f3:

| Part | From, to | Whole | Own |
|---|---|---|---|
| website | 0, 900 | 900 | 100 |
| orders | 50, 850 | 800 | 90 |
| stock | 100, 160 | 60 | 60 |
| prices | 170, 820 | 650 | 650 |

**Give each request a number and pass it on. The notes with this number show where the time went.** Together they are a **trace**, and each row is a **span**.

"Orders" looks slow with 800 ms, but it mostly waits for other parts. Its **own time** is 800 - 60 - 650 = 90. So look inside prices.

It is like a parcel, scanned at every stop. But a parcel is in one place at a time. A request can be in two.

<!-- level: advanced -->

**Calls at the same time.** Do not subtract both. Subtract the time in which at least one of them was running.

**Time that belongs to nobody.** "Orders" calls at 160, and "prices" starts at 400? The network or a queue took 240 ms.

**Keep every trace?** That is often too much. Keep a small share, and all that were slow or failed.

**Which one do you look at?** A typical one tells you little about the [slowest requests](concept:tail-latency). Compare a slow trace with a normal one.

**What breaks a trace?** One part that does not pass the number on. All behind it is missing.

**Where the picture breaks down:** a parcel firm always scans. In a program, somebody has to build it in, before the bad day.


## Turn the tap back {#rollback-first}
<!-- locator: Idea 2 -->
<!-- concept: rollback-first -->
<!-- level: beginner -->

At 14:00, the pizza shop puts version 42 of its website online. At 14:05, 20 orders a minute begin to fail.

One team would search for the mistake now. That takes an hour, and 1,200 orders are lost. Another team puts version 41 back within five minutes. It loses 100 orders, and then searches in peace.

**If a change broke it, go back to the last good version first. Look for the cause afterwards.** Going back is called a **rollback**.

You turn a tap, and water drips from the ceiling. You turn it back at once, and only then ask why.

The picture stops here: the floor is already wet. What the new version did, such as wrong emails, is not undone.

<!-- level: intermediate -->

Version 42 of a pizza shop goes online at 14:00. From 14:05, 20 orders a minute fail.

| Plan | Takes | Orders lost |
|---|---|---|
| find the mistake, repair it | 60 min | 1,200 |
| put version 41 back | 5 min | 100 |

**If a change broke it, go back to the last good version first. Look for the cause afterwards.** You do not need to know *what* is wrong. It is enough that the trouble began with the change.

Save the logs and a slow trace before you go back. You will need them to find the cause.

You turn a tap, and the ceiling drips: turn it back, then ask why. But the floor stays wet. A **rollback** brings back the old program. It does not repair wrong data or call back emails.

<!-- level: advanced -->

**When does it not help?** When too many visitors came, or a partner is down.

**What counts as a change?** Settings and new machines too, not only code. Keep a list of all changes with their times.

**When is it not possible?** If version 42 saved data that 41 cannot read. So change a format in two releases: first one that *reads* both forms, later one that writes the new form. See [rolling out a schema change](concept:rolling-schema-changes).

**Smaller harm:** give version 42 to 5% of the users first. If it is bad, 95% never see it. This is a **canary release**.

**Where the picture breaks down:** a tap can always be turned back. A rollback has to be possible, quick and tried out beforehand.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Traces](https://opentelemetry.io/docs/concepts/signals/traces/), in the OpenTelemetry documentation: traces, spans and how the number travels.
- [Effective Troubleshooting](https://sre.google/sre-book/effective-troubleshooting/), in Google's Site Reliability Engineering: first make the system work again.
- [Ensuring rollback safety during deployments](https://builder.aws.com/content/3F04j2yRAAMBuPSPs50xwXZqg01/ensuring-rollback-safety-during-deployments), in the Amazon Builders' Library: changing a format in two steps.
