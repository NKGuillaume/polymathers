---
slug: design-a-market-data-platform
title: Design a market data platform
objectives:
- Turn the needs of users into numbers, and compare them with what one machine can do
- Add a part to a design only when a number or a correctness need asks for it
- Test a design with failures, and say what users see in each case
concepts:
- workload-first-design
- justified-components
- failure-drills
exercises:
- key: workload-first-design-do-1
  concept: workload-first-design
  kind: check
  dimension: comprehension
  format: choice
  prompt: 'A campsite has money for one thing. The owner wants a second kitchen hut, and the warden wants more showers.
    On Saturday, somebody counts: of the 8 cookers, 2 are in use at the busiest time. At eight in the morning, 30
    guests wait for a shower. What should the campsite do?'
  options:
  - text: Build more showers, since the guests wait there
    correct: true
  - text: Build the kitchen hut, since every guest has to eat
    note: They do eat, and 6 cookers are still free at the busiest time. The line for the showers would stay.
  - text: Buy more land, since the number of guests may grow
    note: Nobody has counted that. More guests would make the line for the showers longer.
  reference_answer: One morning of counting settled the matter. Without it, the owner and the warden could argue for
    weeks.
  difficulty: 1
- key: workload-first-design-do-2
  concept: workload-first-design
  kind: check
  dimension: application
  format: blanks
  prompt: A company stores one closing price for each share and trading day. It follows 4,000 shares and wants to
    keep 10 years. A year has 250 trading days. A row takes about 100 bytes, index included. Work out the size.
  text: 'Rows in a year: 4,000 × 250 = {{1 million}}.

    Rows in ten years: {{10 million}}.

    Size: 10 million × 100 bytes = {{1 GB}}.

    This fits into the memory of {{one}} ordinary server.'
  decoys:
  - 100,000
  - 100 GB
  - many
  replies:
  - piece: 100,000
    gap: 1
    note: This would be 4,000 shares on 25 days. A year has 250 trading days.
  - piece: 100 GB
    gap: 3
    note: 10 million × 100 bytes is 1,000 million bytes. How many GB is that?
  - piece: many
    gap: 4
    note: Servers with 64 GB of memory and more are easy to rent.
  - piece: 1 million
    gap: 2
    note: This is one year. The company keeps ten.
  - piece: 10 million
    gap: 1
    note: This is what ten years give.
  - piece: 1 GB
    gap: 1
    note: That is a size. The line asks for a number of rows.
  reference_answer: The words "ten years of prices for 4,000 shares" sound like a lot of data. The number says that
    it is not.
  difficulty: 2
- key: workload-first-design-do-3
  concept: workload-first-design
  kind: check
  dimension: application
  format: numeric
  prompt: 43,200 people a day use an app with share prices. Each of them opens 10 pages, and each page needs 4 database
    queries. A day has 86,400 seconds. In the busiest minutes, there is 15 times as much traffic as on average. How
    many queries per second must the database answer in the busiest minutes?
  answer: 300
  tolerance: 0
  unit: queries per second
  reference_answer: '43,200 × 10 × 4 = 1,728,000 queries a day. Divided by 86,400 seconds, that is 20 per second on
    average. The busiest minutes have 15 times as many: 300. Always plan for the peak and not for the average.'
  difficulty: 3
- key: workload-first-design-do-4
  concept: workload-first-design
  kind: check
  dimension: application
  format: sort
  prompt: A market data company lists its workloads. Sort them by kind.
  groups:
    Many small reads and writes:
    - Show the price of Alder to a visitor
    - Save a change of address by Dana
    Few large scans:
    - Average closing price for each day of ten years
    - Compare all sectors since the company began
    A stream without an end:
    - Show each new price on open dashboards
    - Send an alarm as soon as a price passes a limit
  replies:
  - piece: Show the price of Alder to a visitor
    note: One company, one row, and the visitor is waiting.
  - piece: Save a change of address by Dana
    note: One row is changed. How many rows does it have to read?
  - piece: Average closing price for each day of ten years
    note: This reads 25 million rows for a small result.
  - piece: Compare all sectors since the company began
    note: Each company and each day is read.
  - piece: Show each new price on open dashboards
    note: When is this work finished?
  - piece: Send an alarm as soon as a price passes a limit
    note: The next price may be the one. It has to be checked as it comes in.
  reference_answer: Operational, analytical, streaming. Each kind can become too much for one database in its own
    way, so count them separately.
  difficulty: 2
- key: workload-first-design-do-5
  concept: workload-first-design
  kind: check
  dimension: comprehension
  format: choice
  prompt: A team is asked to design a platform for market data. "It must be fast and always available", says the manager.
    What should the team ask for first?
  options:
  - text: A list of the systems that large companies use for the same job
    note: Their systems fit their load. Nothing here says that yours is alike.
  - text: A budget, so that the team can buy the fastest servers
    note: Without a target, nobody can say whether the fastest is needed or enough.
  - text: Limits that can be measured, such as a p99 below 200 ms
    correct: true
  reference_answer: '"Fast" and "always" cannot be tested. "99 of 100 pages within 200 ms" and "at most 10 minutes
    of failure a month" can.'
  difficulty: 2
- key: justified-components-do-1
  concept: justified-components
  kind: check
  dimension: comprehension
  format: choice
  prompt: A village has one bus with 40 seats. 12 people ride it on a normal morning. The council has seen a city
    with an underground railway and three tram lines. On market day, 55 people want to come at nine o'clock. What
    fits best?
  options:
  - text: A tram line, since the village will surely grow
    note: Nobody has counted that. The tram would be empty on six days of the week.
  - text: A second bus on market days
    correct: true
  - text: Nothing, since 12 people on average fit into one bus
    note: On market day, 15 people would stand at the stop and see the bus drive off.
  reference_answer: The number of 55 people gives the reason for the second bus, and it also says when it is needed.
  difficulty: 1
