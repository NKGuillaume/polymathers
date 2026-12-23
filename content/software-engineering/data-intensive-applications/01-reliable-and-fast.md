---
slug: reliable-and-fast
title: What "works well" means
objectives:
- Tell a fault from a failure
- Read response time percentiles
concepts:
- reliability
- tail-latency
exercises:
- key: reliability-recall-1
  concept: reliability
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What is the difference between a fault and a failure?
  options:
  - text: A fault hits one part, a failure stops the service
    correct: true
  - text: A fault is caused by people, a failure by machines
    note: Both words apply whatever the cause is.
  - text: They are two words for the same thing
    note: 'Keeping them apart is the point: faults need not become failures.'
  reference_answer: Fault tolerance means that parts may break while the service goes on.
  difficulty: 1
- key: reliability-recall-2
  concept: reliability
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What is a single point of failure?
  options:
  - text: A part whose fault stops the whole system
    correct: true
  - text: A fault that happens only once
    note: It is about position in the system, not how often it happens.
  - text: The first part to break in an outage
    note: That part may well have had a spare.
  reference_answer: Find these parts and give them a backup.
  difficulty: 1
- key: reliability-apply-1
  concept: reliability
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: You run five identical servers. Which fault can still take down all of them at once?
  options:
  - text: A bug in the software they all run
    correct: true
  - text: A disk that dies in one server
    note: The other four carry on.
  - text: A power supply that burns out in one server
    note: That is an independent hardware fault.
  reference_answer: Identical copies share the same bug. Spares help against independent faults only.
  difficulty: 2
- key: tail-latency-recall-1
  concept: tail-latency
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does "p95 = 200 ms" mean?
  options:
  - text: 95% of requests took at most 200 ms
    correct: true
  - text: The average of the slowest 5% is 200 ms
    note: It is a boundary, not an average.
  - text: 95 requests took exactly 200 ms
    note: It is a share of the requests, not a number of them.
  reference_answer: Only about 1 request in 20 was slower.
  difficulty: 1
- key: tail-latency-recall-2
  concept: tail-latency
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Why is an average response time misleading?
  options:
  - text: A few very slow requests can distort it
    correct: true
  - text: It cannot be worked out for large systems
    note: It is easy to work out. It just says little.
  - text: It always comes out lower than the median
    note: With a slow tail it is usually higher.
  reference_answer: Percentiles say how many users had which experience.
  difficulty: 1
- key: tail-latency-apply-1
  concept: tail-latency
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A page makes 50 backend calls at once and needs all the answers. Each call is slow 1% of the time. About
    how often is the page slow?
  options:
  - text: About 40% of the time
    correct: true
  - text: About 1% of the time
    note: That is for one call. The page waits for the slowest of 50.
  - text: Exactly 50% of the time
    note: The chances do not simply add up, because calls can be slow together.
  reference_answer: 1 - 0.99⁵⁰ is about 0.39.
  difficulty: 2
- key: tail-latency-connect-1
  concept: tail-latency
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: One of three replicas is overloaded and answers slowly, but does not crash. How would this show up first?
  options:
  - text: The p99 rises while the median stays the same
    correct: true
  - text: All percentiles rise by the same amount
    note: Two thirds of the requests still go to healthy replicas.
  - text: Nothing shows, since no replica has failed
    note: Slow answers reach real users, and the tail shows them.
  reference_answer: A fault need not be a crash. A slow part appears in the tail long before it appears in the average.
  difficulty: 3
- key: reliability-do-1
  concept: reliability
  kind: check
  dimension: application
  format: sort
  prompt: Fault or failure?
  groups:
    Fault:
    - One of three servers crashes
    - A disk in a mirrored pair dies
    Failure:
    - Nobody can log in
    - The shop shows an error to every customer
  reference_answer: A fault hits one part. A failure is what users notice.
  difficulty: 2
- key: reliability-do-2
  concept: reliability
  kind: check
  dimension: application
  format: blanks
  prompt: Complete the idea.
  text: You cannot prevent every {{fault}}. A fault-tolerant system keeps it from becoming a {{failure}}. One way
    is to have a {{spare}} for each part that matters.
  decoys:
  - success
  - password
  reference_answer: Spares help as long as they do not fail for the same reason.
  difficulty: 2
- key: reliability-solve-3
  concept: reliability
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: A team lists its safety measures. Find the one that does not protect them, and fix it.
  lines:
  - Two web servers, so that one may crash
  - Backups every night, tested every month
  - Both servers use the same power socket
  - New versions go to 5% of users first
  wrong: 2
  fix: The servers have separate power supplies
  decoys:
  - Both servers have the same name
  - Both servers are restarted at the same time
  reference_answer: One tripped fuse would take out both. A spare must not share its weak point.
  difficulty: 2
