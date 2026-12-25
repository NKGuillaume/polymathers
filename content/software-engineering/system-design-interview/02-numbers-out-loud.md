---
slug: numbers-out-loud
title: Numbers out loud
objectives:
- Turn a monthly total into requests per second in your head
- Compare two designs by adding up their latencies
concepts:
- monthly-to-per-second
- latency-sums
exercises:
- key: monthly-to-per-second-recall-1
  concept: monthly-to-per-second
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: About how many requests per second are 1 billion requests a month?
  options:
  - text: '400'
    correct: true
  - text: '40'
    note: That is about 100 million a month.
  - text: 4,000
    note: That is about 10 billion a month.
  reference_answer: A billion divided by 2.5 million is 400.
  difficulty: 1
- key: monthly-to-per-second-recall-2
  concept: monthly-to-per-second
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: About how large is $2^{30}$?
  options:
  - text: A billion
    correct: true
  - text: A million
    note: That is about $2^{20}$.
  - text: A trillion
    note: That is about $2^{40}$.
  reference_answer: Each step of 10 in the exponent is about a factor of 1,000.
  difficulty: 1
- key: monthly-to-per-second-apply-1
  concept: monthly-to-per-second
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A service takes 300 million uploads a month. Use 2.5 million seconds for a month. How many uploads per
    second is that on average?
  answer: 120
  tolerance: 0
  unit: per second
  reference_answer: 300 divided by 2.5 is 120. With the exact 2,592,000 seconds it is about 116.
  difficulty: 2
- key: latency-sums-recall-1
  concept: latency-sums
  kind: end_check
  stage: recall
  dimension: recall
  format: numeric
  prompt: A request needs three steps of 2 ms, 5 ms and 20 ms, one after another. How long does it take?
  answer: 27
  tolerance: 0
  unit: ms
  reference_answer: Steps in a row add up.
  difficulty: 1
- key: latency-sums-recall-2
  concept: latency-sums
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Which of these takes the longest?
  options:
  - text: A round trip between two continents
    correct: true
  - text: Reading 1 MB from an SSD in the server
    note: That is about 1 ms or less.
  - text: A round trip inside the data centre
    note: That is about 0.5 ms.
  reference_answer: About 150 ms, because of the distance. A faster computer does not change that.
  difficulty: 1
- key: latency-sums-apply-1
  concept: latency-sums
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A page makes 60 database calls in a row. Each takes 0.5 ms for the round trip and 1.5 ms in the database.
    How many milliseconds is that in total?
  answer: 120
  tolerance: 0
  unit: ms
  reference_answer: 60 × 2 ms = 120 ms. One call that fetches all 60 items at once would save most of it.
  difficulty: 2
- key: latency-sums-connect-1
  concept: latency-sums
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: 'A service gets 1 billion requests a month, and each makes 10 database calls in a row. The interviewer
    asks: "Traffic grows tenfold. How many database calls per second is that?" Use 400 per second for a billion
    a month.'
  options:
  - text: 40,000 calls per second
    correct: true
  - text: 4,000 calls per second
    note: 'That is the load of today: 400 requests with 10 calls each.'
  - text: 400,000 calls per second
    note: This multiplies by ten once too often.
  reference_answer: 400 × 10 = 4,000 requests per second, and each makes 10 calls. Joining the 10 calls into one
    would bring it back to 4,000.
  difficulty: 3