- key: justified-components-do-2
  concept: justified-components
  kind: check
  dimension: application
  format: blanks
  prompt: A platform for sports results runs on one PostgreSQL server. It can answer 5,000 queries per second within
    its goal. Now users get live results. 30,000 dashboards are open. In the first plan, each of them asks the database
    for news once per second.
  text: 'The dashboards ask {{30,000}} times per second.

    The server can answer 5,000. This would need the power of {{6}} servers, only for asking.

    Most answers would say that nothing has changed.

    In the second plan, a service reads each change once and {{pushes}} it to the dashboards that show this match.'
  decoys:
  - 5,000
  - 25,000
  - deletes
  replies:
  - piece: 5,000
    gap: 1
    note: That is what the server can answer. How many dashboards are there, and how often does each one ask?
  - piece: 25,000
    gap: 2
    note: That is the difference. How many times does 5,000 go into 30,000?
  - piece: deletes
    gap: 3
    note: The dashboards want to show the change.
  - piece: '6'
    gap: 1
    note: Each of the 30,000 dashboards asks once per second.
  - piece: 30,000
    gap: 2
    note: That is the number of questions. How many servers with 5,000 answers each?
  reference_answer: 'This is a part with a reason: a number that one database cannot reach in this way. The reason
    also shows what the new part must be able to do.'
  difficulty: 3
- key: justified-components-do-3
  concept: justified-components
  kind: check
  dimension: application
  format: sort
  prompt: A market data company has one PostgreSQL server. For each need, choose the smallest change that is enough.
  groups:
    A follower that confirms each commit:
    - A confirmed price must survive the loss of a server
    A nightly file, sorted by column:
    - Long scans over ten years slow down the web pages
    A log of price changes:
    - Alarms, dashboards and an archive each need every price change, in order
  replies:
  - piece: A confirmed price must survive the loss of a server
    note: Where does the confirmed price have to be at the moment when the server is lost?
  - piece: Long scans over ten years slow down the web pages
    note: The scans need old data only, and only a few columns of them.
  - piece: Alarms, dashboards and an archive each need every price change, in order
    note: Three readers, each with a speed of its own. Who remembers how far each of them has read?
  reference_answer: Each of the three parts answers one sentence. If you cannot write the sentence, leave the part
    out.
  difficulty: 2
- key: justified-components-do-4
  concept: justified-components
  kind: check
  dimension: application
  format: numeric
  prompt: Live prices arrive at 5,000 changes per second. One worker can handle 2,000 per second. The log is split
    into partitions by company, and each partition is read by one worker. The load is spread evenly. If one worker
    fails, the others must be able to carry the whole load. How many workers does the team need?
  answer: 4
  tolerance: 0
  unit: workers
  reference_answer: 5,000 ÷ 2,000 = 2.5, so 3 workers are needed for the load. With one spare, that is 4. In practice,
    choose more partitions than workers, so that the work of a lost worker can be spread over the others.
  difficulty: 3
- key: justified-components-do-5
  concept: justified-components
  kind: check
  dimension: comprehension
  format: choice
  prompt: Users want to search for words in 400,000 earnings reports. The team uses PostgreSQL, which has full-text
    search built in. A developer wants to add a separate search engine. What should the team do first?
  options:
  - text: Try the built-in search with the real reports, and measure it
    correct: true
  - text: Add the search engine now, since databases cannot search text
    note: 'PostgreSQL can: it splits text into words and keeps an index of them.'
  - text: Write a program that reads all reports for each search
    note: That is 20 GB of text for each question. An index avoids this.
  reference_answer: If the built-in search is fast and good enough, there is no second store to keep in step. If it
    is not, the measurement shows what the new one has to do better.
  difficulty: 2
- key: justified-components-do-6
  concept: justified-components
  kind: check
  dimension: comprehension
  format: choice
  prompt: A team wants to split the table of closing prices over 8 shards. The table has 2.5 GB and grows by 0.25
    GB a year. The server is 25 per cent busy at the peak. What is the best argument against the plan?
  options:
  - text: Shards cannot be used for prices, since prices have a date
    note: They can. A key made from company and date is even a common choice.
  - text: Eight is a bad number of shards, and it should be a prime number
    note: The team would have the same trouble with 7. No number solves a problem that is not there.
  - text: Neither the size nor the load comes near the limit of one server
    correct: true
  reference_answer: Shards bring routing, rebalancing and queries over all parts. Write down the number at which you
    will think again, such as 60 per cent at the peak.
  difficulty: 2
- key: failure-drills-do-1
  concept: failure-drills
  kind: check
  dimension: comprehension
  format: choice
  prompt: 'A cinema has an emergency exit. The door has not been opened for four years. The sign above it is lit,
    and the plan on the wall is correct. The director says: "We are safe." What is the best next step?'
  options:
  - text: Open the door and let the staff walk the whole way once
    correct: true
  - text: Print the plan again and hang it at the entrance
    note: The plan is right already. It cannot show whether the door still opens.
  - text: Build a second exit, so that one of them surely works
    note: It would not be tested either. Two doors that stick are not safer than one.
  reference_answer: Perhaps the door sticks, or boxes stand behind it. You find this out on a quiet afternoon or in
    the emergency.
  difficulty: 1
- key: failure-drills-do-2
  concept: failure-drills
  kind: check
  dimension: application
  format: blanks
  prompt: A live view adds up the shares traded for each company. It saves a checkpoint after event 2 of the log,
    with the total 150. Events 3, 4 and 5 bring 200, 30 and 70 shares. The worker has handled event 4 when it crashes.
    A new worker starts from the checkpoint.
  text: 'Just before the crash, the total was {{380}}.

    The new worker starts with the total 150 and reads event {{3}} next.

    After event 5, its total is {{450}}.

    If it had started with the total from before the crash and read again from event 3, it would show {{680}}.'
  decoys:
  - '6'
  - '230'
  - '300'
  replies:
  - piece: '6'
    gap: 2
    note: Then the events after the checkpoint would be missing from the total.
  - piece: '230'
    gap: 1
    note: These are events 3 and 4. The 150 from before are missing.
  - piece: '300'
    gap: 3
    note: These are events 3, 4 and 5 alone. The checkpoint has 150.
  - piece: '450'
    gap: 1
    note: Event 5 had not been read when the worker crashed.
  - piece: '680'
    gap: 3
    note: This would count events 3 and 4 twice. The new worker starts with 150.
  - piece: '380'
    gap: 3
    note: That was the state before event 5.
  reference_answer: 'Total and position are saved together. So the drill has a clear result: stop the worker, and
    the total must still be 450.'
  difficulty: 3
