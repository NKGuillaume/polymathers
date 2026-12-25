---
slug: fast-and-available
title: Fast and available
objectives:
- Tell latency from throughput, and use the latency numbers
- Work out the availability of parts in series and in parallel
concepts:
- latency-and-throughput
- availability-arithmetic
exercises:
- key: latency-and-throughput-recall-1
  concept: latency-and-throughput
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What is latency?
  options:
  - text: The time that one request takes
    correct: true
  - text: The number of requests done in a second
    note: That is throughput.
  - text: The number of users at the same moment
    note: That is a load. It may change the latency, but it is not the same.
  reference_answer: You feel latency as waiting.
  difficulty: 1
- key: latency-and-throughput-recall-2
  concept: latency-and-throughput
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: A page is fast for one user and slow for 10,000. What kind of problem is this?
  options:
  - text: A scalability problem
    correct: true
  - text: A performance problem for each user
    note: Then it would be slow for a single user too.
  - text: A problem with the user's own computer
    note: 10,000 people do not all have a slow computer.
  reference_answer: The system does not keep up as the load grows.
  difficulty: 1
- key: latency-and-throughput-apply-1
  concept: latency-and-throughput
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A server handles one request at a time, and each takes 20 ms. What is its highest throughput?
  answer: 50
  tolerance: 0
  unit: requests per second
  reference_answer: A second has 1,000 ms. To get more, shorten the work, or do several requests at once.
  difficulty: 2
- key: availability-arithmetic-recall-1
  concept: availability-arithmetic
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: A request needs three services, each up 99.9% of the time. How available is the whole?
  options:
  - text: Less than 99.9%
    correct: true
  - text: Exactly 99.9%
    note: Only if the three always failed at the same moment.
  - text: More than 99.9%
    note: That needs copies of which one is enough. Here all three are needed.
  reference_answer: 0.999 × 0.999 × 0.999 is about 99.7%.
  difficulty: 1
- key: availability-arithmetic-recall-2
  concept: availability-arithmetic
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: How long may a service with 99.99% be down in a year?
  options:
  - text: Just under an hour
    correct: true
  - text: Nearly nine hours
    note: That is 99.9%.
  - text: Nearly four days
    note: That is 99%.
  reference_answer: Each nine divides the time by ten.
  difficulty: 1
- key: availability-arithmetic-apply-1
  concept: availability-arithmetic
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: Two servers are each up 90% of the time and fail independently. One is enough. How available is the pair,
    in percent?
  answer: 99
  tolerance: 0
  unit: '%'
  reference_answer: Both are down in 0.1 × 0.1 = 1% of the time.
  difficulty: 2
- key: availability-arithmetic-connect-1
  concept: availability-arithmetic
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: A page calls three services one after another. Each takes 40 ms and is up 99.9% of the time. One of them
    only picks a background picture. What makes the page both faster and more available?
  options:
  - text: Load the picture later, and let it fail quietly
    correct: true
  - text: Run a second copy of the picture service beside it
    note: This helps availability, but the page still waits 40 ms for it.
  - text: Call the three services in a different order each time
    note: The page still needs all three, and waits just as long.
  reference_answer: 'Without the picture service, the page needs two calls: 80 ms, and about 99.8% where it was
    99.7%.'
  difficulty: 3
- key: latency-and-throughput-do-1
  concept: latency-and-throughput
  kind: check
  dimension: application
  format: sort
  prompt: Is it latency or throughput?
  groups:
    Latency:
    - A search takes 80 ms
    - A letter arrives after two days
    Throughput:
    - A server finishes 900 requests a second
    - A road lets 2,000 cars pass in an hour
  reference_answer: Latency is a time for one thing. Throughput is an amount in a time.
  difficulty: 2
- key: latency-and-throughput-do-2
  concept: latency-and-throughput
  kind: check
  dimension: application
  format: order
  prompt: From the quickest to the slowest.
  items:
  - Read a few bytes from memory
  - Send a small message to a server in the same zone
  - Read from a random place on a hard disk
  - Send a message across the Atlantic and get the reply
  reference_answer: About 150 ns, 250 µs, 25 ms and 100 ms. Each step is at least four times slower than the one
    before.
  difficulty: 2
- key: latency-and-throughput-solve-3
  concept: latency-and-throughput
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: A page asks three services at the same moment. It is ready when the last one has answered. The program
    should print 30, but prints 47. Find the line to fix.
  code: true
  lines:
  - times = [5, 30, 12]
  - ready = sum(times)
  - print(ready)
  wrong: 1
  fix: ready = max(times)
  decoys:
  - ready = min(times)
  - ready = len(times)
  reference_answer: Calls one after another add up. Calls at the same time take as long as the slowest.
  difficulty: 3
