---
slug: needs-and-numbers
title: Needs and numbers
objectives:
- Tell what a system does from how well it does it
- Estimate load and storage in a minute
concepts:
- system-requirements
- capacity-estimates
exercises:
- key: system-requirements-recall-1
  concept: system-requirements
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Which of these is a non-functional requirement?
  options:
  - text: A search answers within half a second
    correct: true
  - text: A user can search for a book by title
    note: This says what the system does, so it is functional.
  - text: A user can delete an old search again
    note: This is a function too.
  reference_answer: It says *how well* the search works.
  difficulty: 1
- key: system-requirements-recall-2
  concept: system-requirements
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What makes a requirement useful?
  options:
  - text: It can be checked
    correct: true
  - text: It sounds ambitious
    note: An ambitious wish that nobody can check settles no argument.
  - text: It names a product
    note: '"Use database X" is a solution. The need behind it is missing.'
  reference_answer: You should be able to say later whether it was met.
  difficulty: 1
- key: system-requirements-apply-1
  concept: system-requirements
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A client wants "a fast site that is always up". What do you do first?
  options:
  - text: Ask how fast, how often down, and for how many
    correct: true
  - text: Pick the largest servers that the budget allows
    note: Without numbers you cannot tell whether they are too large or too small.
  - text: Promise that it will never be down for a moment
    note: No system can keep this promise.
  reference_answer: Turn each vague word into a number that both sides accept.
  difficulty: 2
- key: capacity-estimates-recall-1
  concept: capacity-estimates
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Why do designers round 86,400 to 100,000?
  options:
  - text: A rough result is enough to choose a design
    correct: true
  - text: A day on a server is longer than one on a clock
    note: A day is the same everywhere. It is only rounding.
  - text: A computer cannot divide by 86,400
    note: It can, of course. The rounding is for your head.
  reference_answer: You want to know whether it is 10, 1,000 or 100,000 in a second.
  difficulty: 1
- key: capacity-estimates-recall-2
  concept: capacity-estimates
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Which load should a system be planned for?
  options:
  - text: The load in the busiest hours
    correct: true
  - text: The average load over a year
    note: Then it fails each time the load is above average.
  - text: The load on the very first day
    note: This is often the smallest it will ever see.
  reference_answer: Traffic comes in waves, and users notice the peaks.
  difficulty: 1
- key: capacity-estimates-apply-1
  concept: capacity-estimates
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: An app gets 8,640,000 requests a day. How many is that each second, on average?
  answer: 100
  tolerance: 0
  unit: per second
  reference_answer: A day has 86,400 seconds. The peak may well be some times higher.
  difficulty: 2
- key: capacity-estimates-connect-1
  concept: capacity-estimates
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: A team wants 50 servers for an internal tool with 2,000 users. Nobody has written down a requirement.
    What helps most?
  options:
  - text: Ask for the need, then estimate the load
    correct: true
  - text: Buy half as many servers as a compromise
    note: Half of a guess is still a guess.
  - text: Buy the servers, as more is always safer
    note: More machines cost money, and more parts can fail.
  reference_answer: Even 100 requests a day from each user are only 200,000, about 2 each second. One small server
    would do, plus a spare.
  difficulty: 3
- key: system-requirements-do-1
  concept: system-requirements
  kind: check
  dimension: application
  format: sort
  prompt: A new photo app. What it does, or how well?
  groups:
    What it does:
    - Users can upload a photo
    - Users can share a link
    How well:
    - An upload takes less than 2 seconds
    - The app is down for at most 1 hour a year
  reference_answer: Functions are the "what". Speed, availability and cost are the "how well".
  difficulty: 2
- key: system-requirements-do-2
  concept: system-requirements
  kind: check
  dimension: application
  format: blanks
  prompt: Turn a vague wish into a requirement that can be checked.
  text: '{{95%}} of page views take less than {{300 ms}}, also with {{10,000}} users at the same time.'
  decoys:
  - quickly
  - many
  - mostly
  reference_answer: Only numbers can be checked later. "Quickly" and "many" mean something else to everyone.
  difficulty: 2