- key: failure-drills-do-3
  concept: failure-drills
  kind: check
  dimension: application
  format: blanks
  prompt: A worker writes live prices into the table `live`, with one row for each company. After a crash, it reads
    some events again. An old event must not overwrite a newer price. The table has `company_id` as its primary key.
    Fill the gaps, so that a repeated or old event changes nothing.
  text: 'INSERT INTO live (company_id, price, version)

    VALUES (7, 26, 41)

    ON CONFLICT ({{company_id}}) DO UPDATE

    SET price = {{excluded.price}}, version = excluded.version

    WHERE {{excluded.version > live.version}};'
  decoys:
  - version
  - live.price
  - excluded.version < live.version
  code: true
  replies:
  - piece: version
    gap: 1
    note: The database refuses this, since `version` is not unique. Which column says that Alder has a row already?
  - piece: live.price
    gap: 2
    note: This sets the price to what it was. A new event would change only the version.
  - piece: excluded.version < live.version
    gap: 3
    note: This lets in only old events. Version 41 would replace 42, and version 43 would be ignored.
  reference_answer: '`excluded` is the row that the statement wanted to insert. With the version in the condition,
    the worker may read events as often as it likes.'
  difficulty: 4
- key: failure-drills-do-4
  concept: failure-drills
  kind: check
  dimension: application
  format: sort
  prompt: The line between the main region and region East is cut. East has a follower with all data up to 18:05.
    All price corrections go through the leader in the main region. What can people in East still do?
  groups:
    Goes on as usual:
    - Read last month's earnings report
    Goes on, with a note "as of 18:05":
    - See the newest price of Alder
    Has to wait:
    - Correct a wrong closing price
    - Change the limit of 5 users for a customer's contract
  replies:
  - piece: Read last month's earnings report
    note: It has not changed since last month. Does it matter that the copy is from 18:05?
  - piece: See the newest price of Alder
    note: East has a price. It cannot know whether there is a newer one.
  - piece: Correct a wrong closing price
    note: If East saved it alone, two regions could have two truths for one day.
  - piece: Change the limit of 5 users for a customer's contract
    note: Both regions could change it at the same time. Only the leader puts such changes in order.
  reference_answer: Decide this for each operation before the line is cut. And write down who tells the users.
  difficulty: 3
- key: failure-drills-do-5
  concept: failure-drills
  kind: check
  dimension: comprehension
  format: choice
  prompt: 'A team has tested each failure alone: a follower lags, a worker crashes, a region is cut off. All tests
    passed. One night, the disk of the main server fills up. The log cannot grow, so the database stops, the confirming
    follower gets nothing new, and the live view stands still. What did the tests miss?'
  options:
  - text: Nothing, since a full disk is not a real failure
    note: No users can be served. For them, it is as real as a broken machine.
  - text: The follower should have been in the other region
    note: It would get nothing new there either, since the main server writes nothing.
  - text: One cause can stop several parts at the same time
    correct: true
  reference_answer: The parts looked independent, but they hang on one disk. In a drill, begin with a shared cause,
    such as disk, network, a certificate or a bad release, and ask what it takes down.
  difficulty: 3
- key: workload-first-design-recall-1
  concept: workload-first-design
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: In the design of a data system, what is a *workload*?
  options:
  - text: The hours that a team needs to build and look after the system
    note: That is an important cost. But it does not describe what the system must answer.
  - text: The reads and writes that arrive, with their number, size and timing
    correct: true
  - text: The largest number of requests that a server can answer in a second
    note: That is its capacity. A design compares the two.
  reference_answer: A workload includes the peak, the growth and the question of who is waiting for the answer.
  difficulty: 1
- key: workload-first-design-recall-2
  concept: workload-first-design
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Why does a team plan for the load in the busiest minutes?
  options:
  - text: The average is harder to measure than the peak
    note: 'The average is easy: requests of a day divided by 86,400 seconds.'
  - text: Servers can only be rented for their highest load
    note: What you rent is your decision. The question is what the users feel.
  - text: If it were sized for the average, it would fail in the busiest minutes
    correct: true
  reference_answer: Queues grow quickly once a server is nearly busy all the time. This happens at the peak and not
    at three in the morning.
  difficulty: 1
- key: workload-first-design-solve-1
  concept: workload-first-design
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A company stores annual reports as text. It has 8,000 companies with 4 reports a year each, and one report
    has 50 KB. How many GB does it need for 10 years? Use 1 GB = 1,000,000 KB.
  answer: 16
  tolerance: 0
  unit: GB
  reference_answer: 8,000 × 4 × 10 = 320,000 reports. 320,000 × 50 KB = 16,000,000 KB = 16 GB. This, too, fits on
    one disk many times over.
  difficulty: 2
- key: workload-first-design-solve-2
  concept: workload-first-design
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: A team works out whether one database is enough for its website. Find the line with the mistake and fix
    it.
  lines:
  - 8,640,000 page views a day, one query each
  - 86,400 seconds a day, so 100 queries per second
  - The load test showed that one server can answer 4,000 per second
  - So the server is never more than 2.5 per cent busy
  wrong: 3
  fix: So the server is 2.5 per cent busy on average, and more at the peak
  decoys:
  - So the server is 40 per cent busy on average, and less at the peak
  - So the team needs 40 servers in order to answer all queries
  replies:
  - piece: So the server is 40 per cent busy on average, and less at the peak
    note: 100 of 4,000 is 2.5 per cent. And at the peak, there is more to do.
  - piece: So the team needs 40 servers in order to answer all queries
    note: One server can answer 40 times the average load. It is the other way round.
  reference_answer: The sum is right, but it is about the average. "Never" needs the peak. With a peak of 10 times
    the average, the server would be 25 per cent busy, and that is still fine.
  difficulty: 3
- key: workload-first-design-solve-3
  concept: workload-first-design
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: 'A shop plans for "one million users". It wants to split its database over 10 servers. A count shows: 1
    million accounts, 20,000 visitors a day, 3 orders per minute, and 6 GB of data. What do you advise?'
  options:
  - text: Stay with one server, since the load is small
    correct: true
  - text: Split over 10 servers now, since there are a million accounts
    note: An account that nobody uses is one row. What counts are the requests and the bytes.
  - text: Split over 2 servers as a middle way, and see how it goes
    note: Even two shards need routing, and queries over both. Three orders per minute do not ask for that.
  reference_answer: The number that sounds largest is often not the one that matters. 3 orders per minute and 6 GB
    are small for one server.
  difficulty: 2
