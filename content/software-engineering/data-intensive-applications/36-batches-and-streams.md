---
slug: batches-and-streams
title: Sort first, then count
objectives:
- Explain why a batch job can be run again after a crash or a bug
- Trace rows through partitioning, shuffle and sum
- Join two data sets that are spread over many workers, and add up the result
concepts:
- batch-processing
- shuffle-and-group
- distributed-joins
exercises:
- key: batch-processing-do-1b
  concept: batch-processing
  kind: check
  dimension: comprehension
  format: choice
  prompt: A team counts the ballot papers of an election. It is finished when somebody notices that the results of
    two candidates were swapped on the result sheet. The papers are still in their boxes. What is the simplest safe
    repair?
  options:
  - text: Count the papers again and write a new sheet
    correct: true
  - text: Take the wrong votes out of the boxes and count the rest
    note: The papers are the only record of the votes. If some are removed, nobody can check anything any more.
  - text: Keep the wrong sheet and put it right at the next election
    note: The papers of the next election say nothing about the votes of this one.
  reference_answer: The papers were only read, never changed. So the count can be repeated as often as needed. A batch
    job treats its input in the same way.
  difficulty: 1
- key: batch-processing-do-2b
  concept: batch-processing
  kind: check
  dimension: application
  format: blanks
  prompt: 'A nightly job adds up the orders of the day. The input has 6 orders: 40, 25, 60, 30, 15 and 50 dollars.
    The job writes to a temporary file and gives it its final name only at the end. In the first attempt, the worker
    crashes after 3 orders.'
  text: 'When the worker crashes, its running total is {{125}}.

    The temporary file is thrown away. The input still has {{6}} orders.

    A second worker starts again with the {{first}} order.

    At the end, the report says {{220}} dollars.'
  decoys:
  - '3'
  - fourth
  - '95'
  - '345'
  replies:
  - piece: '3'
    gap: 2
    note: The first worker *read* 3 orders. What does reading do to them?
  - piece: fourth
    gap: 3
    note: The unfinished total of the first worker is gone. Its three orders would be missing.
  - piece: '95'
    gap: 4
    note: This is 30 + 15 + 50, the last three orders alone.
  - piece: '345'
    gap: 4
    note: This is 220 + 125. The 125 of the first attempt were thrown away.
  - piece: '95'
    gap: 1
    note: 'This is what was still missing after the crash: 30 + 15 + 50.'
  - piece: '220'
    gap: 1
    note: This is the total of all six orders. The worker had read only three.
  reference_answer: Nobody has to work out how far the first worker had come. The input is whole and the half-done
    output is gone, so the second attempt starts from a clean state.
  difficulty: 2
- key: batch-processing-do-3
  concept: batch-processing
  kind: check
  dimension: application
  format: sort
  prompt: A shop has three kinds of program. An online service answers one request at a time. A batch job works through
    a finished set of data. A stream processor handles events as they come in, without an end. Sort the tasks.
  groups:
    Online service:
    - Show Ben the contents of the basket
    Batch job:
    - Add up all orders of last March for the tax office
    - Build a new search index from all 2 million products
    Stream processor:
    - Warn within seconds when a card is used in two towns
  replies:
  - piece: Show Ben the contents of the basket
    note: Somebody is waiting in front of a screen for one small answer.
  - piece: Add up all orders of last March for the tax office
    note: Will any more orders be added to last March?
  - piece: Build a new search index from all 2 million products
    note: The products are all there at the start, and nobody waits in front of a screen.
  - piece: Warn within seconds when a card is used in two towns
    note: Payments never stop coming, and a warning on the next morning would be too late.
  reference_answer: 'Ask two questions. Is the input finished? Is somebody waiting? A finished input and nobody waiting:
    that is a batch job.'
  difficulty: 2
- key: batch-processing-do-4
  concept: batch-processing
  kind: check
  dimension: comprehension
  format: choice
  prompt: A nightly job goes through all orders and sends each customer an email with the total. After half of the
    customers, it crashes. The system runs the job again from the start. What happens?
  options:
  - text: Each customer gets one email, since a batch job can be repeated
    note: A job can be repeated if it only writes its own output. An email that has left cannot be thrown away.
  - text: Half of the customers get no email, since the job starts again
    note: It starts again from the *first* customer and reaches all of them this time.
  - text: Half of the customers get the email twice
    correct: true
  reference_answer: Reading input and writing a new file can be repeated without harm. A side effect in the outside
    world cannot. So let the job write a list of emails, and let a separate step send them, with one key for each
    email.
  difficulty: 3
- key: shuffle-and-group-do-1
  concept: shuffle-and-group
  kind: check
  dimension: comprehension
  format: choice
  prompt: A choir festival lasts two days. Two helpers each count the visitors of one day for every choir. On Sunday
    evening, somebody asks how many visitors the choir "North Wind" had in total. What has to happen first?
  options:
  - text: The two numbers for North Wind must come together
    correct: true
  - text: Each helper must count all choirs of the day once more
    note: The counts of each day are right. A second count gives the same two numbers.
  - text: One helper must multiply the number for North Wind by two
    note: The choir may have had 30 visitors on one day and 200 on the other.
  reference_answer: Each helper knows only a part of the answer for each choir. Whatever belongs to one name has to
    reach one place before anybody can add it up.
  difficulty: 1