- key: availability-arithmetic-do-1
  concept: availability-arithmetic
  kind: check
  dimension: application
  format: sort
  prompt: Are the parts in series or in parallel?
  groups:
    In series:
    - Each order needs the payment service and the stock service
    - Each page needs the web server and the only database
    In parallel:
    - Two web servers, and either can answer
    - Three copies of a file, and one is enough
  reference_answer: Ask what happens if one part is gone. If the whole stops, the parts are in series.
  difficulty: 2
- key: availability-arithmetic-do-2
  concept: availability-arithmetic
  kind: check
  dimension: application
  format: blanks
  prompt: Each server is up 90% of the time. Fill the gaps so that the program prints 0.81 0.99.
  code: true
  text: |-
    a = 0.9
    series = a {{*}} a
    both_down = (1 - a) {{**}} 2
    parallel = {{1}} - both_down
    print(round(series, 2), round(parallel, 2))
  decoys:
  - +
  - /
  - a
  reference_answer: In series, multiply the availabilities. In parallel, multiply the failures and take the result
    from 1.
  difficulty: 2
- key: availability-arithmetic-solve-3
  concept: availability-arithmetic
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: A note about a shop. Find the wrong line and fix it.
  lines:
  - Each order needs the web server and the database.
  - Each of the two is up 99% of the time, and they fail independently.
  - So the shop is up 99% of the time.
  - A second copy of each part would help.
  wrong: 2
  fix: So the shop is up about 98% of the time.
  decoys:
  - So the shop is up about 99.99% of the time.
  - So the shop is up about 50% of the time.
  reference_answer: 'Both are needed, so multiply: 0.99 × 0.99 = 0.9801.'
  difficulty: 3
- key: latency-and-throughput-distinguish-1
  concept: latency-and-throughput
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: blanks
  prompt: A server has 4 workers. A request keeps one worker busy for 200 ms, and requests are always waiting. You
    add 4 more workers that are just as fast and share nothing.
  text: |-
    Time a worker spends on one request: {{200 ms}}
    Requests finished each second: {{40}}
  decoys:
  - 100 ms
  - '20'
  - '5'
  replies:
  - piece: 100 ms
    note: A second worker does not help with your request. It takes another one.
  - piece: '20'
    note: This is what the first 4 workers did.
  - piece: '5'
    note: This is what one worker does in a second.
  reference_answer: 'Each request still needs 200 ms. Twice the workers finish twice as many in a second: 8 / 0.2
    = 40.'
  difficulty: 3
- key: latency-and-throughput-transfer-1
  concept: latency-and-throughput
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: A courier drives a disk that holds 9 TB of video to another city. The drive takes 5 hours. Counted over
    those 5 hours, what throughput is that in MB per second? 1 TB is 1,000,000 MB.
  answer: 500
  tolerance: 0
  unit: MB per second
  reference_answer: 9,000,000 MB / 18,000 s = 500 MB per second. The throughput is high, although the first byte
    takes 5 hours.
  difficulty: 3
- key: availability-arithmetic-distinguish-1
  concept: availability-arithmetic
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: blanks
  prompt: Two pumps each work 80% of the time and fail independently. Setup A needs both pumps. Setup B needs only
    one of them.
  text: |-
    A works {{64%}} of the time
    B works {{96%}} of the time
  decoys:
  - 80%
  - 60%
  - 4%
  replies:
  - piece: 80%
    note: Two pumps do not behave like one. Needing both is worse, and needing one is better.
  - piece: 60%
    note: This adds the two downtimes. They overlap some of the time, so multiply the parts.
  - piece: 4%
    note: This is the time in which both are down, not the time in which B works.
  reference_answer: 'A: 0.8 x 0.8 = 0.64. B: 1 - 0.2 x 0.2 = 0.96.'
  difficulty: 3
- key: availability-arithmetic-transfer-1
  concept: availability-arithmetic
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: A home has a fibre line (up 99% of the time) and a mobile link (up 95%). Either line is enough. Both go
    through one router (up 99%). All fail independently. How available is the internet, in percent, to two decimal
    places?
  answer: 98.95
  tolerance: 0.006
  unit: '%'
  reference_answer: 'The two lines are both down 1% x 5% = 0.05% of the time, so one of them works 99.95%. The router
    is in series: 0.9995 x 0.99 = 0.989505.'
  difficulty: 3