- key: workload-first-design-solve-4
  concept: workload-first-design
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: An engineer explains how they begin a design.
  typed: true
  accept:
  - - Peak
    - PEAK
    - peak load
    - Peak load
    - PEAK LOAD
    - maximum
    - Maximum
    - MAXIMUM
    - max
    - Max
    - MAX
    - highest
    - Highest
    - HIGHEST
    - maximal
    - Maximal
    - MAXIMAL
    - peak-time
    - Peak-time
    - PEAK-TIME
    - rush hour
    - Rush hour
    - RUSH HOUR
    - top
    - Top
    - TOP
  - - P99
    - 99th percentile
    - 99TH PERCENTILE
    - p 99
    - P 99
    - 99th-percentile
    - 99TH-PERCENTILE
    - 99 percentile
    - 99 PERCENTILE
    - tail
    - Tail
    - TAIL
    - p99 latency
    - P99 latency
    - P99 LATENCY
    - ninety-ninth percentile
    - Ninety-ninth percentile
    - NINETY-NINTH PERCENTILE
  - - Bottleneck
    - BOTTLENECK
    - limiting factor
    - Limiting factor
    - LIMITING FACTOR
    - bottle neck
    - Bottle neck
    - BOTTLE NECK
    - bottle-neck
    - Bottle-neck
    - BOTTLE-NECK
    - the bottleneck
    - The bottleneck
    - THE BOTTLENECK
    - narrowest point
    - Narrowest point
    - NARROWEST POINT
    - constraint
    - Constraint
    - CONSTRAINT
    - limiting resource
    - Limiting resource
    - LIMITING RESOURCE
  text: 'First I count the requests in the busiest minutes, the {{peak}} load.

    Then I measure how much one server can take within our goal for the slowest 1 per cent, the {{p99}} latency.

    If the load comes near this limit, I look for the one part that is full first, the {{bottleneck}}.'
  decoys:
  - average
  - lineage
  - backup
  replies:
  - piece: average
    gap: 1
    note: The average hides the busy minutes. What is the word for the highest point?
  - piece: lineage
    gap: 2
    note: That is the way of a value from its source to a report.
  - piece: backup
    gap: 3
    note: That is a copy for emergencies.
  reference_answer: Load, limit, and the narrowest point. Only then is it time to think about new parts.
  difficulty: 2
- key: justified-components-recall-1
  concept: justified-components
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: When is a new component in a design *justified*?
  options:
  - text: When it is popular and well documented
    note: That helps to choose between two parts. It does not show that you need one.
  - text: When a measured load or a correctness need asks for it
    correct: true
  - text: When the team may need it at some time in the future
    note: Then write down the sign that will tell you. Until that day, the part only costs work.
  reference_answer: The need comes first and the name of the product last.
  difficulty: 1
- key: justified-components-recall-2
  concept: justified-components
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does each additional data store cost, even if its software is free?
  options:
  - text: It makes all queries to the main database slower
    note: Often it is the other way round, since it takes work off the main database.
  - text: It takes away the role of the system of record from the database
    note: This role does not move by itself. The new store is usually a derived view.
  - text: It must be run, watched and kept in step with the source
    correct: true
  reference_answer: It also needs a recovery path, and somebody who can repair it at night.
  difficulty: 1
- key: justified-components-solve-1
  concept: justified-components
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A nightly scan reads two columns, date (4 bytes) and closing price (8 bytes), of 25 million rows. In the
    row table, each row has about 100 bytes. The disk reads 500 MB per second. How do the times for the row table
    and for a file sorted by column compare?
  options:
  - text: 5 seconds against 0.6 seconds
    correct: true
  - text: 5 seconds against 5 seconds
    note: The file has to give only 12 of the 100 bytes of each row.
  - text: 50 seconds against 6 seconds
    note: 25 million rows with 100 bytes are 2,500 MB. At 500 MB per second, how long is that?
  reference_answer: 2,500 MB ÷ 500 = 5 seconds. 25 million × 12 bytes = 300 MB, and 300 ÷ 500 = 0.6 seconds. Whether
    5 seconds are a problem depends on how many scans run at once, and on who is waiting.
  difficulty: 3
- key: justified-components-solve-2
  concept: justified-components
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: A team gives a reason for each part of its platform. Find the line whose reason does not hold and fix it.
  lines:
  - 'Main database: keeps the truth about prices and users'
  - 'Confirming follower: no confirmed price is lost if one server dies'
  - 'Second follower: protects against a wrong DELETE'
  - 'Change log: three services read each price change'
  wrong: 2
  fix: 'Backup with archived log: protects against a wrong DELETE'
  decoys:
  - 'Third follower: protects against a wrong DELETE'
  - 'Cache in memory: protects against a wrong DELETE'
  replies:
  - piece: 'Third follower: protects against a wrong DELETE'
    note: It would repeat the deletion as well, a moment after the others.
  - piece: 'Cache in memory: protects against a wrong DELETE'
    note: A cache holds some rows for a short time. Nobody can restore a table from it.
  reference_answer: A follower repeats every change, the mistakes too. Only a copy of an earlier state leads back
    to the time before the mistake.
  difficulty: 3
- key: justified-components-solve-3
  concept: justified-components
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: 20,000 people have a dashboard open. Each shows 10 of 10,000 companies. There are 5,000 price changes per
    second, spread evenly over the companies. If every change is sent to every dashboard that shows the company, 100,000
    messages per second go out. The team wants fewer. A person can read about one new number per second. What is the
    simplest change?
  options:
  - text: Send each change to all 20,000 dashboards, and let them choose
    note: That would be 5,000 × 20,000 = 100 million messages per second.
  - text: Send each dashboard one message per second with all its changes
    correct: true
  - text: Send each change only to the dashboards of the main region
    note: Users in other regions would see old prices. The need was fewer messages for everybody.
  reference_answer: 20,000 dashboards × 1 message = 20,000 messages per second, a fifth of the number before. What
    users can notice is part of the workload.
  difficulty: 3
- key: justified-components-solve-4
  concept: justified-components
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: A colleague reviews a design with nine data stores and three users.
  typed: true
  accept:
  - - Correctness
    - CORRECTNESS
    - correct results
    - Correct results
    - CORRECT RESULTS
    - correct data
    - Correct data
    - CORRECT DATA
    - being correct
    - Being correct
    - BEING CORRECT
    - right results
    - Right results
    - RIGHT RESULTS
    - safety
    - Safety
    - SAFETY
    - accuracy
    - Accuracy
    - ACCURACY
    - consistency
    - Consistency
    - CONSISTENCY
    - integrity
    - Integrity
    - INTEGRITY
    - reliability
    - Reliability
    - RELIABILITY
    - durability
    - Durability
    - DURABILITY
    - correctness guarantees
    - Correctness guarantees
    - CORRECTNESS GUARANTEES
  - - Record
    - RECORD
    - records
    - Records
    - RECORDS
    - truth
    - Truth
    - TRUTH
  - - Lag
    - LAG
    - delay
    - Delay
    - DELAY
    - latency
    - Latency
    - LATENCY
    - replication lag
    - Replication lag
    - REPLICATION LAG
    - the lag
    - The lag
    - THE LAG
    - staleness
    - Staleness
    - STALENESS
    - consumer lag
    - Consumer lag
    - CONSUMER LAG
  text: 'Each store needs a reason: a measured load or a need for {{correctness}}.

    Only one store has the last word about each fact. It is the system of {{record}}.

    Every other store is a view, and it shows how old it may be. How far it is behind is called its {{lag}}.'
  decoys:
  - decoration
  - followers
  - price
  replies:
  - piece: decoration
    gap: 1
    note: What else, apart from speed, can force you to add a part? Think of a price that must not be lost.
  - piece: followers
    gap: 2
    note: Followers repeat what another store has decided.
  - piece: price
    gap: 3
    note: The word is about time.
  reference_answer: 'With three users, the honest result of the review may be: one database and a backup.'
  difficulty: 2
