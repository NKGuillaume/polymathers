---
slug: watch-and-improve
title: Watch and improve
objectives:
- Work out an error budget
- Take one design from needs to numbers to a drawing
concepts:
- service-level-objectives
- design-walkthrough
exercises:
- key: service-level-objectives-recall-1
  concept: service-level-objectives
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What is an error budget?
  options:
  - text: The share of failures that the goal allows
    correct: true
  - text: The money that is set aside for repairs
    note: It is counted in requests or minutes, not in money.
  - text: The number of bugs that are still open
    note: Bugs may cause failures, but the budget counts the failures themselves.
  reference_answer: With a goal of 99.9%, it is the other 0.1%.
  difficulty: 1
- key: service-level-objectives-recall-2
  concept: service-level-objectives
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Which of these is one of the four golden signals?
  options:
  - text: 'Latency: how long requests take'
    correct: true
  - text: 'Staff: how many people are at work'
    note: Useful to know, but not a signal of the system.
  - text: 'Age: how old the source code is'
    note: Old code can run very well.
  reference_answer: The other three are traffic, errors and saturation.
  difficulty: 1
- key: service-level-objectives-apply-1
  concept: service-level-objectives
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: The goal is 99.9% good requests. This month there were 2,000,000 requests. How many may fail?
  answer: 2000
  tolerance: 0
  unit: requests
  reference_answer: One in a thousand. If 1,900 have failed already, hold back with risky changes.
  difficulty: 2
- key: design-walkthrough-recall-1
  concept: design-walkthrough
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What comes first in a design?
  options:
  - text: Clear needs and rough numbers
    correct: true
  - text: A drawing with all the servers
    note: How many you need depends on the numbers.
  - text: The choice of a database product
    note: This follows from how the data is used.
  reference_answer: Without them, you cannot tell a good design from a bad one.
  difficulty: 1
- key: design-walkthrough-recall-2
  concept: design-walkthrough
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: When should you add another part, such as a cache?
  options:
  - text: When a number shows that it is needed
    correct: true
  - text: When other large companies have one too
    note: They have other needs and other numbers.
  - text: When the drawing still has room for it
    note: Each part has to be run, watched and paid for.
  reference_answer: Each part has a price, so it needs a reason.
  difficulty: 1
- key: design-walkthrough-apply-1
  concept: design-walkthrough
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: Your link service gets 100 readings for every write. Which improvement should you look at first?
  options:
  - text: A cache for the most popular links
    correct: true
  - text: A queue for all the new links
    note: Writes are the small part of the load.
  - text: A second database for writing only
    note: The writes were never the problem.
  reference_answer: Improve the part that carries most of the load.
  difficulty: 2
- key: design-walkthrough-connect-1
  concept: design-walkthrough
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: The goal is that 99.9% of openings take less than 100 ms. Click counting sometimes takes 400 ms and runs
    before the redirect. What do you change?
  options:
  - text: Count later, through a queue
    correct: true
  - text: Lower the goal to 400 ms
    note: The goal came from the needs. Here a simple change can meet it.
  - text: Count twice, to be exact
    note: This makes each opening even slower.
  reference_answer: Counting is not needed for the answer, so it must not delay it.
  difficulty: 3
- key: service-level-objectives-do-1
  concept: service-level-objectives
  kind: check
  dimension: application
  format: blanks
  prompt: The goal is 99.9% good requests. Fill the gaps so that the program prints 1000, the number that may fail
    out of a million.
  code: true
  text: |-
    total = {{1_000_000}}
    goal_per_thousand = 999
    budget = total {{*}} (1000 {{-}} goal_per_thousand) // 1000
    print(budget)
  decoys:
  - '10_000'
  - +
  - /
  reference_answer: One in a thousand may fail, and a thousandth of a million is 1,000.
  difficulty: 2
- key: service-level-objectives-do-2
  concept: service-level-objectives
  kind: check
  dimension: application
  format: sort
  prompt: Which golden signal is it?
  groups:
    Latency:
    - The page takes 2 seconds
    Errors:
    - 3% of the requests end with 500
    Saturation:
    - The disk is 95% full
  reference_answer: 'The fourth signal is traffic: how much is being asked of the system.'
  difficulty: 2