- key: monthly-to-per-second-do-1
  concept: monthly-to-per-second
  kind: check
  dimension: application
  format: blanks
  prompt: Turn 750 million requests a month into a rate. Fill the gaps so that the program prints 300.
  code: true
  text: |-
    per_month = 750_000_000
    seconds = {{2_500_000}}
    print(per_month {{//}} seconds)
  decoys:
  - '86_400'
  - '*'
  - '3_600'
  reference_answer: 750 divided by 2.5 is 300. A day has 86,400 seconds, and a month about 2.5 million.
  difficulty: 2
- key: monthly-to-per-second-do-2
  concept: monthly-to-per-second
  kind: check
  dimension: application
  format: sort
  prompt: A month has about 2.5 million seconds. Sort these monthly totals by their average rate.
  groups:
    About 4 per second:
    - 10 million writes
    About 40 per second:
    - 100 million reads
    About 400 per second:
    - 1 billion views
  reference_answer: Ten times the total is ten times the rate.
  difficulty: 2
- key: monthly-to-per-second-solve-3
  concept: monthly-to-per-second
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: A table gets 1 billion new rows a month. When does an unsigned 32-bit id run out? Find the wrong line
    and fix it.
  lines:
  - $2^{32} = 2^2 \times 2^{30}$
  - $2^{30}$ is about 1 billion
  - So there are about 32 billion ids
  - Divide by 1 billion rows a month
  wrong: 2
  fix: So there are about 4 billion ids
  decoys:
  - So there are about 60 billion ids
  - So there are about 2 billion ids
  reference_answer: $2^2 = 4$. The ids run out in the fifth month, so use 64 bits.
  difficulty: 3
- key: latency-sums-do-1
  concept: latency-sums
  kind: check
  dimension: application
  format: order
  prompt: Order these from the quickest to the slowest.
  items:
  - Read 1 MB from memory
  - Read 1 MB from an SSD
  - Seek on a spinning disk
  - Send a message to another continent and back
  reference_answer: About 0.25 ms, 1 ms, 10 ms and 150 ms.
  difficulty: 2
- key: latency-sums-do-2
  concept: latency-sums
  kind: check
  dimension: application
  format: blanks
  prompt: A page needs three calls of 10 ms, 25 ms and 40 ms.
  text: One after another they take {{75}} ms. All at once they take {{40}} ms, so {{35}} ms are saved.
  decoys:
  - '25'
  - '10'
  - '115'
  reference_answer: In a row the times add up. In parallel only the slowest counts.
  difficulty: 2
- key: latency-sums-solve-3
  concept: latency-sums
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: A page needs 200 items. Each call takes a round trip of 0.5 ms. Find the line that costs the most time,
    and fix it.
  code: true
  lines:
  - 'ids = list_of_ids(page)   # 200 ids'
  - items = [fetch(i) for i in ids]
  - show(items)
  wrong: 1
  fix: items = fetch_many(ids)
  decoys:
  - items = [fetch(i) for i in sorted(ids)]
  - items = [fetch_many([i]) for i in ids]
  reference_answer: 200 round trips take 100 ms, and one takes 0.5 ms. The other two options still make one call
    for each id.
  difficulty: 2
- key: monthly-to-per-second-distinguish-1
  concept: monthly-to-per-second
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: blanks
  prompt: A service gets 500 million requests a month. Its busiest hour is 3 times the average. Use 2.5 million seconds
    for a month.
  text: |-
    Average: {{200}} requests a second
    Peak: {{600}} requests a second
  decoys:
  - '67'
  - 5,787
  - '500'
  replies:
  - piece: '67'
    note: This divides the average by 3. A peak lies above the average.
  - piece: 5,787
    note: This divides the monthly total by the seconds of one day.
  - piece: '500'
    note: This divides by 1 million seconds. A month has about 2.5 million.
  reference_answer: 500 divided by 2.5 is 200 on average. The peak is 3 times that. Servers are chosen for the peak.
  difficulty: 3
- key: monthly-to-per-second-transfer-1
  concept: monthly-to-per-second
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: A toll bridge records 8 cars a second on average, day and night. Each record takes 100 bytes. About how
    many GB is that in a month? Use 2.5 million seconds, and 1 GB is a billion bytes.
  answer: 2
  tolerance: 0
  unit: GB
  reference_answer: 8 x 2.5 million = 20 million records a month. At 100 bytes each, that is 2 billion bytes.
  difficulty: 3
- key: latency-sums-distinguish-1
  concept: latency-sums
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: blanks
  prompt: A page calls A (30 ms) and B (50 ms). Then it calls C (20 ms), which needs both answers.
  text: |-
    A and B at once, then C: {{70}} ms
    A, B and C in a row: {{100}} ms
  decoys:
  - '50'
  - '80'
  - '20'
  replies:
  - piece: '50'
    note: This is only the wait for A and B. C still has to run.
  - piece: '80'
    note: This is A and B in a row, without C.
  - piece: '20'
    note: This is C alone. It cannot start before A and B have answered.
  reference_answer: 'A and B run at once, so only the slower counts: 50 + 20 = 70. In a row, all three add up to 100.'
  difficulty: 3
- key: latency-sums-transfer-1
  concept: latency-sums
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: order
  prompt: 'A meal delivery goes through four steps in a row: order check 2 min, cooking 25 min, packing 3 min, driving
    12 min. You may halve one step. Order them from the most time saved to the least.'
  items:
  - Halve the cooking
  - Halve the driving
  - Halve the packing
  - Halve the order check
  replies:
  - piece: Halve the driving
    before: Halve the cooking
    note: Half of 12 is 6 minutes, and half of 25 is 12.5.
  - piece: Halve the packing
    before: Halve the driving
    note: Half of 3 is 1.5 minutes, and half of 12 is 6.
  - piece: Halve the order check
    before: Halve the packing
    note: Half of 2 is 1 minute, and half of 3 is 1.5.
  reference_answer: Halving saves 12.5, 6, 1.5 and 1 minutes. Work on the largest part first.
  difficulty: 3
---

## Two and a half million seconds {#monthly-to-per-second}
<!-- locator: Idea 1 -->
<!-- concept: monthly-to-per-second -->
<!-- level: beginner -->

A shop sells 60 loaves in an hour. That is 1 each minute. The new number tells you something: one baker is enough.

Big systems give you numbers for a month. "A billion requests a month!" It sounds enormous. But a month has about two and a half million *seconds*. So it is about 400 requests in one second.

Learn this one number, and you can turn any monthly total into a rate. Speak while you do it. If you slip, the other person can help you.

<!-- level: intermediate -->

30 days have 2,592,000 seconds. Round to **2.5 million**. Then:

- 1 per second is about 2.5 million a month
- 40 per second is about 100 million a month
- 400 per second is about 1 billion a month (exactly 386)

Example: 5 billion records a month are 5 × 400 = 2,000 per second. At 50 bytes each they need 5 billion × 50 = 250 GB a month.

Powers of two give sizes: $2^{10}$ is about a thousand, $2^{20}$ a million, $2^{30}$ a billion. So a 32-bit id has $2^{32} = 4 \times 2^{30}$ values, about 4.3 billion. At a billion new rows a month, it runs out in the fifth month.

<!-- level: advanced -->

Rounding 2.592 to 2.5 makes each rate about 4% too high, which is harmless here. An average is not a peak, so multiply by an assumed factor, such as 3, before you choose the number of servers.

Keep the units in every step: "bytes per record, times records per month, gives bytes per month". Most slips are a factor of a thousand, and the units show them. $2^{10}$ is 1,024, so the gap between powers of two and powers of ten grows: 2.4% at a thousand, 7.4% at a billion. That is also why a disk sold as 1 TB may be shown as 0.91 "TB" by a program that counts in powers of two.


## Where the time goes {#latency-sums}
<!-- locator: Idea 2 -->
<!-- concept: latency-sums -->
<!-- level: beginner -->

You make dinner. Chopping takes 5 minutes, boiling 10, and baking 30. One after another, that is 45 minutes. If the pot boils while the oven is on, you save 10.

To make dinner faster, look at the oven first. Chopping twice as fast saves hardly 3 minutes.

A request is the same. It visits several places, and each one takes time. Add them up, find the largest, and start there. Things that can happen at the same time do not add up. Only the slowest one counts.

<!-- level: intermediate -->

Rough times for one step:

- read 1 MB from memory: 0.25 ms
- a round trip inside one data centre: 0.5 ms
- read 1 MB from an SSD: 1 ms
- a seek on a spinning disk: 10 ms
- a round trip between continents: 150 ms

**In a row, add.** A page makes 40 lookups, each one a round trip of 0.5 ms: 20 ms. **In parallel, take the slowest.** All 40 at once: about 0.5 ms. **In one batch**: also about 0.5 ms.

If each lookup crossed an ocean, 40 in a row would take 6 seconds. So keep the parts that talk to each other often close together.

<!-- level: advanced -->

The list is more than ten years old, and parts of it have aged. Current SSDs read several GB per second, so 1 MB takes well under 1 ms, and networks in data centres are often faster too. A round trip between continents has hardly changed, since signals in glass fibre travel at about two thirds of the speed of light. Use the list for the order of magnitude: memory, then data centre, then ocean.

Parallel calls have a cost as well. The slowest of 40 is slower than a typical one, and 40 calls at once load the other side. A single batch call avoids both, if the other side offers it.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Back-of-the-envelope calculations](https://github.com/donnemartin/system-design-primer#back-of-the-envelope-calculations) and the appendix, in The System Design Primer, adapted and recalculated.
- [Latency numbers every programmer should know](https://gist.github.com/jboner/2841832), a widely copied list with its sources.