- key: failure-drills-recall-1
  concept: failure-drills
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What is a *failure drill*?
  options:
  - text: Writing a report after a failure to find out who caused it
    note: A report helps afterwards. A drill comes before, at a time that you choose.
  - text: Causing a failure on purpose and comparing the result with the plan
    correct: true
  - text: Running all unit tests of the program before each release
    note: They check the code with made-up input. A drill checks the running system, and the people too.
  reference_answer: Write down first what you expect. A surprise is the most useful result.
  difficulty: 1
- key: failure-drills-recall-2
  concept: failure-drills
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Before a failure drill, a team writes down one sentence about users. What should the sentence say?
  options:
  - text: How many users have been told about the drill in advance
    note: It can be useful to tell them, but it does not show whether the design works.
  - text: Which users will be blamed if the drill does not go to plan
    note: No user causes the failure. The team does it, on purpose.
  - text: What users will see while the part is missing
    correct: true
  reference_answer: '"Prices in East are marked as old, and corrections wait" can be checked. "The system copes" cannot.'
  difficulty: 2
- key: failure-drills-solve-1
  concept: failure-drills
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A bug has filled a view with wrong rows. The team builds a new one from the database. It has 36 million
    rows, and the job writes 40,000 rows per second. Before that, it takes 10 minutes to find and fix the bug. Afterwards,
    5 minutes are needed to compare the two. How many minutes does the whole way back take?
  answer: 30
  tolerance: 0
  unit: minutes
  reference_answer: 36,000,000 ÷ 40,000 = 900 seconds, or 15 minutes. 10 + 15 + 5 = 30 minutes. If users can wait
    only 10, the team needs another plan, such as keeping the last good version of the view.
  difficulty: 2
- key: failure-drills-solve-2
  concept: failure-drills
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: An editor corrects the closing price of Cedar from 60 to 61. The page reloads and shows 60. The correction
    is in the main database, and the page was read from a follower that is 40 seconds behind. The editor types the
    correction again. Which change prevents this confusion with the least effort?
  options:
  - text: For a minute after a change, read the editor's pages from the leader
    correct: true
  - text: Make all followers confirm each write before it counts
    note: This works only if each follower has also applied the change. And then every write would wait for the slowest
      follower.
  - text: Tell the editors to type each correction twice, to be sure
    note: They would still see the old price, and now there are two changes in the log.
  reference_answer: This is the guarantee called read your own writes. Only those who have just written something
    read from the leader. All others may see a price that is 40 seconds old.
  difficulty: 3
- key: failure-drills-solve-3
  concept: failure-drills
  kind: end_check
  stage: apply
  dimension: application
  format: order
  prompt: 'A team plans a drill: it will stop the follower in region East during a quiet hour. Put the steps in order.'
  items:
  - Write down what users in East should see
  - Agree on a sign at which the drill is stopped at once
  - Stop the follower
  - Compare what users see with the expectation
  - Start the follower and wait until it has caught up
  - Repair the gaps that were found, and plan the next drill
  decoys:
  - Stop the leader as well, to save time
  replies:
  - piece: Stop the leader as well, to save time
    note: If something goes wrong, nobody knows which of the two was the cause. And now all users are affected.
  - piece: Stop the follower
    before: Agree on a sign at which the drill is stopped at once
    note: If it goes badly, you do not want to begin a discussion about when to stop.
  - piece: Agree on a sign at which the drill is stopped at once
    before: Write down what users in East should see
    note: A sign for "worse than expected" needs an expectation.
  - piece: Compare what users see with the expectation
    before: Stop the follower
    note: As long as the follower runs, there is nothing unusual to see.
  - piece: Start the follower and wait until it has caught up
    before: Compare what users see with the expectation
    note: After the restart, the effect is gone.
  - piece: Repair the gaps that were found, and plan the next drill
    before: Start the follower and wait until it has caught up
    note: First end the state that hurts users. Then there is time for repairs.
  reference_answer: Expectation, limit, failure, comparison, recovery, repair. A drill without the last step only
    shows that you were right to worry.
  difficulty: 3
- key: failure-drills-solve-4
  concept: failure-drills
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: A team tests what happens when a worker reads some events a second time.
  typed: true
  accept:
  - - Idempotent
    - IDEMPOTENT
    - idempotence
    - Idempotence
    - IDEMPOTENCE
    - an idempotent operation
    - An idempotent operation
    - AN IDEMPOTENT OPERATION
    - idempotent operation
    - Idempotent operation
    - IDEMPOTENT OPERATION
    - safe to repeat
    - Safe to repeat
    - SAFE TO REPEAT
    - repeatable
    - Repeatable
    - REPEATABLE
    - safe to retry
    - Safe to retry
    - SAFE TO RETRY
    - idempotency
    - Idempotency
    - IDEMPOTENCY
    - indempotent
    - Indempotent
    - INDEMPOTENT
  - - Highest
    - HIGHEST
    - newest
    - Newest
    - NEWEST
    - latest
    - Latest
    - LATEST
    - last
    - Last
    - LAST
    - largest
    - Largest
    - LARGEST
    - biggest
    - Biggest
    - BIGGEST
    - greatest
    - Greatest
    - GREATEST
    - maximum
    - Maximum
    - MAXIMUM
    - max
    - Max
    - MAX
    - most recent
    - Most recent
    - MOST RECENT
  - - Compares
    - COMPARES
    - checks
    - Checks
    - CHECKS
    - verifies
    - Verifies
    - VERIFIES
    - reconciles
    - Reconciles
    - RECONCILES
    - validates
    - Validates
    - VALIDATES
    - tests
    - Tests
    - TESTS
    - matches
    - Matches
    - MATCHES
    - compare
    - Compare
    - COMPARE
    - cross-checks
    - Cross-checks
    - CROSS-CHECKS
    - audits
    - Audits
    - AUDITS
  text: 'The same event may arrive twice. If a second time changes nothing, the operation is {{idempotent}}.

    For this, each event carries a number that never changes, and the table keeps the {{highest}} number that was
    used for each company.

    Once a night, a job {{compares}} the view with the source, to find mistakes that raise no alarm.'
  decoys:
  - encrypted
  - lowest
  - deletes
  replies:
  - piece: encrypted
    gap: 1
    note: This would hide the content. It would not stop a second change.
  - piece: lowest
    gap: 2
    note: With the lowest number, every later event would look new, the repeated ones too.
  - piece: deletes
    gap: 3
    note: The view is in use. How do you find out whether it is right?
  reference_answer: The first two sentences keep a known failure harmless. The third one finds those that nobody has
    thought of.
  difficulty: 3