---

## A boat and a ferry {#latency-and-throughput}
<!-- locator: Idea 1 -->
<!-- concept: latency-and-throughput -->
<!-- level: beginner -->

A small boat crosses the river in 10 minutes. It carries 4 people. The big ferry needs 30 minutes, and carries 300.

You are alone and in a hurry. Take the boat.

Now 600 people want to cross. With the boat, that is 150 trips. The ferry needs two.

Which one is faster? It depends on what you count. The boat is faster for *one person*. The ferry moves *more people in an hour*.

Computers have both speeds too. Before you improve one of them, say which one you mean.

<!-- level: intermediate -->

**Latency** is the time that one request takes. **Throughput** is how many requests are finished per second.

Latencies measured on cloud machines in late 2026, rounded:

- memory, random read: 150 ns
- network, same zone: 250 µs
- hard disk, random read: 25 ms
- network, across the Atlantic: 100 ms

```python
zone, atlantic = 250, 100_000  # in µs
print(atlantic // zone)  # 400
```

One trip across the ocean costs as much time as 400 trips next door. So cut long trips first.

- Slow for a single user: a **performance** problem.
- Fast for one, slow for 10,000: a **scalability** problem.

A system scales well if twice the machines do nearly twice the work.

<!-- level: advanced -->

The two can pull apart. If you collect 100 writes and save them together, throughput rises, but the first write waits for the other 99.

Scaling has a ceiling when some work must go through one place. If 5% of a job cannot be shared out, no number of machines makes it more than 20 times faster. This is **Amdahl's law**.

Read such lists with care. In ours, memory is an average, while the disk and network times are 99th percentiles, so a usual trip is quicker.

Many older lists, the one in the primer too, go back to about 2012 or earlier. They give 1 ms for reading 1 MB from an SSD in order. At 5 GB per second, which local SSDs reached in 2026, it takes 0.2 ms. Distance has not changed. Light in glass fibre covers about 200,000 km per second, so London to New York and back, 11,000 km, takes at least 55 ms. No new hardware will fix that, but a copy near the user will.


## Counting the nines {#availability-arithmetic}
<!-- locator: Idea 2 -->
<!-- concept: availability-arithmetic -->
<!-- level: beginner -->

An old string of lights has 20 bulbs in one row. If one bulb fails, all go dark. The more bulbs, the more often you sit in the dark.

Now think of two torches in your bag. If one fails, you use the other. You are in the dark only if *both* fail.

Systems are built from both kinds. Some parts are in a row, and all of them are needed. Others stand side by side, and one is enough.

With two short sums, you can tell how often the whole thing will be down.

<!-- level: intermediate -->

**Availability** is the share of time in which a service works.

- 99% ("two nines"): down 3.65 days a year
- 99.9%: 8.76 hours
- 99.99%: 53 minutes

**In series**, each part is needed, so multiply. **In parallel**, one part is enough, so multiply the *failures*.

```python
a = 0.999
print(round(a * a, 6))  # 0.998001
print(round(1 - (1 - a) ** 2, 6))  # 0.999999
print(round(a ** 10, 3))  # 0.99
```

Two parts in series fall to 99.8%. Two in parallel rise to 99.9999%. Ten in series are down to 99%, although each has three nines.

Find the parts that every request needs. Remove each from the path, or add a second one.

<!-- level: advanced -->

The sum for parallel parts assumes that they fail **independently**. They rarely do. The same bad release, expired certificate or power cut hits both. Treat 99.9999% as an upper limit that you will not reach.

Something must also choose between the copies, and that part is in series. Two servers with 99% each give 99.99%, but behind a load balancer with 99.95% the whole has 99.94%.

There is another way to look at it. If a service fails once in 1,000 hours and takes one hour to repair, it is up for about 99.9% of the time. Repairing twice as quickly helps as much as failing half as often, and is often easier.

A yearly figure hides *when* the time was lost. An hour at three in the morning and an hour in the busiest sale count the same.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Performance vs scalability, latency vs throughput](https://github.com/donnemartin/system-design-primer#performance-vs-scalability) and [Availability in numbers](https://github.com/donnemartin/system-design-primer#availability-in-numbers), in The System Design Primer by Donne Martin (CC BY 4.0), adapted.
- [Napkin Math](https://github.com/sirupsen/napkin-math), the source of the 2026 latency numbers.