- key: service-level-objectives-solve-3
  concept: service-level-objectives
  kind: end_check
  stage: apply
  dimension: application
  format: sort
  prompt: Should this wake a person at night?
  groups:
    Wake somebody:
    - One in ten payments fails
    - The error budget of a month will be gone in an hour
    Can wait until morning:
    - One of ten servers was replaced automatically
    - A disk will be full in three weeks
  reference_answer: Wake people when users are being hurt now, and there is something to do. The rest goes onto
    a list.
  difficulty: 2
- key: design-walkthrough-do-1
  concept: design-walkthrough
  kind: check
  dimension: application
  format: order
  prompt: Put the steps of a design in order.
  items:
  - Clarify what the system must do, and how well
  - Estimate the load and the storage
  - Draw the simplest design that could work
  - Find the part that would fail first
  - Improve that part, and check again
  reference_answer: The numbers show which part is the weakest. Without them you would be guessing.
  difficulty: 2
- key: design-walkthrough-do-2
  concept: design-walkthrough
  kind: check
  dimension: application
  format: sort
  prompt: A service shortens links. Which part solves which problem?
  groups:
    Cache:
    - A few popular links are opened all the time
    Queue:
    - Counting the clicks slows down the redirect
    Rate limit:
    - One program creates a million links in an hour
  reference_answer: Each part answers one problem that you have seen or measured.
  difficulty: 2
- key: design-walkthrough-solve-3
  concept: design-walkthrough
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: Short codes use 62 different characters. Fill the gaps so that the program finds the shortest length for
    a billion links. It should print 6.
  code: true
  text: |-
    length = 1
    while 62 {{**}} length {{<}} 1_000_000_000:
        length {{+=}} 1
    print(length)
  decoys:
  - '*'
  - '>'
  - -=
  reference_answer: Five characters give about 916 million codes, which is just too few. Six give nearly 57 billion.
  difficulty: 3
- key: service-level-objectives-distinguish-1
  concept: service-level-objectives
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Indicator, objective or error budget?
  groups:
    SLI:
    - Last week 99.95% of requests succeeded
    - Today 97% of pages loaded within 300 ms
    SLO:
    - At least 99.9% must succeed over 30 days
    Error budget:
    - 0.1% of the requests may fail in 30 days
  replies:
  - piece: Last week 99.95% of requests succeeded
    note: A measured value.
  - piece: Today 97% of pages loaded within 300 ms
    note: A measured value.
  - piece: At least 99.9% must succeed over 30 days
    note: A target with a time window.
  - piece: 0.1% of the requests may fail in 30 days
    note: What the target leaves over.
  reference_answer: The SLI is what you measured, the SLO is the goal for it, and the error budget is the failure
    the goal allows.
  difficulty: 3
- key: service-level-objectives-transfer-1
  concept: service-level-objectives
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: A heating company's app should be up 99.5% of each 30 days. This month it has already been down for 2
    hours. How many more minutes of outage does the goal allow?
  answer: 96
  tolerance: 0
  unit: minutes
  reference_answer: 0.5% of 720 hours is 3.6 hours, or 216 minutes. 216 - 120 = 96.
  difficulty: 3
- key: design-walkthrough-distinguish-1
  concept: design-walkthrough
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: blanks
  prompt: A link service answers an opened short link with a redirect. A browser may remember one kind of redirect,
    and then skip your server. Pick the status code for each need.
  text: |-
    Count every click and allow a new target: {{302}}
    Target never changes, spare the servers: {{301}}
  decoys:
  - '404'
  - '429'
  replies:
  - piece: '404'
    note: This says that the link was not found, so nobody is sent anywhere.
  - piece: '429'
    note: This says that the caller asks too often.
  reference_answer: A browser may remember a 301 and skip your server. With a 302 it asks again each time.
  difficulty: 3
- key: design-walkthrough-transfer-1
  concept: design-walkthrough
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: order
  prompt: A school wants a web page with today's lunch menu. Put the design steps in order. Two are not needed.
  items:
  - Learn who reads the menu, and when
  - Estimate the requests at the noon peak
  - Build one server with one table
  - 'Measure: reading the table is too slow'
  - Add a cache for today's menu
  decoys:
  - Buy ten servers before any estimate
  - Split the page into microservices
  replies:
  - piece: Buy ten servers before any estimate
    note: Without numbers, you cannot say how many are needed.
  - piece: Split the page into microservices
    note: One small page has no teams or machines that differ.
  reference_answer: Needs first, then numbers, then the simplest thing. Add a part only when a measurement asks
    for it.
  difficulty: 3