- key: workload-first-design-connect-1
  concept: workload-first-design
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: 'A platform for market data has one PostgreSQL server, a confirming follower, a nightly column file and
    a change log. In a review, somebody asks: "Why is there no second leader in region East, so that editors there
    can write faster?" Editors make 30 corrections a day. Which answer defends the design best?'
  options:
  - text: A second leader is impossible, since PostgreSQL can have only one
    note: Tools for this exist. The question is whether the gain is worth the trouble.
  - text: 30 slow writes a day cost less than settling conflicts between two leaders
    correct: true
  - text: A second leader would lose all of the corrections made in East
    note: They would be kept. But two editors could change the same price in two regions, and somebody has to decide
      which one counts.
  reference_answer: 'A good defence names the number, the cost of the other way, and the sign at which you would think
    again: for example, if East had to go on writing while it is cut off.'
  difficulty: 4
- key: justified-components-connect-2
  concept: justified-components
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: 'A colleague defends the change log of a platform like this: "With the log, a price change reaches all views
    in the same instant." The log feeds a live view, an alarm service and an archive. What is a correct reason for
    the log?'
  options:
  - text: Each view gets every change in order and can read it again after a crash
    correct: true
  - text: Each view shows the same price at any moment, thanks to the log
    note: Each reader has its own position. One can be seconds ahead of another.
  - text: Each view can write its own corrections back into the log
    note: Then nobody would know who has the last word about a price. Corrections belong in the system of record.
  reference_answer: 'A design can be right and its reason wrong. In a defence, both count: the views are behind by
    a measured lag, and that is allowed.'
  difficulty: 3
- key: justified-components-connect-4
  concept: justified-components
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: 'A platform wants to show "companies that people like you watch". The plan: store each page view of each
    user forever, train a program each night on the clicks, and show its choice at the top. Which review finds the
    most important gaps?'
  options:
  - text: No shards for the page views, and no second leader for the clicks
    note: Nobody has counted the load yet. These are parts without a reason.
  - text: No time limit for personal data, and the program learns from its own choices
    correct: true
  - text: No nightly column file, and no confirming follower for the page views
    note: Losing a few page views would do no harm. The people behind them are the larger question.
  reference_answer: 'Capacity is one half of a review. The other half: whose data are these, how long do we need them,
    who can explain the result, and does the program create its own evidence?'
  difficulty: 4
- key: failure-drills-connect-3
  concept: failure-drills
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: 'A main database waits for one follower before it confirms a commit. The follower stops. In PostgreSQL,
    with this follower as the only one named for it, new commits now wait without end. A manager asks: "We added a
    server to be safer, and now we stand still. Why?" What is the best answer?'
  options:
  - text: The follower was set up wrongly, since a commit never has to wait
    note: 'Waiting is exactly what was ordered: no confirmation without a second copy.'
  - text: The follower must have become the leader, so there are two of them
    note: Nobody has made it a leader. It has stopped, and the old leader is waiting for it.
  - text: We chose never to lose a price over always being able to save one
    correct: true
  reference_answer: If both matter, name a second follower that can take over the job of confirming. Then one of them
    may fail. This costs one more server, and now there is a reason for it.
  difficulty: 4
- key: failure-drills-connect-5
  concept: failure-drills
  kind: end_check
  stage: connect
  dimension: synthesis
  format: order
  prompt: A worker, a view and the main database of a platform for prices were damaged in one night. The main server
    has lost its disk. A confirming follower is healthy. The live view holds wrong prices, and the worker that fills
    it has stopped. Put the recovery in order.
  items:
  - Make sure that the old main server cannot accept writes any more
  - Make the confirming follower the new leader
  - Build the live view again from the new leader
  - Start the worker at the log position that belongs to the new view
  - Compare the view with the database, and open it to users
  decoys:
  - Restore the main database from last night's backup
  replies:
  - piece: Restore the main database from last night's backup
    note: This would lose the corrections of today. The confirming follower has every one of them.
  - piece: Make the confirming follower the new leader
    before: Make sure that the old main server cannot accept writes any more
    note: If the old server comes back to life, there would be two leaders.
  - piece: Build the live view again from the new leader
    before: Make the confirming follower the new leader
    note: A view is only as good as its source. Until then, there is no leader to build from.
  - piece: Start the worker at the log position that belongs to the new view
    before: Build the live view again from the new leader
    note: The worker needs a starting state. Without it, it would go on with the wrong prices.
  - piece: Compare the view with the database, and open it to users
    before: Start the worker at the log position that belongs to the new view
    note: Changes made during the build would still be missing, and the comparison would fail.
  reference_answer: 'The order follows the data: one source, then the view, the stream and the check. Whoever knows
    which store is the system of record can work out this order without a manual.'
  difficulty: 5
- key: workload-first-design-distinguish-1
  concept: workload-first-design
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: A team writes down what a ticket shop needs. Which kind of statement is each line?
  groups:
    Load or size:
    - 800 searches per second at the peak
    - 4 GB of tickets after five years
    Speed goal:
    - The p99 of a search is below 300 ms
    - A booking is answered within 1 second
    Rule:
    - No seat is sold twice
    - A paid order is never lost
  replies:
  - piece: 800 searches per second at the peak
    note: This counts requests.
  - piece: 4 GB of tickets after five years
    note: This is an amount of data.
  - piece: The p99 of a search is below 300 ms
    note: A limit on waiting time.
  - piece: A booking is answered within 1 second
    note: A limit on waiting time.
  - piece: No seat is sold twice
    note: It must hold at any load.
  - piece: A paid order is never lost
    note: This is about correctness, not speed.
  reference_answer: Load and size say how much there is. A latency goal says how fast it must be. A rule says what
    must never be broken.
  difficulty: 3
