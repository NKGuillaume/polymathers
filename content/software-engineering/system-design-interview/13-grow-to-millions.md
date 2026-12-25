---
slug: grow-to-millions
title: Grow to millions of users
objectives:
- Choose the next step of growth from a measurement
- Work out how many servers are needed, with one zone down
concepts:
- scaling-stages
- autoscaling-headroom
exercises:
- key: scaling-stages-recall-1
  concept: scaling-stages
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What tells you which part to add next?
  options:
  - text: A measurement of what is running out
    correct: true
  - text: A drawing of how a large company does it
    note: Their bottleneck is probably not yours.
  - text: A fixed list that every system goes through
    note: The order differs, depending on what the system does.
  reference_answer: Measure, repair the one place that is full, and measure again.
  difficulty: 1
- key: scaling-stages-recall-2
  concept: scaling-stages
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: The disk of a single server is full of uploaded images. The processor is hardly used. What is the next
    step?
  options:
  - text: Move the images to an object store
    correct: true
  - text: Put a load balancer in front of the server
    note: That helps if the processor is the limit. Here it is not.
  - text: Split the database into several parts
    note: Images fill the disk, not rows. Splitting would be hard and would not help.
  reference_answer: The step has to fit the resource that is running out.
  difficulty: 1
- key: scaling-stages-apply-1
  concept: scaling-stages
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A system gets 40,000 reads per second. A cache answers 95% of them. How many reads per second reach the
    database?
  answer: 2000
  tolerance: 0
  unit: per second
  reference_answer: 'The missing 5%: 40,000 × 0.05 = 2,000.'
  difficulty: 2
- key: autoscaling-headroom-recall-1
  concept: autoscaling-headroom
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Why is some spare capacity needed, even with autoscaling?
  options:
  - text: A new server takes minutes to start
    correct: true
  - text: A new server is slower than an old one
    note: Once it is running, it does the same work.
  - text: A new server cannot use the same database
    note: It can, if the web servers keep no state of their own.
  reference_answer: During these minutes, the servers that are already running carry the growth.
  difficulty: 1
- key: autoscaling-headroom-recall-2
  concept: autoscaling-headroom
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Which part can autoscaling add and remove most easily?
  options:
  - text: Web servers that keep no state
    correct: true
  - text: The leader of the database
    note: There is one leader, and it holds the data. It cannot simply be doubled.
  - text: A follower of a large database
    note: It must copy all of the data before it is of use.
  reference_answer: Any of them can serve any request, so they can come and go.
  difficulty: 1
- key: autoscaling-headroom-apply-1
  concept: autoscaling-headroom
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: The peak needs 12 servers. They stand in 4 zones, and the peak must be served even if one zone fails.
    How many servers do you need in total, with the same number in each zone?
  answer: 16
  tolerance: 0
  unit: servers
  reference_answer: Three zones must hold 12, so 4 in each. Four zones × 4 = 16.
  difficulty: 2
- key: scaling-stages-connect-1
  concept: scaling-stages
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: '40 web servers run at 50%, behind them one database at 80% with a hit rate of 95% in the cache. Autoscaling
    is switched on for the web servers. The interviewer asks: "Traffic doubles. What fails first?"'
  options:
  - text: The database, at 160% of its limit
    correct: true
  - text: The web servers, as they would be at 100%
    note: Autoscaling adds more of them within minutes. They keep no state.
  - text: The cache, because its hit rate falls to half
    note: Twice the traffic does not lower the share of hits.
  reference_answer: 2 × 80% = 160%. More web servers only pass on more load. Raise the hit rate, add followers for
    reads, or find out which queries cost the most.
  difficulty: 3
- key: scaling-stages-do-1
  concept: scaling-stages
  kind: check
  dimension: application
  format: order
  prompt: 'A photo site grows. These are the measurements, one after another. Put the steps in the order in which
    they are needed: first the disk is full of photos, then the web server is at its limit, then reads fill the
    database, and at last writes fill it.'
  items:
  - Move the photos to an object store
  - Several web servers behind a load balancer
  - A cache in front of the database
  - Split the database
  reference_answer: Each step answers one measurement. The step that is hardest to undo comes last.
  difficulty: 2
- key: scaling-stages-do-2
  concept: scaling-stages
  kind: check
  dimension: application
  format: blanks
  prompt: 60,000 reads per second arrive. The cache answers 90%. One follower can serve 2,000 reads per second.
  text: '{{6,000}} reads per second reach the database, so {{3}} followers are needed. At 95% hits, only {{3,000}}
    would be left.'
  decoys:
  - 54,000
  - '27'
  - '600'
  reference_answer: 10% of 60,000 is 6,000. Going from 90% to 95% halves the rest.
  difficulty: 2