- key: shuffle-and-group-do-2
  concept: shuffle-and-group
  kind: check
  dimension: application
  format: blanks
  prompt: Two workers have read three orders each. Worker 1 has (customer 1, 40), (customer 2, 25), (customer 1, 60).
    Worker 2 has (customer 3, 30), (customer 2, 15), (customer 4, 50). Odd customer numbers go to partition 1, and
    even ones to partition 0.
  text: 'Worker 1 sends (customer 2, 25) to partition {{0}}.

    Partition 1 receives (customer 1, 40), (customer 1, 60) and ({{customer 3, 30}}).

    Partition 0 finds the total for customer 2: {{40}}.

    In the whole result, the largest total is {{100}}, for customer 1.'
  decoys:
  - '1'
  - customer 4, 50
  - '25'
  - '60'
  replies:
  - piece: '1'
    gap: 1
    note: Is 2 odd or even?
  - piece: customer 4, 50
    gap: 2
    note: 4 is even. This row goes to the other partition.
  - piece: '25'
    gap: 3
    note: This is only the order from worker 1. Worker 2 had one for customer 2 as well.
  - piece: '60'
    gap: 4
    note: This is the largest single order. Customer 1 has two orders.
  reference_answer: After the shuffle, all rows of one customer lie in one partition. So each partition can add up
    without asking the other.
  difficulty: 2
- key: shuffle-and-group-do-3
  concept: shuffle-and-group
  kind: check
  dimension: application
  format: blanks
  prompt: This Python function does the first half of a shuffle. It deals rows of (customer, amount) out to a number
    of partitions, so that all rows of a customer land in the same one. `shuffle([(1, 40), (2, 25), (3, 30)], 2)`
    returns `[[(2, 25)], [(1, 40), (3, 30)]]`. Fill the gaps.
  text: "def shuffle(rows, parts):\n    out = {{[[] for _ in range(parts)]}}\n    for customer, amount in rows:\n\
    \        out[{{customer % parts}}].append((customer, amount))\n    return out"
  decoys:
  - '[[]] * parts'
  - amount % parts
  - customer // parts
  code: true
  replies:
  - piece: '[[]] * parts'
    gap: 1
    note: This makes one list with two names. For the rows `[(1, 40), (2, 25), (3, 30)]` it returns `[[(1, 40), (2,
      25), (3, 30)], [(1, 40), (2, 25), (3, 30)]]`, so every row is in both partitions.
  - piece: amount % parts
    gap: 2
    note: Then the place depends on the amount, and two orders of one customer can be separated. For the rows `[(1,
      40), (2, 25), (3, 30)]` it returns `[[(1, 40), (3, 30)], [(2, 25)]]`.
  - piece: customer // parts
    gap: 2
    note: This divides and drops the remainder. For the rows `[(1, 40), (2, 25), (3, 30)]` it returns `[[(1, 40)],
      [(2, 25), (3, 30)]]`, and with larger customer numbers it runs past the end of the list.
  reference_answer: The rule must depend on the key alone and give a number from 0 to parts - 1. Real systems first
    turn the key into a number with a hash function, since names cannot be divided.
  difficulty: 3
- key: shuffle-and-group-do-4
  concept: shuffle-and-group
  kind: check
  dimension: comprehension
  format: choice
  prompt: Ten workers add up sales per customer. A wholesaler has placed 70 of the 100 million orders. The rows are
    dealt out by customer number. The team doubles the number of workers to 20. What happens to the running time?
  options:
  - text: It is cut in half, since each worker now has half as many rows
    note: All 70 million rows have the same key, and one key goes to one partition.
  - text: It hardly gets shorter, since one worker keeps 70 million rows
    correct: true
  - text: It gets longer, since the wholesaler is now split over 20 workers
    note: The rule sends equal keys to the same place. Nothing is split.
  reference_answer: 'The job is finished when the last worker is finished. This is *skew*, the hot spot that you know
    from splitting data. One way out is to add up in two rounds: first in 20 random parts of the wholesaler, then
    the 20 partial sums.'
  difficulty: 3
- key: distributed-joins-do-1
  concept: distributed-joins
  kind: check
  dimension: comprehension
  format: choice
  prompt: 'Two helpers put name badges into the envelopes of 1,000 guests. The envelopes are sorted: A to K on the
    first table, L to Z on the second. The badges are still in one mixed box. How should the badges be dealt out?'
  options:
  - text: In two equal halves, as they come out of the box
    note: The badge of Ana could land on the second table, while the envelope waits on the first.
  - text: By name, with A to M on the first table
    note: Then the badge of Leo lies on the first table, and the envelope on the second.
  - text: By name, with A to K on the first table
    correct: true
  reference_answer: It is not enough to split both sets. They must be split by the same rule, so that things that
    belong together meet.
  difficulty: 1