- key: workload-first-design-transfer-1
  concept: workload-first-design
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: A school app serves 30,000 pupils. In the 10 minutes before the first lesson, each pupil opens 6 pages,
    and each page needs 5 queries. The requests are spread evenly over these minutes. How many queries per second
    must the database answer then?
  answer: 1500
  tolerance: 0
  unit: queries per second
  reference_answer: '30,000 × 6 × 5 = 900,000 queries in 600 seconds: 1,500 a second.'
  difficulty: 3
- key: justified-components-distinguish-1
  concept: justified-components
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: A team gives a reason for each part that it wants to add. Sort the reasons.
  groups:
    A measured load:
    - Scans push the p99 to 900 ms, goal 200
    - The server is 85% busy at the peak
    Correctness:
    - A confirmed price must survive a crash
    - Index and database must not drift apart
    Not justified:
    - We may have ten times the users one day
    - Large companies all run one
  replies:
  - piece: Scans push the p99 to 900 ms, goal 200
    note: A number misses its goal.
  - piece: The server is 85% busy at the peak
    note: This is measured and near the limit.
  - piece: A confirmed price must survive a crash
    note: A rule that one server cannot keep.
  - piece: Index and database must not drift apart
    note: A rule about the data being right.
  - piece: We may have ten times the users one day
    note: No number asks for it today.
  - piece: Large companies all run one
    note: Their load is not yours.
  reference_answer: A part is justified by a measured load or by a need for correctness. A guess or a fashion is
    neither.
  difficulty: 3
- key: justified-components-transfer-1
  concept: justified-components
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: choice
  prompt: A library runs on one database. It is fast, except at noon on the first of each month, when a 40 second
    statistics query makes the lending desk wait. Nobody needs the figures before the next day. What is the smallest
    change?
  options:
  - text: Split the loans over four shards
    note: The size and the load are no problem. Only one query is.
  - text: Add a second leader for the lending desk
    note: This brings write conflicts and does not move the query.
  - text: Run the statistics query at night
    correct: true
  reference_answer: Nothing is wrong with the load except its timing. Moving the query needs no new part.
  difficulty: 3
- key: failure-drills-distinguish-1
  concept: failure-drills
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: choice
  prompt: A team already compares its view with the database every night. Which question can only a failure drill
    answer before a real failure does?
  options:
  - text: Are three companies missing from the view?
    note: The nightly comparison counts the rows and finds this.
  - text: Do new commits wait when the follower stops?
    correct: true
  - text: Does a price in the view differ from the source?
    note: Comparing samples finds this.
  reference_answer: A comparison finds wrong data that is there now. A drill shows how the system behaves when a
    part is missing.
  difficulty: 3
- key: failure-drills-transfer-1
  concept: failure-drills
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: In a drill, a parcel tracking worker is stopped for 90 seconds while 5,000 scans per second keep arriving
    in the log. Restarted, it handles 8,000 per second. New scans still arrive. How many seconds does it need to
    catch up?
  answer: 150
  tolerance: 0
  unit: seconds
  reference_answer: '450,000 scans wait. The backlog shrinks by 8,000 - 5,000 = 3,000 a second: 150 seconds.'
  difficulty: 3
---

## First count the journeys {#workload-first-design}
<!-- locator: Idea 1 -->
<!-- concept: workload-first-design -->
<!-- level: beginner -->

A small town wants better transport. The council meets. One member wants a tram. Another wants a bridge. A third has seen a cable car on holiday.

Then somebody hangs a map on the wall and says: "Let us first write down who travels where, and when."

For a week, people count.

- Every morning at seven, 300 workers go to the mill, all in the same half hour.
- During the day, a few people go to the shops.
- Once a month, a long train of lorries brings wood.

Now the talk is different. The mill needs buses at seven. The wood can come at night. Nobody needs a cable car.

It is the same with a data platform. The journeys are the **reads and writes**. Together they are the **workload**. For each one, you want to know:

- How many are there, above all in the busiest minutes?
- How much data does each one move?
- Who is waiting for it, and for how long?

Only then do you choose what to build.

<!-- level: intermediate -->

The town becomes a platform for market data. Its needs are turned into numbers.

**Data.** 10,000 companies × 250 trading days × 10 years = 25 million closing prices. Assume 100 bytes a row: that is 2.5 GB. Assume 50 KB for each of 400,000 earnings reports: that is 20 GB.

**Page views.** 216,000 users a day × 20 pages × 2 queries ÷ 86,400 seconds = 100 queries per second. The peak is 10 times higher: 1,000.

**Capacity.** In a load test, one server answers 4,000 such queries per second and keeps the [p99](concept:tail-latency) below the goal of 200 ms. So it is 25 per cent busy at the peak.

**Kinds of work.** Page views are [operational](concept:operational-workloads). Averages over ten years are [analytical](concept:analytical-workloads). Live prices are [streams](concept:event-streams), with up to 5,000 changes per second.

**The first design** is one PostgreSQL database with a [backup](concept:view-recovery-paths). Tables for companies, prices and reports [refer to each other](concept:relational-and-document-models) by number, and each fact stands [once](concept:normalisation). The index on [(company, date)](concept:multicolumn-index-order) answers most pages.

It has no cache, no shards and no log. The numbers do not ask for them yet.

<!-- level: advanced -->

**Correctness is a requirement, too.** Write down rules beside the numbers: a confirmed correction is never lost, one price per company and day, amounts are exact decimals. Rules like these need [transactions](concept:acid-properties), care with [lost updates](concept:lost-updates) and unique keys at any size.

**Capacity comes from a test.** Our 4,000 queries per second are an assumption of this lesson. Yours depends on queries, indexes and machine. Near full load, [queues](concept:queueing-under-load) grow fast, so plan for a [bottleneck](concept:finding-the-bottleneck) well before 100 per cent.

**Rough numbers are enough.** Whether a row has 80 or 120 bytes, 25 million of them fit on one server. 

**Who runs it?** A [managed service](concept:managed-services) takes over backups and updates. The team keeps the schema, the queries and the restore test.

**Leave a way to change.** Give [events and tables](concept:schema-evolution) room for new fields. [Evolvability](concept:evolvability) is worth more than capacity for a load that may never come.

**What is contested.** Some teams build for ten times the load from the start. That pays if growth is certain and a later move is very costly. Write down which of the two you know, and which you guess.