- key: scaling-stages-solve-3
  concept: scaling-stages
  kind: end_check
  stage: apply
  dimension: application
  format: sort
  prompt: What does each measurement ask for?
  groups:
    More web servers:
    - The processors of the web servers run at 95%, and the database is at 20%
    A cache or followers:
    - The database spends 90% of its time on repeated reads
    A queue with workers:
    - Uploads are slow, as each one waits until a video is converted
  reference_answer: Look at the resource that is full, not at the part that is easiest to add.
  difficulty: 2
- key: autoscaling-headroom-do-1
  concept: autoscaling-headroom
  kind: check
  dimension: application
  format: blanks
  prompt: The peak is 12,000 requests per second, and one server handles 400. There are 4 zones, and one may fail.
  text: At the peak {{30}} servers are needed. The three zones that are left must hold them, so each zone gets {{10}}.
    In total you run {{40}}.
  decoys:
  - '48'
  - '8'
  - '12'
  reference_answer: 12,000 / 400 = 30. 30 / 3 = 10 per zone, and 4 × 10 = 40.
  difficulty: 2
- key: autoscaling-headroom-do-2
  concept: autoscaling-headroom
  kind: check
  dimension: application
  format: blanks
  prompt: A new server takes 5 minutes to start, and traffic grows by 200 requests per second each minute. One server
    handles 300. Fill the gaps so that the program prints 4, the number of spare servers.
  code: true
  text: |-
    import math
    growth = 200
    minutes = 5
    per_server = 300
    print(math.{{ceil}}(growth {{*}} {{minutes}} / per_server))
  decoys:
  - floor
  - +
  - growth
  reference_answer: 200 × 5 = 1,000 more requests per second. 1,000 / 300 = 3.33, and a third of a server does not
    exist, so 4.
  difficulty: 2
- key: autoscaling-headroom-solve-3
  concept: autoscaling-headroom
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: Rules for autoscaling a web shop. Find the dangerous line, and fix it.
  lines:
  - Add servers when the average load is above 60%.
  - Remove servers slowly, one at a time.
  - Set no maximum, so that it can always grow.
  - Keep all sessions outside the web servers.
  wrong: 2
  fix: Set a maximum, and warn a person when it is reached.
  decoys:
  - Set no maximum, but check the bill once a year.
  - Set the maximum to one server.
  reference_answer: A bug or an attack looks like growth too. Without a limit, you pay for it.
  difficulty: 2
- key: scaling-stages-distinguish-1
  concept: scaling-stages
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Does each measurement call for relieving reads, or for splitting the data?
  groups:
    Cache or followers:
    - The same 50 pages make most of the load
    - 100 reads per write fill the database
    - Nightly reports slow down the live reads
    Split the data:
    - Writes exceed what the largest machine does
    - The data outgrows the largest disk you can get
  replies:
  - piece: The same 50 pages make most of the load
    note: Repeated reads are what a cache is for.
  - piece: 100 reads per write fill the database
    note: The load is reads, which copies can serve.
  - piece: Nightly reports slow down the live reads
    note: Reports can read from a follower.
  - piece: Writes exceed what the largest machine does
    note: Every follower must apply all writes, so followers do not help.
  - piece: The data outgrows the largest disk you can get
    note: Each follower holds all of the data too.
  reference_answer: A cache and followers take reads off the database. They do not reduce writes or the size of the
    data.
  difficulty: 3
- key: scaling-stages-transfer-1
  concept: scaling-stages
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: fix
  prompt: A café wants shorter waits. Find the step that does not follow from the measurement, and fix it.
  lines:
  - 'Measured: orders wait for the one coffee machine.'
  - 'Also measured: the till is mostly idle.'
  - 'Step: hire a second person for the till.'
  - Then measure the waits again.
  wrong: 2
  fix: 'Step: buy a second coffee machine.'
  decoys:
  - 'Step: hire two more cooks.'
  - 'Step: open a second café.'
  replies:
  - piece: 'Step: hire two more cooks.'
    note: Nothing shows that orders wait for the cooks.
  - piece: 'Step: open a second café.'
    note: This is far larger than the one full part calls for.
  reference_answer: Repair the place that is full, which is the coffee machine, then measure again.
  difficulty: 3