- key: distributed-joins-do-2
  concept: distributed-joins
  kind: check
  dimension: application
  format: blanks
  prompt: 'Orders have a customer number and an amount. The customer table has the town. Both are dealt out by customer
    number: odd to partition 1, even to partition 0. The orders are: customer 1: 40 and 60. Customer 2: 25 and 15.
    Customer 3: 30. Customer 4: 50. Customers 1 and 4 live in Northport, 2 and 3 in Eastham.'
  text: 'Partition 1 joins the orders of customers 1 and 3. It finds {{100}} for Northport and 30 for Eastham.

    Partition 0 finds {{50}} for Northport and 40 for Eastham.

    Northport is now in {{both partitions}}, so the partial sums are dealt out again, this time by town.

    The total is {{150}} for Northport and 70 for Eastham.'
  decoys:
  - '130'
  - one partition
  - '220'
  replies:
  - piece: '130'
    gap: 1
    note: This is 100 + 30. Customer 3 lives in Eastham.
  - piece: one partition
    gap: 3
    note: Customer 1 is odd, and customer 4 is even. Where do they lie?
  - piece: '220'
    gap: 4
    note: This is the total of all orders in both towns.
  - piece: '150'
    gap: 1
    note: Customer 4 lives in Northport too, but 4 is even. That order is not in partition 1.
  reference_answer: Two questions, two shuffles. The join needs rows with the same customer together. The sum needs
    rows with the same town together.
  difficulty: 3
- key: distributed-joins-do-3
  concept: distributed-joins
  kind: check
  dimension: application
  format: blanks
  prompt: A batch engine can run this SQL over many workers. It adds up the sales per town. `orders` has the columns
    `id`, `customer_id` and `amount`. `customers` has `id`, `name` and `town`. Fill the gaps.
  text: 'SELECT c.town, {{SUM(o.amount)}}

    FROM orders o

    JOIN customers c ON {{o.customer_id = c.id}}

    GROUP BY {{c.town}};'
  decoys:
  - COUNT(o.amount)
  - o.id = c.id
  - c.name
  code: true
  replies:
  - piece: COUNT(o.amount)
    gap: 1
    note: This counts orders. A town with orders of 40, 60 and 50 dollars would show 3.
  - piece: o.id = c.id
    gap: 2
    note: This pairs order 3 with customer 3, whoever placed the order. The totals belong to the wrong towns.
  - piece: c.name
    gap: 3
    note: Then each customer is a group, and the sales of one town are spread over several lines.
  reference_answer: 'The engine reads this and plans the shuffles for you: one by customer for the JOIN and one by
    town for the GROUP BY. If the customer table is small, it may leave out the first one.'
  difficulty: 3
- key: distributed-joins-do-4
  concept: distributed-joins
  kind: check
  dimension: comprehension
  format: choice
  prompt: A job joins 2 billion orders with a table of 40 towns. Dealing out both by town number would send all orders
    over the network. What is a better plan?
  options:
  - text: Copy the 40 towns to every worker and leave the orders where they are
    correct: true
  - text: Copy the 2 billion orders to every worker and leave the towns in place
    note: With 100 workers, that would be 200 billion rows on the network.
  - text: Sort the towns by name first, so that the shuffle has fewer rows to send
    note: The number of orders on the network stays the same. The 40 towns were never the cost.
  reference_answer: This is a *broadcast join*. It works when one side is small enough to fit into the memory of every
    worker.
  difficulty: 2
- key: batch-processing-recall-1
  concept: batch-processing
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does a batch job do with its input?
  options:
  - text: Reads it and leaves it as it is
    correct: true
  - text: Changes it in place
    note: Then the job could not be run again safely.
  - text: Waits for it to arrive piece by piece, for ever
    note: That is stream processing.
  reference_answer: A fixed input can be processed again at any time.
  difficulty: 1
- key: batch-processing-recall-2b
  concept: batch-processing
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does it mean that the input of a batch job is *bounded*?
  options:
  - text: It is small enough for the memory of one machine
    note: A bounded input can have many terabytes. The word says nothing about size.
  - text: It has an end that is known when the job starts
    correct: true
  - text: It may be read by one job at a time
    note: Many jobs can read the same files, since none of them changes the files.
  reference_answer: Because the input ends, the job ends too. Only then can it say "this is the total".
  difficulty: 1
- key: batch-processing-apply-1
  concept: batch-processing
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A nightly job wrote wrong totals because of a bug. What is the best repair?
  options:
  - text: Fix the bug and run the job again
    correct: true
  - text: Correct the wrong totals by hand
    note: You might miss some, and tomorrow the bug is back.
  - text: Restore the input from a backup first
    note: The input was never changed.
  reference_answer: Output that can be derived again can be thrown away.
  difficulty: 2
- key: batch-processing-solve-3
  concept: batch-processing
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: A nightly job is hard to repeat after an error. Find the reason and fix it.
  lines:
  - Read yesterday's orders
  - Work out the total for each shop
  - Delete the orders that were counted
  - Write the totals to a new table
  wrong: 2
  fix: Leave the orders as they are
  decoys:
  - Add the orders to the next day's
  - Count the orders twice
  replies:
  - piece: Add the orders to the next day's
    note: Then the job of the next day counts them a second time.
  - piece: Count the orders twice
    note: A second count does not bring the deleted orders back.
  reference_answer: If the input is still there, the job can always be run again.
  difficulty: 2