## Each new line has to earn its place {#justified-components}
<!-- locator: Idea 2 -->
<!-- concept: justified-components -->
<!-- level: beginner -->

The town has one bus. It works well for a year. Then things change, one after the other.

The mill opens a second hall, and 80 more people want to ride at seven. So the town buys **a second bus**. It can also take over if the first one breaks down.

The lorries with wood block the main street at noon. So they get **their own road** around the town.

The clinic needs medicine within ten minutes, at any hour. A bus cannot do that. So there is **a motorbike**.

Every time, the council asks the same two questions. Which journey does not work today? What is the smallest thing that repairs it?

The cable car comes up again each year. No journey needs it, so it is not built. It would have to be oiled and guarded, too.

In a data platform, buses and roads are databases, copies, logs and views. Each one needs a sentence that begins with: "Without it, ..."

<!-- level: intermediate -->

The platform starts with one database. Each new part answers one need.

| need, with its number | smallest part that is enough |
|---|---|
| A confirmed price survives the loss of a server | a [confirming follower](concept:synchronous-replication) |
| Scans push the p99 to 900 ms, goal 200 | a [nightly](concept:batch-processing) [column file](concept:column-oriented-storage), 0.3 GB to read and not 2.5 |
| 20,000 dashboards want live prices | a [change log](concept:append-only-event-logs) and a live view that [pushes](concept:asynchronous-messaging) |
| Region East wants fast pages | a [follower](concept:leader-replication) in East, for reading |

The database takes the live prices in batches. The log is fed by [change data capture](concept:change-data-capture), so there is no [dual write](concept:dual-write-problem). Its partitions follow the company number. This keeps the order for each company.

**Left out, with the sign to think again:**

- [Shards](concept:partitioning) and their [routing](concept:shard-request-routing): when the server is 60 per cent busy at the peak.
- A search engine: when the [text search](concept:full-text-search-index) in PostgreSQL is too slow or too simple.
- A [second leader](concept:write-conflicts): when East must write while it is cut off.

<!-- level: advanced -->

**Each part takes something, too.** The confirming follower makes each commit wait for a second disk. The log brings a [lag](concept:replication-lag). Every store needs [people who run it](concept:operability).

**Why not scan on the follower?** It would save the column file. But in PostgreSQL, a long query on a standby can clash with incoming changes. Then the query is cancelled, or the standby falls behind and is not ready for a failover.

**Can one database take the live prices?** 5,000 small rows per second, in batches, may well fit. Measure it. If they do not fit, the price feed writes to the log first, and the database reads from it. The log then has the last word about live prices. Its readers need every change in order, and [again after a crash](concept:stream-checkpoints).

**Skew.** One famous company can fill a partition: a [hot spot](concept:hot-spots).

**Avoid a wide transaction.** [Two-phase commit](concept:two-phase-commit) over all stores would make the slowest one decide. Here, one database commits, and the views [follow later](concept:avoiding-distributed-transactions).

**Leases.** Only one job may write the nightly file. A [fencing token](concept:fencing-tokens) keeps out a worker that wakes up late.


## Close the bridge on a quiet Sunday {#failure-drills}
<!-- locator: Idea 3 -->
<!-- concept: failure-drills -->
<!-- level: beginner -->

The town has a bridge and a plan for the day on which it is closed. The plan says: "All traffic takes the old road by the mill." Everybody has signed it.

On a quiet Sunday, the council closes the bridge for two hours, on purpose.

It is a surprise. The sign to the old road is hidden behind a tree. The bus is too high for the railway arch on the old road. And the driver of the motorbike has never heard of the plan.

None of this was in the plan. Nobody was hurt, since it was Sunday and the bridge could be opened again within a minute. By Monday, the tree is cut and the bus has another way.

For a data platform, this is a **failure drill**:

- Choose one failure, such as a follower that stands still.
- Write down what users should see.
- Cause the failure at a quiet time, with a quick way back.
- Compare.

A plan that nobody has tried is a guess.

<!-- level: intermediate -->

The platform now closes its own bridges. Four drills:

| failure | what users see | what makes it work |
|---|---|---|
| The follower is 40 s behind | editors see their own change, others an older price | [read your own writes](concept:read-your-own-writes) |
| The live worker replays 50 events | no price goes back, no share counts twice | version for each company, [checkpoint](concept:effectively-once-results) |
| East is cut off | old prices with "as of 18:05", corrections wait | [a rule for each operation](concept:coordination-by-operation) |
| The nightly file is corrupt | yesterday's file, marked as such | rebuild from the source |

Count the way back: 25 million rows at 50,000 per second take 500 seconds, a little over 8 minutes.

**The rule behind all four:** the main database decides, and each view carries a version, since [clocks](concept:unreliable-clocks) can disagree. So a view can say how old it is, ignore what it already knows, and be [built again](concept:rebuilding-derived-data).

Some mistakes give **no error message**. To find them, compare counts and samples each night. And test whether a [timeout](concept:choosing-timeouts) declares a slow server dead.

<!-- level: advanced -->

**Failures come together.** A full disk stops the database, the log and the views in one moment. Tests of single parts miss such [correlated faults](concept:correlated-faults).

**Failover is the hardest drill.** The [new leader](concept:leader-failover) must have all confirmed writes, and the old one must not write any more. If a program chooses the leader, it needs a [majority](concept:consensus), or a cut line gives two leaders.

**Waiting is a decision.** In PostgreSQL, commits can wait without end if the only named synchronous standby stops. Name a second one that takes over.

**After the failure.** Thousands of clients try again at once. They need growing pauses and a [key per request](concept:deduplication-keys).

**What a drill cannot prove.** One failure went well once. That does not rule out a wrong [history of reads](concept:checking-a-history) or [write skew](concept:write-skew).

**Where the picture breaks down:** a closed bridge can be seen from far away, and drivers look for another road. A wrong price looks just like a right one, and programs go on using it. So a data platform needs checks that look for silent mistakes, and a named person who may [explain and correct](concept:accountable-data-systems) a result.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- Designing Data-Intensive Applications: all parts meet here, above all those on choosing trade-offs and on putting systems together.
- [Service level objectives](https://sre.google/sre-book/service-level-objectives/) in the book on site reliability by Google: how to turn "fast" and "available" into numbers.
- [PostgreSQL: log-shipping standby servers](https://www.postgresql.org/docs/current/warm-standby.html): what a confirming follower guarantees, and when commits wait.
- [Principles of chaos engineering](https://principlesofchaos.org/): a short text on testing a running system with failures.