- key: system-requirements-solve-3
  concept: system-requirements
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: A list of requirements for a ticket shop. Find the line that nobody can check, and fix it.
  lines:
  - A user can buy up to 6 tickets.
  - A seat is never sold twice.
  - The page with the seats is very fast.
  - Video is not part of the first version.
  wrong: 2
  fix: The page with the seats loads within 1 second for 95% of users.
  decoys:
  - The page with the seats is faster than that of others.
  - The page with the seats is modern and quick.
  reference_answer: A share of users and a time limit make it something that you can measure.
  difficulty: 2
- key: capacity-estimates-do-1
  concept: capacity-estimates
  kind: check
  dimension: application
  format: blanks
  prompt: An app gets 17,280,000 requests a day. Fill the gaps so that the program prints 200, the average per second.
  code: true
  text: |-
    requests = 17_280_000
    seconds = {{24}} * 60 * 60
    print(round(requests {{/}} {{seconds}}))
  decoys:
  - '7'
  - '12'
  - '*'
  reference_answer: A day has 24 × 60 × 60 = 86,400 seconds.
  difficulty: 2
- key: capacity-estimates-do-2
  concept: capacity-estimates
  kind: check
  dimension: application
  format: order
  prompt: Put a rough estimate in order.
  items:
  - Guess how many users there are, and what each does in a day
  - Multiply them to get the requests per day
  - Divide by the seconds in a day
  - Multiply by 3 or so to allow for the peak
  reference_answer: From people to a day, from a day to a second, and from the average to the peak.
  difficulty: 2
- key: capacity-estimates-solve-3
  concept: capacity-estimates
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: Users upload 200,000 photos of 5 MB each day. The program should print 1.0, in terabytes, but prints 1000.0.
    Find the line to fix.
  code: true
  lines:
  - photos = 200_000
  - mb_each = 5
  - mb_in_a_tb = 1_000
  - print(photos * mb_each / mb_in_a_tb)
  wrong: 2
  fix: mb_in_a_tb = 1_000_000
  decoys:
  - mb_in_a_tb = 100_000
  - mb_in_a_tb = 1_000_000_000
  reference_answer: A thousand MB make a GB, and a thousand GB make a TB. So a TB is a million MB.
  difficulty: 3
- key: system-requirements-distinguish-1
  concept: system-requirements
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Notes for a clinic booking app. Which lines say what is needed, and which say how to build it?
  groups:
    A need:
    - Patients can cancel a visit
    - Free times show within 1 second
    - No booking is lost in a power cut
    A way to build it:
    - Keep the bookings in PostgreSQL
    - Put a cache before the database
    - Run three copies of the server
  replies:
  - piece: Patients can cancel a visit
    note: This is something a user can do.
  - piece: Free times show within 1 second
    note: This says how well. It names no way to do it.
  - piece: No booking is lost in a power cut
    note: This is a promise about the data, not a method.
  - piece: Keep the bookings in PostgreSQL
    note: This picks a product.
  - piece: Put a cache before the database
    note: This picks a part of the design.
  - piece: Run three copies of the server
    note: This is one way to stay up.
  reference_answer: A requirement says what must be true. A product, a number of servers or a technique is one way
    to get there.
  difficulty: 3
- key: system-requirements-transfer-1
  concept: system-requirements
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: A lift company promises that 95% of calls are answered within 40 seconds. In a test of 400 calls, 372
    were answered within 40 seconds. How many more calls had to be that quick to keep the promise?
  answer: 8
  tolerance: 0
  unit: calls
  reference_answer: 95% of 400 is 380, and 380 - 372 = 8. A requirement with a share and a time can be checked like
    this.
  difficulty: 3
- key: capacity-estimates-distinguish-1
  concept: capacity-estimates
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: blanks
  prompt: An app gets 4,320,000 requests a day. In the busiest hour, requests arrive at 4 times the average rate
    of the day.
  text: |-
    Average: {{50}} requests a second
    Peak: {{200}} requests a second
  decoys:
  - '12.5'
  - 1,200
  - 180,000
  replies:
  - piece: '12.5'
    note: This divides the average by 4. The busiest hour is above the average.
  - piece: 1,200
    note: 4,320,000 / 3,600 is the rate if the whole day arrived in one hour.
  - piece: 180,000
    note: This is the number in an average hour, not in a second.
  reference_answer: A day has 86,400 seconds, so the average is 50. The peak is 4 times that.
  difficulty: 3