- key: batch-processing-solve-4
  concept: batch-processing
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A batch job works out for each customer "days since the last order". It takes the current date from the
    clock of the machine. On Tuesday, the team runs the job for Monday a second time, and all numbers are 1 higher.
    How should they change the job?
  options:
  - text: Set the clock of the machine back by one day before each run
    note: Other programs on the machine need the right time. And the next person will forget it.
  - text: Never run the job for the same day a second time
    note: Then nobody can repair a crash or a bug. The ability to repeat is worth keeping.
  - text: Give the day of the report to the job as an input
    correct: true
  reference_answer: A job can be repeated with the same result only if everything that it uses is part of its input.
    Clocks and random numbers are hidden inputs.
  difficulty: 3
- key: batch-processing-solve-5
  concept: batch-processing
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: A developer explains to a new colleague why their nightly reports are easy to repair.
  typed: true
  accept:
  - - Changed
    - CHANGED
    - modified
    - Modified
    - MODIFIED
    - altered
    - Altered
    - ALTERED
    - edited
    - Edited
    - EDITED
    - touched
    - Touched
    - TOUCHED
    - overwritten
    - Overwritten
    - OVERWRITTEN
    - updated
    - Updated
    - UPDATED
    - mutated
    - Mutated
    - MUTATED
    - written
    - Written
    - WRITTEN
    - deleted
    - Deleted
    - DELETED
  - - Derived
    - DERIVED
    - made
    - Made
    - MADE
    - built
    - Built
    - BUILT
    - computed
    - Computed
    - COMPUTED
    - calculated
    - Calculated
    - CALCULATED
    - created
    - Created
    - CREATED
    - produced
    - Produced
    - PRODUCED
    - generated
    - Generated
    - GENERATED
    - worked out
    - Worked out
    - WORKED OUT
    - recomputed
    - Recomputed
    - RECOMPUTED
    - rebuilt
    - Rebuilt
    - REBUILT
  - - Throughput
    - THROUGHPUT
    - through-put
    - Through-put
    - THROUGH-PUT
    - through put
    - Through put
    - THROUGH PUT
    - data throughput
    - Data throughput
    - DATA THROUGHPUT
  text: 'The nightly job only reads the orders. Its input is never {{changed}}.

    Its output can be thrown away and {{derived}} again from the input.

    Nobody waits for one single answer, so the job is judged by its {{throughput}}, the amount of data that it handles
    per hour.'
  decoys:
  - sorted
  - response time
  replies:
  - piece: sorted
    gap: 1
    note: Many jobs do sort a copy of the data. What must not happen to the original?
  - piece: response time
    gap: 3
    note: This is the measure for services with a waiting user.
  reference_answer: 'The same three points tell you when batch is the wrong choice: when the input never ends, or
    when somebody needs the answer now.'
  difficulty: 2
- key: shuffle-and-group-recall-1
  concept: shuffle-and-group
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does the *shuffle* do in a batch job?
  options:
  - text: It brings all rows with the same key to one place
    correct: true
  - text: It puts the rows into a random order to spread the load
    note: The name misleads. The place of each row follows from its key by a fixed rule.
  - text: It adds up the values of each key on its worker
    note: That is the step after it. First the values have to be together.
  reference_answer: It is also the expensive step, because rows go over the network from every worker to every other
    one.
  difficulty: 1
- key: shuffle-and-group-recall-2
  concept: shuffle-and-group
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does a *combiner* do in a batch job?
  options:
  - text: It joins the results of all workers into one large file
    note: The results usually stay in several files, one for each partition.
  - text: It decides which worker gets which key in the shuffle
    note: That is done by the partitioning function, such as hash(key) mod R.
  - text: It adds up rows on each worker before they are sent
    correct: true
  reference_answer: If a worker has 1,000 orders of one customer, it sends one partial sum in place of 1,000 rows.
  difficulty: 1
- key: shuffle-and-group-solve-1
  concept: shuffle-and-group
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: Four workers read 1,000,000 orders each. There are 50 customers, and every worker sees orders of all 50.
    The job adds up the sales per customer. Each worker first adds up its own rows for each customer. How many rows
    are sent through the shuffle in total?
  answer: 200
  tolerance: 0
  unit: rows
  reference_answer: 'Each worker sends one partial sum for each customer: 4 × 50 = 200. Without this step, it would
    be 4,000,000 rows.'
  difficulty: 3
- key: shuffle-and-group-solve-2
  concept: shuffle-and-group
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A job works out the *average* order per customer. To save network traffic, each worker sends its own average.
    Worker 1 has the orders 10, 20 and 30 of customer 7. Worker 2 has one order of 60. The job takes the average of
    the two averages, which is 40. The real average is 30. What should each worker send?
  options:
  - text: The average, rounded to more decimal places
    note: 20 and 60 are exact already. The trouble is that three orders count as much as one.
  - text: The sum and the number of orders
    correct: true
  - text: The largest and the smallest order
    note: From 10, 30 and 60, nobody can find out that there was also an order of 20.
  reference_answer: 60 from 3 orders and 60 from 1 order give 120 ÷ 4 = 30. Partial results must be of a kind that
    can be put together without loss, such as sums and counts.
  difficulty: 3