---

## Good enough {#service-level-objectives}
<!-- locator: Idea 1 -->
<!-- concept: service-level-objectives -->
<!-- level: beginner -->

A bus line promises: "95 of 100 buses are on time." That is a goal you can check. Count the buses.

It also says something else: 5 of 100 *may* be late. If only one was late this month, the company can risk trying a new route. If four were late, it had better be careful.

A service can have such a goal: "999 of 1,000 requests go well." The one that may fail is not a shame. It is a **budget**. You can spend it on new things.

<!-- level: intermediate -->

Three terms:

- **SLI**, the indicator: what you measure, such as the share of requests that succeed within 300 ms.
- **SLO**, the objective: the goal, such as 99.9% over 30 days.
- **Error budget:** what is left, here 0.1%.

```python
minutes = 30 * 24 * 60
print(round(minutes * 0.001, 1))  # 43.2
print(round(minutes * 0.0001, 2))  # 4.32
```

So 99.9% allows about 43 minutes of full outage in 30 days, and 99.99% only about 4.

For daily watching, Google's SRE book names four **golden signals**: latency, traffic, errors, and saturation (how full the system is).

Alert a person only if users are affected or soon will be, and there is something to do.

<!-- level: advanced -->

Each extra nine costs far more than the last, and at some point nobody notices it. If a phone's network fails 1% of the time, your fifth nine is invisible. So the right goal is rarely 100%, which would also forbid every change.

Good alerts look at the **burn rate**: how fast the budget is being used up. A rate of 1 uses it exactly by the end of the period. At a rate of 14.4 over 30 days, 2% of it is gone in one hour, which is worth waking somebody for.


## Shorten a link, step by step {#design-walkthrough}
<!-- locator: Idea 2 -->
<!-- concept: design-walkthrough -->
<!-- level: beginner -->

Let us build a small service. You give it a long web address. It gives you a short one. Whoever opens the short one is sent to the long one.

First: *what do people do most?* They open links, far more often than they make them.

Second: *how much?* A rough sum.

Third: *the simplest thing that works.* One server and one table: short code, long address.

Fourth: *what breaks first?* Only this part gets better. Then look again.

You do not begin with a hundred boxes. You begin with two, and add one when a number says so.

<!-- level: intermediate -->

**Needs:** make a link, open a link. Opening must be quick.

**Numbers:** say 1 million new links and 100 million openings a day.

```python
print(round(1_000_000 / 86_400))  # 12
print(round(100_000_000 / 86_400))  # 1157
print(62 ** 7)  # 3521614606208
```

Twelve writes a second are easy. Seven characters from a-z, A-Z and 0-9 give 3.5 trillion codes, which is plenty.

**Simple design:** `POST /links` stores a row, and `GET /{code}` looks it up and answers with a redirect.

**The weak point:** reading. Links hardly ever change, and a few are very popular. So put a cache in front of the table, and several stateless servers behind a load balancer. Counting clicks can go into a queue, so that it never slows down an opening.

<!-- level: advanced -->

Now question the design. *What if the cache is empty?* At a peak of perhaps 5,000 readings a second by key, one well-indexed database may cope, but test it. *What if the database fails?* Popular links go on working from the cache, and a follower can take over.

*How are codes made?* Counting up is simple, but lets people guess the next link. Random codes need a check for collisions, which a unique constraint gives you.

*Which redirect?* `301` lets browsers remember the target, which saves load but hides later clicks from you, and you cannot change the target. `302` keeps control. Neither is "right": it depends on the needs from step one.

*And abuse?* Short links hide where they lead, so you need a rate limit and a way to block bad targets.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Monitoring Distributed Systems](https://sre.google/sre-book/monitoring-distributed-systems/), in Google's Site Reliability Engineering.
- [Implementing SLOs](https://sre.google/workbook/implementing-slos/), in The Site Reliability Workbook.