- key: autoscaling-headroom-distinguish-1
  concept: autoscaling-headroom
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: blanks
  prompt: One server handles 250 requests a second, and the peak is 3,000. Servers stand in 3 zones. A new server
    takes 3 minutes to start, and traffic can grow by 200 requests a second each minute.
  text: |-
    Spares for a lost zone: {{6}}
    Spares to cover the start-up time: {{3}}
  decoys:
  - '2'
  - '18'
  - '4'
  replies:
  - piece: '2'
    note: 600 / 250 is 2.4, and 2 servers carry only 500.
  - piece: '18'
    note: This is the total with a zone to spare, not the number of extra servers.
  - piece: '4'
    note: This is the share of one zone when all three work.
  reference_answer: For a lost zone, 2 zones must hold 12, so 6 each and 18 in all. For the start-up time, 600 more
    requests a second need 3 servers.
  difficulty: 3
- key: autoscaling-headroom-transfer-1
  concept: autoscaling-headroom
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: Extra cashiers take 15 minutes to arrive. With each minute that passes, 1 more shopper a minute can be arriving.
    One cashier serves 2 shoppers a minute. How many spare cashiers cover the wait?
  answer: 8
  tolerance: 0
  unit: cashiers
  reference_answer: After 15 minutes, 15 more shoppers arrive each minute. 15 / 2 = 7.5, so 8 cashiers.
  difficulty: 3
---

## One step at a time {#scaling-stages}
<!-- locator: Idea 1 -->
<!-- concept: scaling-stages -->
<!-- level: beginner -->

A family opens a snack bar. At first one person cooks, serves and takes the money. It works.

Then there is a queue. Where exactly? At the till? Then they hire somebody for the till. A month later the grill is too small. So they buy a second one.

They do not begin with ten grills. And they do not guess. They look where people are *waiting*.

A system grows in the same way: measure, find the one place that is full, repair that, and measure again.

<!-- level: intermediate -->

**The question:** take a system from one user to 10 million, with 1 billion writes and 100 billion reads a month. That is about 400 writes and 40,000 reads per second.

Each stage answers a measurement:

- **One server** for everything. Enough for a start.
- *Its disk is full of images:* move files to an object store, and the database to its own server.
- *The web server is at its limit:* several servers without state, behind a load balancer.
- *Reads fill the database:* a cache. At 95% hits, 2,000 of the 40,000 reads per second are left. Add followers for these.
- *Writes or size fill the database:* split it.

Change one thing, then measure again.

<!-- level: advanced -->

The System Design Primer warns that 400 writes per second "might be tough" for a single database. Today one well-equipped relational server usually handles thousands of small writes per second, so splitting would probably come later. Do not trust either number. Run a load test with your own queries.

The later a step stands in the list, the harder it is to undo. A split database loses easy joins and transactions across its parts, so first use up the cheaper ways: better indexes, a larger machine, old data moved to an archive. Growth is one reason to add a part. The other is failure: a second web server may be right long before the load needs it, because one machine is a single point of failure.


## More hands at noon {#autoscaling-headroom}
<!-- locator: Idea 2 -->
<!-- concept: autoscaling-headroom -->
<!-- level: beginner -->

A canteen needs 18 people at noon and 6 at night. Paying 18 all day would be a waste. So more people come for lunch and go home afterwards.

But nobody arrives in one second. If you call when the queue is already out of the door, help comes too late. So you always have a few more than you need, and you call early.

And what if a whole bus with helpers breaks down? Then the others must be enough. You have to count them *before* it happens.

<!-- level: intermediate -->

A server handles 500 requests per second. The peak is 9,000.

**At least:** 9,000 / 500 = 18 servers.

**One zone may fail:** a zone is a separate data centre. With 3 zones, the other two must carry the peak: 18 / 2 = 9 per zone, so 27 servers in all.

**Autoscaling** adds and removes servers by a rule, such as "add above 60% load". If traffic grows by 300 per second each minute and a server takes 4 minutes to start, you need 1,200 spare. 1,200 / 500 is 2.4, so keep 3 extra servers.

**The saving:** 18 servers for 8 hours and 6 for 16 hours are 240 server hours, not 432.

<!-- level: advanced -->

Autoscaling works for servers without state. A database cannot be doubled in four minutes, since a new follower must first copy the data. And if the web servers grow while the database does not, more servers only bring more load to the bottleneck.

Scale up quickly and down slowly. If both react at once, the number swings back and forth. Set a maximum as well: a bug or an attack can also look like growth, and you pay for it. Predictable peaks are better served by a timetable than by a rule that reacts. The scheme with 27 servers has a name, **static stability**: when a zone fails, nothing new has to be started for the system to survive.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Design a system that scales to millions of users on AWS](https://github.com/donnemartin/system-design-primer/blob/master/solutions/system_design/scaling_aws/README.md), in The System Design Primer, adapted without tying it to one cloud.
- [Static stability using Availability Zones](https://aws.amazon.com/builders-library/static-stability-using-availability-zones/), in the Amazon Builders' Library.