- key: shuffle-and-group-solve-3
  concept: shuffle-and-group
  kind: end_check
  stage: apply
  dimension: application
  format: order
  prompt: A batch job counts how often each product was sold. The input files lie on many workers. Put the steps in
    order.
  items:
  - Read the rows and take out the product number
  - Add up the rows of each product on the same worker
  - Send each partial sum to the partition of its product
  - Sort the incoming sums by product
  - Add up the sums of each product and write the total
  decoys:
  - Send each row to a random partition
  replies:
  - piece: Send each row to a random partition
    note: Then the sums for one product would be spread over all partitions, and none could give the total.
  - piece: Send each partial sum to the partition of its product
    before: Add up the rows of each product on the same worker
    note: The partial sums must exist before they can be sent.
  - piece: Add up the sums of each product and write the total
    before: Sort the incoming sums by product
    note: Sorting puts equal products next to each other. Then one pass over the sums is enough.
  - piece: Sort the incoming sums by product
    before: Send each partial sum to the partition of its product
    note: Nothing has come in yet that could be sorted.
  reference_answer: Read, combine, send, sort, add up. Only the third step uses the network.
  difficulty: 3
- key: shuffle-and-group-solve-4
  concept: shuffle-and-group
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: A team explains why their report "sales per product" needs so much network traffic.
  typed: true
  accept:
  - - Partition
    - PARTITION
    - worker
    - Worker
    - WORKER
    - machine
    - Machine
    - MACHINE
    - node
    - Node
    - NODE
    - reducer
    - Reducer
    - REDUCER
    - place
    - Place
    - PLACE
    - reduce task
    - Reduce task
    - REDUCE TASK
    - task
    - Task
    - TASK
    - server
    - Server
    - SERVER
    - shard
    - Shard
    - SHARD
  - - Shuffle
    - SHUFFLE
    - shuffling
    - Shuffling
    - SHUFFLING
    - shuffle step
    - Shuffle step
    - SHUFFLE STEP
    - shuffle phase
    - Shuffle phase
    - SHUFFLE PHASE
    - the shuffle
    - The shuffle
    - THE SHUFFLE
    - data shuffle
    - Data shuffle
    - DATA SHUFFLE
  - - Skew
    - SKEW
    - data skew
    - Data skew
    - DATA SKEW
    - a skew
    - A skew
    - A SKEW
    - key skew
    - Key skew
    - KEY SKEW
    - skewed data
    - Skewed data
    - SKEWED DATA
    - a hot spot
    - A hot spot
    - A HOT SPOT
    - hot spot
    - Hot spot
    - HOT SPOT
    - hotspot
    - Hotspot
    - HOTSPOT
    - hot key
    - Hot key
    - HOT KEY
    - a hot key
    - A hot key
    - A HOT KEY
    - skewness
    - Skewness
    - SKEWNESS
  text: 'Each worker holds rows of many products. To add up one product, all its rows must reach the same {{partition}}.

    The step that moves them there is called the {{shuffle}}.

    If one product has far more rows than all others, one worker is busy for a long time. This is called {{skew}}.'
  decoys:
  - backup
  - replication
  - latency
  replies:
  - piece: backup
    gap: 1
    note: A backup protects against loss. Here, the rows have to meet for the sum.
  - piece: replication
    gap: 2
    note: That makes copies of the same data. Here, each row moves to one place.
  - piece: latency
    gap: 3
    note: This is a waiting time. What is the word for an uneven spread of rows?
  reference_answer: 'The three words belong together: a partition for each part of the keys, a shuffle to fill them,
    and skew when one of them gets too much.'
  difficulty: 2
- key: distributed-joins-recall-1
  concept: distributed-joins
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What must be true before a worker can join the orders and the customer record for customer 7 on its own?
  options:
  - text: Both must have been sorted by date
    note: The date plays no part when you match customer numbers.
  - text: Both must have reached this worker
    correct: true
  - text: Both must come from the same file
    note: They usually come from different files or even different databases.
  reference_answer: That is why both sides are dealt out by the same key with the same rule, or why the small side
    is copied to all workers.
  difficulty: 1
- key: distributed-joins-recall-2
  concept: distributed-joins
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What is a *broadcast join*?
  options:
  - text: The small table is copied to all workers
    correct: true
  - text: Both tables are dealt out by the join key
    note: That is a shuffle join. It moves the rows of both tables.
  - text: The large table is copied to all workers
    note: Then every worker would have to store and read all of it.
  reference_answer: The rows of the large table do not move at all for the join.
  difficulty: 1
- key: distributed-joins-solve-1
  concept: distributed-joins
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A job joins 500 million clicks with 80 million users. Neither table fits into the memory of a worker. Both
    are dealt out by user number with the same rule. A developer raises the number of partitions for the clicks from
    100 to 200 and leaves the users at 100. The rule is user number mod partitions. What goes wrong?
  options:
  - text: Nothing, since both are still dealt out by the user number
    note: User 150 goes to partition 150 of the clicks, and to partition 50 of the users.
  - text: Each click is now joined with two user records at once
    note: Each click is still in one place, and each user has one record.
  - text: A user and their clicks can land in different partitions
    correct: true
  reference_answer: 150 mod 200 = 150, but 150 mod 100 = 50. "The same rule" includes the number of partitions.
  difficulty: 4