- key: tail-latency-do-1
  concept: tail-latency
  kind: check
  dimension: application
  format: order
  prompt: Ten requests, sorted by time. Put these numbers in order, from the smallest to the largest.
  items:
  - The median, p50
  - The p90
  - The slowest request
  reference_answer: Percentiles are places in the sorted list. The higher the percentile, the slower the request.
  difficulty: 2
- key: tail-latency-do-2
  concept: tail-latency
  kind: check
  dimension: application
  format: blanks
  prompt: Five requests took 10, 10, 10, 10 and 460 ms.
  text: The median is {{10 ms}}. The average is {{100 ms}}. The average describes {{none}} of the requests.
  decoys:
  - 460 ms
  - all
  - 50 ms
  reference_answer: 500 ÷ 5 = 100. One slow request moved the average far away from every real one.
  difficulty: 2
- key: tail-latency-solve-3
  concept: tail-latency
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: A report on response times has one bad line. Find it and fix it.
  lines:
  - p50 is 40 ms on both servers.
  - p99 is 300 ms on server A and 900 ms on server B.
  - So the p99 of the whole service is 600 ms.
  - We will look at server B first.
  wrong: 2
  fix: So the p99 of the whole must be worked out from all requests together.
  decoys:
  - So the p99 of the whole service is 1200 ms.
  - So the p99 of the whole service is 300 ms.
  reference_answer: Percentiles cannot be averaged or added. Combine the measurements, then take the percentile.
  difficulty: 2
---

## Things break. Plan for it. {#reliability}
<!-- locator: Idea 1 -->
<!-- concept: reliability -->
<!-- level: beginner -->

A restaurant's oven breaks on a Friday night. In one restaurant the evening is over. In another, the cook switches to the second oven, and no guest notices.

Both had a **fault**: a part broke. Only the first had a **failure**: the guests got no dinner.

You cannot stop every fault. Disks die, cables are cut, people type the wrong command. You can build so that a fault does not become a failure.

<!-- level: intermediate -->

Common kinds of fault:

- **Hardware**: disks, memory, power. Often independent of each other, so a spare helps.
- **Software**: a bug that hits every machine at the same moment. Spares do not help.
- **Human error**: wrong settings are a leading cause of outages.

Ways to tolerate them include redundancy, automatic restarts, gradual rollouts, quick rollback, and good monitoring. A **single point of failure** is a part whose fault brings down everything.

<!-- level: advanced -->

Fault tolerance is always relative to a list of faults. No design survives everything, so state which faults you tolerate and how many at once.

Correlated faults are the ones that hurt. Three copies on three machines in one rack share a switch and a power supply. Multiplying the failure rates of parts assumes that they are independent, and gives figures that are far too hopeful. Some teams cause faults on purpose, as with chaos engineering, because recovery code that is never run tends not to work.


## The average hides the pain {#tail-latency}
<!-- locator: Idea 2 -->
<!-- concept: tail-latency -->
<!-- level: beginner -->

Ten people wait at a counter. Nine wait 1 minute. One waits 41 minutes. The average is 5 minutes, and *nobody* waited 5 minutes.

So instead of the average, line everybody up from the quickest to the slowest.

- The person in the middle is the **median**, or p50. Half were quicker.
- The person 95% of the way along is the **p95**. Only 1 in 20 waited longer.

The slow ones matter. They are real people, and often your best customers, since they have the most data.

<!-- level: intermediate -->

**Response time** is what the client sees: work, queues and network together. Report percentiles: p50 for the usual experience, p95, p99 or p99.9 for the **tail**.

One page often needs many backend calls, and has to wait for the slowest. If 1% of calls are slow and a page makes 100 calls, then about $1 - 0.99^{100} \approx 63\%$ of pages are slow. This is **tail latency amplification**.

A service level objective uses such numbers, for example "p99 under 300 ms".

<!-- level: advanced -->

Percentiles cannot be averaged. The mean of ten servers' p99 values is not the p99 of the whole. Combine the histograms instead.

Queueing explains why the tail grows so fast near full load: one slow request holds up those behind it, which is known as head-of-line blocking. Load tests must therefore send requests on schedule and not wait for each reply. A client that waits stops sending just when the system is slow, and hides the problem. Pushing p99.9 lower costs more and more, because random events outside your control start to dominate.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- Designing Data-Intensive Applications: the opening chapters on reliability, scalability and maintainability.
- [The Tail at Scale](https://research.google/pubs/the-tail-at-scale/) by Dean and Barroso: why slow requests matter in large systems.