- key: capacity-estimates-transfer-1
  concept: capacity-estimates
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: 40 door cameras each record 2 GB a day. The videos are kept for 30 days, and each one is stored twice.
    How many terabytes are needed? 1 TB is 1,000 GB.
  answer: 4.8
  tolerance: 0
  unit: TB
  reference_answer: 40 x 2 GB x 30 x 2 = 4,800 GB, which is 4.8 TB.
  difficulty: 3
---

## Ask before you build {#system-requirements}
<!-- locator: Idea 1 -->
<!-- concept: system-requirements -->
<!-- level: beginner -->

"Build me a bridge." For whom? People on foot, or trains? How many each day? What if it is closed for a week?

A bridge for ten hikers and a bridge for trains are both bridges. They have nearly nothing else in common.

It is the same with software. Before you draw boxes, ask two kinds of question.

*What must it do?* Users can upload a photo.

*How well must it do it?* The photo is there within two seconds, also when a million people use it.

<!-- level: intermediate -->

Two kinds of requirement:

- **Functional:** what it does. "A user can share a photo with a link."
- **Non-functional:** how well. Speed, availability, how fresh data must be, cost, privacy.

A good requirement can be checked. "Fast" cannot. "95% of page views take less than 300 ms" can.

Write down what is *out of scope* too. "No video in the first version" saves weeks.

Then ask which operation is the most frequent, and which failure would be the worst. Those two shape the design more than anything else.

<!-- level: advanced -->

Qualities pull against each other. Data that is always fresh costs speed, or availability when a network link fails. More copies cost money and make changes harder. So do not only list the qualities: rank them. A bank ranks correctness first. A feed of cat pictures would rather be a minute old than down.

Requirements are guesses about the future, and some will be wrong. Ask which decisions are hard to undo, such as the data model and public APIs, and spend your time there. A design for a thousand times today's load is usually a waste: the needs will have changed before the load arrives.


## On the back of an envelope {#capacity-estimates}
<!-- locator: Idea 2 -->
<!-- concept: capacity-estimates -->
<!-- level: beginner -->

You plan a party for 60 people. How many pizzas? You do not need the exact number. Half a pizza each, so about 30. Not 3, and not 300.

A designer does the same. "How many requests come in each second?" One day has about 100,000 seconds. So a million requests a day are about 10 each second.

Ten in a second: one computer can do that. Now you know that you do not need a hundred.

Such a rough sum takes one minute, and can save months.

<!-- level: intermediate -->

Handy numbers: a day has 86,400 seconds, so round to 100,000. A thousand KB is 1 MB, then GB, then TB.

Example: 20 million page views a day, and 2 million new photos of 500 KB each.

```python
views_per_second = 20_000_000 / 86_400
print(round(views_per_second))  # 231
peak = 3 * views_per_second
print(round(peak))  # 694
terabytes_per_day = 2_000_000 * 500 / 1_000_000_000
print(terabytes_per_day)  # 1.0
```

- Plan for the **peak**, not for the average. If you have no data, a factor of 2 to 5 is a common guess.
- Note the ratio of reads to writes. Here it is 10 to 1, so make reading cheap.
- One terabyte a day is 365 in a year, before any backup copies.

<!-- level: advanced -->

**Little's law** links three numbers: requests in progress = arrival rate × time per request. At 200 requests a second and 0.5 seconds each, 100 are in progress at any time. If a slow database doubles the time, you suddenly need twice as many workers for the same traffic.

Queues form well before 100% use. In the simplest queueing model, the waiting time grows like u / (1 - u), where u is the share of time that the server is busy. At 50% that factor is 1, at 90% it is 9. So leave headroom.

State your assumptions beside the result. An estimate that others can correct is worth more than one that is exact but cannot be explained.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Service Level Objectives](https://sre.google/sre-book/service-level-objectives/), in Google's Site Reliability Engineering.
- [Introducing Non-Abstract Large System Design](https://sre.google/workbook/non-abstract-design/), in The Site Reliability Workbook.