- key: distributed-joins-solve-2
  concept: distributed-joins
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: A developer plans the job "sales per country" for orders and customers that are spread over 50 workers.
    Find the line that gives wrong totals and fix it.
  lines:
  - Deal out the orders by customer number
  - Deal out the customers by customer number
  - Join the two in each partition, and add up per country
  - Write the partial sums of partition 0 as the result
  wrong: 3
  fix: Deal out the partial sums by country, and add them up
  decoys:
  - Write the largest partial sum of each country as the result
  - Deal out the partial sums by customer number, and add them up
  replies:
  - piece: Write the largest partial sum of each country as the result
    note: A country has customers in many partitions. The other sums would be lost.
  - piece: Deal out the partial sums by customer number, and add them up
    note: They would come to rest where they were before. The country is still spread out.
  reference_answer: The join put the rows of each customer together. For a total per country, the partial sums need
    another shuffle with the country as the key.
  difficulty: 3
- key: distributed-joins-solve-3
  concept: distributed-joins
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: After a join of orders and customers, the total sales are 40 dollars too high. The orders table is right.
    In the customer table, customer 1 appears twice, once with an old address. Customer 1 has one order of 40 dollars.
    What happened?
  options:
  - text: The order was sent to two partitions and joined in each
    note: Both rows have the number 1, so they and the order all lie in one partition.
  - text: The order was matched with both rows and counted twice
    correct: true
  - text: The order was lost and replaced by the total of another one
    note: Then the total would be off by the difference of two orders. Here it is one order too high.
  reference_answer: A join gives one line for each *pair* that matches. Check that the key is unique on one side before
    you add up money.
  difficulty: 3
- key: distributed-joins-solve-4
  concept: distributed-joins
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A cluster has 20 workers. A table of exchange rates has 5 MB, and a table of trades has 900 GB. In a broadcast
    join, the small table is sent once to every worker. How many MB go over the network for the join?
  answer: 100
  tolerance: 0
  unit: MB
  reference_answer: 20 × 5 MB = 100 MB. The 900 GB stay where they are. In a shuffle join, most of them would have
    to move.
  difficulty: 2
- key: batch-processing-connect-1
  concept: batch-processing
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: 'A nightly job rebuilds the table "sales per customer" from the orders. In the terms *system of record*
    and *derived data*: what follows if this table is lost?'
  options:
  - text: It is a system of record, so a backup must be restored
    note: A backup would do, but it is not needed. Every number can be made from the orders.
  - text: It is derived, so the orders must be restored first
    note: The orders were only read. They are the system of record and are still there.
  - text: It is derived, so the job is run again
    correct: true
  reference_answer: Batch jobs are the usual way to rebuild derived data. This works for as long as the system of
    record is kept.
  difficulty: 2
- key: shuffle-and-group-connect-2
  concept: shuffle-and-group
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: A database splits its rows over shards by a key. A batch job shuffles rows by a key. A shop has one customer
    with half of all orders. What do the two have in common in this case?
  options:
  - text: One machine gets far more than its share
    correct: true
  - text: Both can avoid the problem by adding machines
    note: A single key goes to a single machine, however many there are.
  - text: Both must send every request to all machines
    note: Only a search without the key does that. Here, the key is known.
  reference_answer: 'It is the same rule, "equal keys go to the same place", and so it has the same weak point. The
    remedy is the same too: split the hot key into parts and put them together again when reading.'
  difficulty: 3
- key: batch-processing-distinguish-1
  concept: batch-processing
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: choice
  prompt: Three nightly jobs read the same file of orders, which does not change. Each is run again a week later.
    Which job is certain to write the same output as the first time?
  options:
  - text: It adds up the orders of yesterday by the clock
    note: A week later, "yesterday" is a different day.
  - text: It adds up the orders of a day named in its input
    correct: true
  - text: It adds up 100 orders that it picks at random
    note: The second run picks other orders.
  reference_answer: A repeat is safe if the output depends only on the input. The clock and chance are not part
    of the input.
  difficulty: 3
- key: batch-processing-transfer-1
  concept: batch-processing
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: A site turns each day's server log into a daily report. Raw logs are deleted after 14 days. A bug is found
    that has spoiled the reports of the last 20 days, today's run included. How many of them can a fixed job build
    again?
  answer: 14
  tolerance: 0
  unit: reports
  reference_answer: A batch job can only be repeated while its input is still there. That is the case for 14 of
    the 20 days.
  difficulty: 3
- key: shuffle-and-group-distinguish-1
  concept: shuffle-and-group
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: choice
  prompt: The rows of an orders table lie on 10 workers, dealt out by order number. Which job cannot finish without
    a shuffle?
  options:
  - text: Keep only the orders above 100 dollars
    note: Each row can be judged where it lies.
  - text: Turn each amount from cents into dollars
    note: Each row is changed by itself.
  - text: Add up the sales of each customer
    correct: true
  reference_answer: A job needs a shuffle when rows from different workers have to meet. A rule that looks at one
    row at a time does not.
  difficulty: 3
- key: shuffle-and-group-transfer-1
  concept: shuffle-and-group
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: Three workers count error codes in web logs. Each first adds up its own rows for each code. Worker 1 has
    900 rows with the codes 404 and 500. Worker 2 has 700 rows, all 404. Worker 3 has 800 rows with 404, 500 and
    503. How many rows go into the shuffle?
  answer: 6
  tolerance: 0
  unit: rows
  reference_answer: 'After combining, a worker sends one row for each code that it has: 2 + 1 + 3 = 6.'
  difficulty: 3
- key: distributed-joins-distinguish-1
  concept: distributed-joins
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: A cluster of 50 workers joins two tables. Neither is dealt out by the join key yet, and a worker can hold
    2 GB in memory. Which kind of join fits each pair?
  groups:
    Broadcast join:
    - Clicks of 900 GB, country names of 1 MB
    - Trades of 2 TB, exchange rates of 5 MB
    Shuffle join:
    - Clicks of 900 GB, users of 300 GB
    - Orders of 500 GB, customers of 200 GB
  replies:
  - piece: Clicks of 900 GB, country names of 1 MB
    note: 50 copies of 1 MB are cheap.
  - piece: Trades of 2 TB, exchange rates of 5 MB
    note: The rates fit on every worker.
  - piece: Clicks of 900 GB, users of 300 GB
    note: 300 GB do not fit into 2 GB of memory.
  - piece: Orders of 500 GB, customers of 200 GB
    note: Both are far too large to copy.
  reference_answer: A broadcast join copies the small table to every worker, so it has to be small. Two large tables
    are both dealt out by the key.
  difficulty: 3
- key: distributed-joins-transfer-1
  concept: distributed-joins
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: fix
  prompt: A clinic joins patients with their visits on 4 workers. A visit has its own number `nr`, a `ward` and
    the number of the `patient`. Patients are dealt out by their `id`. Fix the line so that each visit meets its
    patient.
  code: true
  lines:
  - 'def patient_part(p):'
  - '    return p[''id''] % 4'
  - 'def visit_part(v):'
  - '    return v[''nr''] % 4'
  wrong: 3
  fix: '    return v[''patient''] % 4'
  decoys:
  - '    return v[''ward''] % 4'
  - '    return v[''patient''] % 5'
  replies:
  - piece: '    return v[''ward''] % 4'
    note: The ward says nothing about where the patient record lies.
  - piece: '    return v[''patient''] % 5'
    note: 'The key is right, but the rule differs: patient 14 goes to 2, their visit to 4.'
  reference_answer: Both sides have to be dealt out by the join key, the patient number, with the same rule.
  difficulty: 3
---

## The whole pile at once {#batch-processing}
<!-- locator: Idea 1 -->
<!-- concept: batch-processing -->
<!-- level: beginner -->

It is the last day of March. A team sits down with a box that holds all the receipts of the month. Nobody will add one any more.

The team wants to know how much each customer has spent. They read the receipts and write a new sheet. On the receipts themselves, they write nothing.

In the evening, somebody finds a mistake in the sums. That is annoying, but not dangerous. They tear up the sheet, and the next morning they do the work again from the same box.

No customer is waiting for the result. It may take a day. What matters is that the whole box gets done.

This is **batch processing**:

- The box is the **input**. It is finished, and it is only read.
- The sheet is the **output**. It is new each time.
- The team is the **job**. It has a beginning and an end.

<!-- level: intermediate -->

The box is now a file. A nightly job adds up the sales.

| order | customer | amount |
|---|---|---|
| 1 | 1 Ana | 40 |
| 2 | 2 Ben | 25 |
| 3 | 1 Ana | 60 |
| 4 | 3 Chidi | 30 |
| 5 | 2 Ben | 15 |
| 6 | 4 Dana | 50 |

The input is **bounded**: it has an end. So the job ends too, and its total, 220, is final.

The job writes to a temporary file. Only when it is complete does the file get its final name.

1. The first worker has added up three orders, 125. Then it **crashes**.
2. The temporary file is thrown away. The six orders are untouched.
3. Another worker starts from order 1 and gets 220.

The same works for mistakes by people. If the code had a bug, fix it and run the job again.

A web page is judged by its response time. A batch job is judged by its **throughput**, the amount of data that it handles per hour.

<!-- level: advanced -->

**What makes a repeat safe?** Google's MapReduce paper of 2004 states the condition. If the user's functions are deterministic, the result after crashes is the same as in a run without any fault. Deterministic means: the same input always gives the same output. A look at the clock or a random number breaks this.

**Side effects break it too.** If a job sends an email or adds 1 to a counter in a database, a repeat does it again.

**The slow machine.** In a large job, a few workers are always slow. MapReduce starts the last tasks a second time on other machines and takes the result that comes first. The paper reports a sorting job that took 44% longer without these backup tasks. This trick, too, is only possible because a task may run twice.

**The price** is delay. A nightly job knows nothing about today. And if only 1% of the data has changed, it still reads all of it, unless you build it to work on the changes only. That is more complicated, and some of the easy repair is lost.


## Everything about one customer on one table {#shuffle-and-group}
<!-- locator: Idea 2 -->
<!-- concept: shuffle-and-group -->
<!-- level: beginner -->

The box is too much for one person. So two helpers take half of the receipts each.

After an hour, somebody asks for the total of Ana. Both helpers have receipts of Ana. Neither can answer.

So they agree on a rule. Each customer has a number. Receipts with an **odd** number go to the left table, and those with an **even** number to the right one.

Both helpers go through their halves and carry each receipt to its table. Now all the receipts of Ana, customer 1, lie on the left. The person at that table sorts them by customer and adds up. The right table does the same, and neither has to ask the other.

In a data system:

- The helpers are **workers**.
- The tables are **partitions**.
- Carrying the receipts to their tables is called the **shuffle**.

The name is a little unlucky. When you shuffle cards, chance decides. Here, a fixed rule decides.

<!-- level: intermediate -->

The two tables become partitions 0 and 1, and the rule is *customer number mod 2*.

**1. Read.** Worker 1 has orders 1 to 3, worker 2 has orders 4 to 6. Each takes out a **key** and a value, such as (1, 40).

**2. Partition.** Each worker puts its pairs into one file for each partition.

- Worker 1: (1, 40) and (1, 60) for partition 1, (2, 25) for partition 0.
- Worker 2: (3, 30) for partition 1, (2, 15) and (4, 50) for partition 0.

**3. Shuffle.** Each partition fetches its files from *every* worker.

**4. Sort.** Partition 0 now has 2: 25, 2: 15, 4: 50. Equal keys are neighbours.

**5. Sum.** Partition 0 writes 40 for Ben and 50 for Dana. Partition 1 writes 100 for Ana and 30 for Chidi.

The shuffle is the expensive part, since the rows go over the network. A **combiner** helps: worker 1 adds up 40 + 60 itself and sends one pair, (1, 100). This saves one row here, and often millions in a large job.

<!-- level: advanced -->

**The usual rule** is hash(key) mod R, where R is the number of partitions. MapReduce uses it by default. It also promises that the keys within a partition arrive in sorted order. Not every engine does. Spark's guide says that after a shuffle, the order *within* a partition is not fixed unless you ask for it.

**What may be combined?** Sums, counts and maxima can be put together from parts in any order. An average cannot. Send the sum and the count instead. An exact median needs all the values.

**Skew.** One customer with 70% of the orders fills one partition. More workers do not help. A common repair works in two rounds. Add a random number from 0 to 9 to the hot key, add up the ten parts, and then add up the ten sums.

**Avoid what you can.** Filter rows and drop columns *before* the shuffle. Spark's guide names disk, network and the encoding of the data as its costs. If the input is already partitioned by the key that you need, the shuffle can be left out.


## Receipts and customer cards meet {#distributed-joins}
<!-- locator: Idea 3 -->
<!-- concept: distributed-joins -->
<!-- level: beginner -->

Now the boss wants the sales for each **town**. The receipts show only the customer number. The town is on the customer cards, and those are in another box.

The left table has the receipts of the customers with odd numbers. So the cards with odd numbers must go there too. The team deals out the cards by the *same* rule. Now each receipt lies on the same table as its card, and the town can be written next to the amount.

But Northport has customers with odd *and* even numbers. Each table has only a part of Northport. So the partial sums are carried once more, this time sorted by town.

Matching receipts with cards is a **join**. It works only if both sides are dealt out by the same rule.

There is a short cut. If there are only a few cards, make a copy of all of them for each helper. Then no receipt has to be carried for the join.

<!-- level: intermediate -->

The cards become a table: customers 1 and 4 live in Northport, 2 and 3 in Eastham.

**Shuffle by customer.** Orders *and* customers are dealt out by customer number mod 2.

**Join.** Partition 1 has customers 1 and 3. It writes the town next to each amount: Northport 40, Northport 60, Eastham 30. Partition 0 finds Eastham 25, Eastham 15, Northport 50.

**Partial sums.** Partition 1: Northport 100, Eastham 30. Partition 0: Eastham 40, Northport 50.

**Shuffle by town.** The two sums for Northport meet, and so do the two for Eastham.

**Sum.** Northport 150, Eastham 70. Together that is 220, as before.

This is a **shuffle join**: both tables move. In a **broadcast join**, the small table is copied to every worker, and the large one stays where it is. Spark chooses this by itself if it estimates a table at no more than 10 MB. You can change the limit.

Each new key costs a shuffle. This job has two keys, customer and town.

<!-- level: advanced -->

**Inside a partition**, there are two common methods. A *sort-merge join* sorts both sides by the key and walks through them side by side. A *hash join* loads the smaller side into a table in memory and looks up each row of the other side. The second needs no sorting, but the smaller side must fit into memory.

**Skew hits joins twice.** If one customer has 70% of the orders, one partition has to join them all. Since version 3.0, Spark can split such a partition while the job runs, and copy the matching rows of the other side to each part.

**Broken estimates.** A broadcast join is a bet on the size of a table. If a filter lets through far more rows than expected, the copies can fill the memory of the workers.

**Where the picture breaks down:** in the office, somebody sees that the left table is buried in paper and goes over to help. A worker does not look around. Unless the engine was built to notice, the others finish and wait, and the job takes as long as its fullest partition.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- Designing Data-Intensive Applications: the part on batch processing, with sorting, shuffles and joins.
- [MapReduce: simplified data processing on large clusters](https://research.google.com/archive/mapreduce-osdi04.pdf) by Jeffrey Dean and Sanjay Ghemawat, 2004: short and clear. Sections 2 to 4 cover everything in this lesson except joins.
- [Spark: shuffle operations](https://spark.apache.org/docs/latest/rdd-programming-guide.html#shuffle-operations): what sets off a shuffle in a system of today, and what it costs.
