---
slug: one-sale-or-a-year
title: One sale or a whole year
objectives:
- Tell an operational workload from an analytical one
- Explain which storage layout fits which workload
- Trace a nightly load and say what it can miss
concepts:
- operational-workloads
- analytical-workloads
- data-warehouse-loading
exercises:
- key: operational-workloads-do-1
  concept: operational-workloads
  kind: check
  dimension: comprehension
  format: choice
  prompt: A shop used to sell 5,000 products. Now it sells 50,000. Ben buys one lamp, as last year, and the cashier
    scans its label. How many prices does the cashier need for this sale?
  options:
  - text: One, the price of this lamp
    correct: true
  - text: Ten times as many as last year
    note: There are ten times as many products, but Ben still buys one lamp. The other 49,999 prices play no part.
  - text: The prices of all lamps, to compare them
    note: The label leads straight to this lamp. What other lamps cost does not change what Ben pays.
  reference_answer: A small request stays small when the shop grows, because it touches only what one customer needs.
  difficulty: 1
- key: operational-workloads-do-2
  concept: operational-workloads
  kind: check
  dimension: application
  format: blanks
  prompt: A shop has 5,001 products. Ana buys one lamp, product 7. There are 3 in stock. Finish the trace.
  text: |-
    The database reads one row of `products`: product {{7}}.
    It writes one new row in {{orders}}.
    It changes the stock to {{2}}.
    The other 5,000 products are {{not read}}.
  decoys:
  - '3'
  - products
  - read one by one
  replies:
  - piece: '3'
    gap: 3
    note: 3 was the stock before the sale. Ana takes one lamp.
  - piece: products
    gap: 2
    note: No product is added. What is new is the order.
  - piece: read one by one
    gap: 4
    note: The key leads the database to product 7. It does not have to pass the others.
  reference_answer: Two rows are touched. That stays true if the shop grows to 50,000 products.
  difficulty: 2
- key: operational-workloads-do-3
  concept: operational-workloads
  kind: check
  dimension: application
  format: blanks
  prompt: One lamp is sold. It is product 7. Finish the statement that lowers its stock by one.
  code: true
  text: |-
    UPDATE {{products}}
    SET stock = {{stock - 1}}
    WHERE {{id = 7}};
  decoys:
  - orders
  - '-1'
  - stock > 0
  replies:
  - piece: orders
    gap: 1
    note: The table `orders` has no column `stock`, so the database stops with an error.
  - piece: '-1'
    gap: 2
    note: That sets the stock to minus one. You want one less than it was.
  - piece: stock > 0
    gap: 3
    note: That is true for every product in stock. One lamp is sold, and the whole shop loses one of each.
  reference_answer: 'The key `id` picks one row. This is typical for operational work: small, by key, and it changes
    the current state.'
  difficulty: 3
- key: operational-workloads-do-4
  concept: operational-workloads
  kind: check
  dimension: comprehension
  format: choice
  prompt: A shop has 5,000 checkouts per minute. At noon a manager wants to run a report over five years of orders
    on the same database. What is the risk?
  options:
  - text: The report changes the stock of some products
    note: It only reads. No row is changed.
  - text: The report fails, because orders are being written
    note: A database can read while others write. The report will finish, sooner or later.
  - text: The long read slows down the checkouts
    correct: true
  reference_answer: Both use the same disk, memory and processors. The report wants all of it for minutes, and the
    checkouts need a little, at once.
  difficulty: 2
- key: analytical-workloads-do-1
  concept: analytical-workloads
  kind: check
  dimension: comprehension
  format: choice
  prompt: A shop has 10,000 receipts from one year. For which question do you have to read something on every one
    of them?
  options:
  - text: What did Dana buy on 3 May?
    note: Only the receipts of one day matter, and of these only the one for Dana.
  - text: On which weekday do we sell the most?
    correct: true
  - text: Was receipt 812 paid by card or in cash?
    note: The number leads to one receipt. The other 9,999 can stay in the box.
  reference_answer: You need two things from each receipt, the date and the amount, but from all 10,000. This is work
    for the accountant, not for the cashier.
  difficulty: 1
- key: analytical-workloads-do-2
  concept: analytical-workloads
  kind: check
  dimension: application
  format: blanks
  prompt: A table has 3 million orders, and each row takes 200 bytes. A query needs only the month and the amount,
    8 bytes each. Work out how much it reads. (1 MB is a million bytes.)
  text: |-
    Whole rows: 3 million × 200 bytes = {{600 MB}}
    One order, the two fields only: {{16 bytes}}
    All orders, the two fields only: {{48 MB}}
  decoys:
  - 60 MB
  - 8 bytes
  - 24 MB
  replies:
  - piece: 60 MB
    gap: 1
    note: 3 × 200 is 600, so there is a zero missing.
  - piece: 8 bytes
    gap: 2
    note: That is one field. The query needs two.
  - piece: 24 MB
    gap: 3
    note: That is one field of all orders. The query needs month and amount.
  reference_answer: The query needs 8% of the data. A store that keeps each column together can read those 48 MB and
    skip the rest.
  difficulty: 2
- key: analytical-workloads-do-3
  concept: analytical-workloads
  kind: check
  dimension: application
  format: blanks
  prompt: The table `orders` has the columns `customer`, `month`, `amount` and `status`. Some orders are cancelled.
    Return the revenue from paid orders for each month.
  code: true
  text: |-
    SELECT month, {{SUM(amount)}} AS revenue
    FROM orders
    WHERE {{status = 'paid'}}
    GROUP BY {{month}}
    ORDER BY month;
  decoys:
  - COUNT(*)
  - amount > 0
  - customer
  replies:
  - piece: COUNT(*)
    gap: 1
    note: That counts the orders. Two orders of 30 and 20 dollars would give 2, not 50.
  - piece: amount > 0
    gap: 2
    note: A cancelled order still has its amount in the table, so it would count as revenue.
  - piece: customer
    gap: 3
    note: That makes one group for each customer, with their orders from all months added up.
  reference_answer: The query reads every order but returns one row for each month. That is the typical shape of an
    analytical query.
  difficulty: 3
- key: analytical-workloads-do-4
  concept: analytical-workloads
  kind: check
  dimension: comprehension
  format: choice
  prompt: A small shop has 2,000 orders in its database. Somebody wants a separate analytical database for the monthly
    report. What do you say?
  options:
  - text: 'Not yet: the shop database reads 2,000 rows in milliseconds'
    correct: true
  - text: 'Yes: reports must never run on an operational database'
    note: The rule is about load. A query over 2,000 rows disturbs nobody.
  - text: 'Yes: only a column store can add up sums by month'
    note: Any SQL database can do it. A column store does it faster when there are very many rows.
  reference_answer: A second system has to be paid for, loaded and watched. Add it when reports disturb the checkouts,
    not before.
  difficulty: 2
- key: data-warehouse-loading-do-1
  concept: data-warehouse-loading
  kind: check
  dimension: comprehension
  format: choice
  prompt: Every evening, copies of the day's receipts are carried from the till to the office. It is Wednesday, 12
    o'clock. Which question can the office NOT answer from its copies?
  options:
  - text: How many lamps did we sell last month?
    note: The receipts of last month were all carried over, evening by evening. They lie in the office.
  - text: On which day of last week did we sell the most?
    note: The copies of last week have all arrived. The office can compare the days.
  - text: How many lamps have we sold since this morning?
    correct: true
  reference_answer: The receipts of Wednesday are still at the till and come in the evening. For questions about longer
    times, this small delay does not matter.
  difficulty: 1
- key: data-warehouse-loading-do-2
  concept: data-warehouse-loading
  kind: check
  dimension: application
  format: blanks
  prompt: A job copies orders into the warehouse every night at 23:00. It takes the orders whose `changed_at` is later
    than the start of the last load. Order 101 changed on Mon 10:00, order 102 on Mon 23:30, order 103 on Tue 09:00.
    Finish the trace for Tuesday night.
  text: |-
    The last load started on {{Mon 23:00}}.
    Tonight the job copies {{102 and 103}}.
    Order 104 is placed on Wed 08:00. The warehouse gets it on {{Wed 23:00}}.
  decoys:
  - 101, 102 and 103
  - Tue 23:00
  - Wed 08:00
  replies:
  - piece: 101, 102 and 103
    gap: 2
    note: Order 101 changed before the last load started, so it was copied on Monday.
  - piece: Tue 23:00
    gap: 1
    note: That is tonight's load. The question is when the one before it started.
  - piece: Wed 08:00
    gap: 3
    note: That is when the shop gets it. The warehouse has to wait for the next load.
  reference_answer: The job copies what changed since the last start. Between two loads the warehouse is behind.
  difficulty: 2
- key: data-warehouse-loading-do-3
  concept: data-warehouse-loading
  kind: check
  dimension: application
  format: order
  prompt: A nightly job copies orders in several currencies into the warehouse. Put its steps in order. Two pieces
    are mistakes. Leave them out.
  items:
  - Read the orders changed since the last mark
  - Convert each amount into dollars
  - Write the converted rows into the warehouse
  - Move the mark to the start time of this load
  decoys:
  - Delete the copied orders from the shop
  - Set the mark back to the very first order
  replies:
  - piece: Delete the copied orders from the shop
    note: The shop is the system of record. Customers still want to see their orders.
  - piece: Set the mark back to the very first order
    note: Then the next load copies everything again, every night.
  - piece: Move the mark to the start time of this load
    before: Write the converted rows into the warehouse
    note: If the writing fails now, the mark has already moved on. The next load skips these rows for ever.
  - piece: Write the converted rows into the warehouse
    before: Convert each amount into dollars
    note: Then rows in euros and in dollars stand side by side, and the sums are wrong.
  - piece: Convert each amount into dollars
    before: Read the orders changed since the last mark
    note: There are no amounts to convert before the rows are read.
  reference_answer: Extract, transform, load. The mark moves last, so a job that fails can simply start again.
  difficulty: 3
- key: data-warehouse-loading-do-4
  concept: data-warehouse-loading
  kind: check
  dimension: comprehension
  format: choice
  prompt: A nightly job copies each order whose `changed_at` is later than the last load. On Tuesday, order 102 is
    deleted from the shop database. What does the warehouse show on Wednesday?
  options:
  - text: Order 102 has disappeared there too, after the load
    note: For that the job would have to notice the deletion. It only sees rows that exist.
  - text: Order 102 is still there, just as before
    correct: true
  - text: The load has stopped with an error
    note: A missing row causes no error. The job does not know that it was ever there.
  reference_answer: A deleted row has no `changed_at` any more, so the job never sees it. Mark orders as cancelled,
    or read the log of changes.
  difficulty: 3
- key: operational-workloads-recall-1
  concept: operational-workloads
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Which of these is typical for an operational workload?
  options:
  - text: Adding up one column over millions of rows
    note: That is one large question over all the data, as in a yearly report.
  - text: Reading or changing a few rows, found by a key
    correct: true
  - text: Copying each table to another place every night
    note: That is a load job. It feeds another system and serves no customer.
  reference_answer: Each request is small. There are many of them, and each needs a quick answer.
  difficulty: 1
- key: operational-workloads-recall-2
  concept: operational-workloads
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: A database has to serve checkouts. Which measure matters most?
  options:
  - text: The response time of each small request
    correct: true
  - text: The number of rows it can scan per second
    note: A checkout does not scan. This number matters for reports over all orders.
  - text: The number of questions it can answer unprepared
    note: The queries of a checkout are known in advance. They are in the code.
  reference_answer: A customer waits for each one. Fast scans do not help a request that needs two rows.
  difficulty: 1
- key: operational-workloads-solve-1
  concept: operational-workloads
  kind: end_check
  stage: apply
  dimension: application
  format: sort
  prompt: A clinic runs these requests. Which are operational, and which are analytical?
  groups:
    Operational:
    - Show Dana's next appointment
    - Save the blood pressure Ben has today
    - Cancel appointment 881
    Analytical:
    - Average waiting time in each month
    - The weekday with the most cancellations
    - Share of patients over 60 in each district
  replies:
  - piece: Show Dana's next appointment
    note: One patient, one row, and somebody is waiting for it.
  - piece: Save the blood pressure Ben has today
    note: One new row for one patient.
  - piece: Cancel appointment 881
    note: One row, found by its number, is changed.
  - piece: Average waiting time in each month
    note: This reads every visit and returns a few numbers.
  - piece: The weekday with the most cancellations
    note: All appointments have to be counted.
  - piece: Share of patients over 60 in each district
    note: This reads one or two fields of every patient.
  reference_answer: 'Ask how many rows are read, and what comes back: a few records, or a summary of very many.'
  difficulty: 2
- key: operational-workloads-solve-2
  concept: operational-workloads
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A page shows a customer their latest order. It takes 3 seconds, because the database reads all 2 million
    orders to find it. What fits this workload?
  options:
  - text: Move the orders into a data warehouse
    note: A warehouse is made for reading everything. This request needs one row, and it must be up to date.
  - text: Compute the answer in a nightly report
    note: Then an order from this morning is missing, and customers look for exactly that one.
  - text: Add an index on the customer and the date
    correct: true
  reference_answer: With the index the database goes straight to the newest order of this customer. A few rows are
    read in place of 2 million.
  difficulty: 2
- key: operational-workloads-solve-3
  concept: operational-workloads
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: A taxi app stores one row for each trip. Riders ask "where is my driver?" 9,000 times per second. Each request
    reads one row, found by its trip number. Once a month, planners ask for the average trip length in each city over
    the last year. Type the missing words.
  typed: true
  accept:
  - - Operational
    - OLTP
    - oltp
    - transactional
    - Transactional
    - transaction processing
    - Transaction processing
    - online transaction processing
    - Online transaction processing
    - operation
    - Operation
  - - Analytical
    - OLAP
    - olap
    - analytic
    - Analytic
    - analytics
    - Analytics
    - analysis
    - Analysis
    - online analytical processing
    - Online analytical processing
  - - one
    - One
    - a single
    - A single
    - one single
    - One single
  text: |-
    The requests of the riders are an {{operational}} workload.
    The question of the planners is an {{analytical}} workload.
    For one rider, the database reads {{1}} row.
  decoys:
  - 9,000
  replies:
  - piece: 9,000
    gap: 3
    note: That is the number of requests per second. Each one of them needs a single trip.
  reference_answer: Many small requests by key against one large question over all trips. They need different storage.
  difficulty: 2
- key: analytical-workloads-recall-1
  concept: analytical-workloads
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does a typical analytical query look like?
  options:
  - text: It changes one row and returns nothing
    note: That is a small write, as in a checkout.
  - text: It finds one row by key and returns all of it
    note: That is a lookup, as on a page for one order.
  - text: It reads very many rows and returns a summary
    correct: true
  reference_answer: Think of sums, averages and counts over a long period. Few columns, very many rows, a short answer.
  difficulty: 1
- key: analytical-workloads-recall-2
  concept: analytical-workloads
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Why do many analytical databases keep the values of each column together?
  options:
  - text: One new row can then be written in one place
    note: 'It is the other way round: a new row has to be split over all the columns.'
  - text: A query needs only a few columns of very many rows
    correct: true
  - text: Whole records can then be read more quickly
    note: A whole record has to be collected from every column, so that gets slower.
  reference_answer: The query reads the columns it needs and leaves the others on the disk.
  difficulty: 1
- key: analytical-workloads-solve-1
  concept: analytical-workloads
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A table holds 500 million sensor readings. Each row takes 100 bytes. A query needs two columns of 4 bytes
    each. The store keeps each column together, without compression. How many GB does the query read? (1 GB is a thousand
    million bytes.)
  answer: 4
  tolerance: 0.01
  unit: GB
  reference_answer: 500 million × 8 bytes = 4,000 million bytes = 4 GB. Whole rows would be 50 GB.
  difficulty: 2
- key: analytical-workloads-solve-2
  concept: analytical-workloads
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: The query should return how many of each product were sold in March 2026. The table `sales` has the columns
    `product`, `quantity` and `day`, and days look like `'2026-03-14'`. The result is far too small. Find the line
    to fix.
  code: true
  lines:
  - SELECT product, SUM(quantity) AS sold
  - FROM sales
  - WHERE day = '2026-03-01'
  - GROUP BY product
  - ORDER BY sold DESC;
  wrong: 2
  fix: WHERE day >= '2026-03-01' AND day < '2026-04-01'
  decoys:
  - WHERE day >= '2026-03-01'
  - WHERE day = '2026-03'
  replies:
  - piece: WHERE day >= '2026-03-01'
    note: That has a beginning but no end, so sales from April and later are counted too.
  - piece: WHERE day = '2026-03'
    note: No day is stored as `'2026-03'`, so no row matches and the result is empty.
  reference_answer: The old line reads one day. An analytical query usually covers a range, so give it a start and
    an end.
  difficulty: 3
- key: analytical-workloads-solve-3
  concept: analytical-workloads
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: The same table of orders gets two queries. Query A shows all fields of order 5512. Query B returns the average
    amount of all orders. Which layout helps which query?
  options:
  - text: Rows together are better for both A and B
    note: For B the database then reads names and addresses too, only to skip them.
  - text: Rows together help A, columns together help B
    correct: true
  - text: Columns together are better for both A and B
    note: For A the database then has to collect the order from every single column.
  reference_answer: A wants one record in full, B wants one field of all records. No single layout is best for both.
  difficulty: 2
- key: data-warehouse-loading-recall-1
  concept: data-warehouse-loading
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Why do companies copy operational data into a separate warehouse?
  options:
  - text: So that heavy queries do not slow down the customers
    correct: true
  - text: So that the warehouse becomes the system of record
    note: New orders are still written in the shop first. The warehouse is derived data.
  - text: So that reports see each new order a little sooner
    note: They see it later, after the next load.
  reference_answer: It also brings data from several systems into one place. The price is a copy that is behind.
  difficulty: 1
- key: data-warehouse-loading-recall-2
  concept: data-warehouse-loading
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What is different in ELT, compared with ETL?
  options:
  - text: Nothing is transformed, so reports use raw data
    note: The T is still there. It has only moved to the end.
  - text: The data goes back to the shop after the transform
    note: Both bring data in one direction, from the shop to the warehouse.
  - text: Raw data is loaded first and transformed in the warehouse
    correct: true
  reference_answer: Because the raw rows stay in the warehouse, a transform can be corrected and run again.
  difficulty: 1
- key: data-warehouse-loading-solve-1
  concept: data-warehouse-loading
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: A gym stores its check-ins in a database at the front desk. Every night at 02:00 a job copies them into
    a warehouse. On Friday at 17:00 a manager runs a report on the warehouse. Type the missing parts.
  typed: true
  accept:
  - - System of record
    - source of truth
    - Source of truth
    - the system of record
    - The system of record
    - the source of truth
    - The source of truth
    - source
    - Source
    - source of record
    - Source of record
  - - '2:00'
    - '02.00'
    - 2 am
    - 2am
    - 2 a.m.
    - 02:00 am
  - - fifteen
    - Fifteen
    - 15 hours
  text: |-
    New check-ins are written first at the front desk, so that database is the {{system of record}}.
    The report knows all check-ins up to Friday, {{02:00}}.
    The report misses the check-ins of the last {{15}} hours.
  decoys:
  - '17:00'
  - '24'
  replies:
  - piece: '17:00'
    gap: 2
    note: That is when the report runs. The data in the warehouse is from the last load.
  - piece: '24'
    gap: 3
    note: 24 hours lie between two loads. Since the last one, less time has passed.
  reference_answer: From 02:00 to 17:00 is 15 hours. Reports for yesterday are fine, and reports for "right now" are
    not.
  difficulty: 2
- key: data-warehouse-loading-solve-2
  concept: data-warehouse-loading
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A payment service wants to stop a card that is used more than five times in ten minutes. It must decide
    during the payment. The nightly warehouse holds all payments. Should the check query the warehouse?
  options:
  - text: Yes, because it holds the complete history
    note: It holds the history up to last night. The five payments of the last ten minutes are not in it.
  - text: No, because the latest payments are not in it yet
    correct: true
  - text: Yes, if the load is moved from night to noon
    note: Then the check works for a few minutes after noon. A card can be stolen at any time.
  reference_answer: The question is about the last ten minutes, for one card. That is an operational request and needs
    current data.
  difficulty: 2
- key: data-warehouse-loading-solve-3
  concept: data-warehouse-loading
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: A load begins at 23:00 and takes 40 minutes. Orders that change while it is running sometimes never reach
    the warehouse. Find the step to fix.
  lines:
  - Read all orders whose `changed_at` is later than the mark.
  - Convert the amounts into dollars.
  - Write the rows into the warehouse, one row for each order number.
  - Set the mark to 23:40, when the load has ended.
  wrong: 3
  fix: Set the mark to 23:00, when the load began.
  decoys:
  - Set the mark to 00:00, when the next day begins.
  - Set the mark to 23:20, the middle of the load.
  replies:
  - piece: Set the mark to 00:00, when the next day begins.
    note: Then an order from 23:50 is later than this load and earlier than the mark. It is lost too.
  - piece: Set the mark to 23:20, the middle of the load.
    note: An order that changes at 23:10, after it was read, is still skipped by the next load.
  reference_answer: An order that changes at 23:15 may be missed by this load. With the mark at 23:00, the next load
    reads it. Some rows are copied twice, which does no harm when each order number has one row.
  difficulty: 3
- key: data-warehouse-loading-connect-1
  concept: data-warehouse-loading
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: A warehouse is loaded with ELT, so it keeps the raw orders. Today somebody notices that the step that converts
    euros into dollars used a wrong rate for all of March. How do you repair the March report?
  options:
  - text: Multiply the wrong totals by a correction factor
    note: The totals mix orders in euros and dollars. One factor would change the dollar orders too.
  - text: Correct the amounts of March in the shop database
    note: The amounts in the shop were right. The mistake was made later, in the warehouse.
  - text: Correct the step and run it again over the raw orders
    correct: true
  reference_answer: The converted table is derived data. Its source, the raw rows, is still there, so it can be rebuilt.
  difficulty: 3
- key: operational-workloads-distinguish-1
  concept: operational-workloads
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: A library has an index on every key. Sort these requests by the work they need, not by how short the answer
    is.
  groups:
    Operational:
    - Add up the late fees on Ana's own account
    - Show the last 20 loans of one member
    - Count the 6 books that Ben has out now
    Analytical:
    - 'One number: the average length of all loans'
    - The one month with the most loans ever
    - Which members never borrowed anything
  replies:
  - piece: Add up the late fees on Ana's own account
    note: It reads the few rows of one member.
  - piece: Show the last 20 loans of one member
    note: The member id leads straight to them.
  - piece: Count the 6 books that Ben has out now
    note: A few rows, found by Ben's id.
  - piece: 'One number: the average length of all loans'
    note: The answer is tiny, but every loan is read.
  - piece: The one month with the most loans ever
    note: Every loan has to be counted.
  - piece: Which members never borrowed anything
    note: All members must be checked against all loans.
  reference_answer: Count the rows that must be read. A sum over one loan slip is operational. A single number about every
    loan is analytical.
  difficulty: 3
- key: operational-workloads-transfer-1
  concept: operational-workloads
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: A stadium gate scans 90 tickets a second and finds each ticket row by its key, with an index. Next season the
    table of tickets grows from 20,000 to 80,000 rows. How many ticket rows does the gate then read each second?
  answer: 90
  tolerance: 0
  unit: rows
  reference_answer: Each scan still reads one row, so 90 a second. A lookup by key does not grow with the table in the
    way a full read does.
  difficulty: 3
- key: analytical-workloads-distinguish-1
  concept: analytical-workloads
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: fix
  prompt: A school labels its requests as operational or analytical. One label is wrong. Find it and fix it.
  lines:
  - 'Show Ana her timetable: operational.'
  - 'Enrol Ben in one course: operational.'
  - 'Average grade per course over ten years: operational.'
  - 'Dropout rate for each year since 2015: analytical.'
  wrong: 2
  fix: 'Average grade per course over ten years: analytical.'
  decoys:
  - 'Average grade per course over ten years: a single write.'
  - 'Average grade per course over ten years: a key lookup.'
  replies:
  - piece: 'Average grade per course over ten years: a single write.'
    note: Nothing is written. The request only reads.
  - piece: 'Average grade per course over ten years: a key lookup.'
    note: A key leads to a few rows. This request needs nearly all grades.
  reference_answer: The number of rows read decides. An average returns little, but it reads ten years of grades.
  difficulty: 3
- key: analytical-workloads-transfer-1
  concept: analytical-workloads
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: A delivery firm has 40 million parcel rows of 250 bytes. A report needs depot, weight and day, 4 bytes each.
    A column store without compression reads 400 MB a second. How many seconds does the reading take? (1 MB is a million
    bytes.)
  answer: 1.2
  tolerance: 0.01
  unit: seconds
  reference_answer: 40 million × 12 bytes = 480 MB, and 480 ÷ 400 = 1.2 seconds. Reading whole rows, 10,000 MB, would
    take 25 seconds.
  difficulty: 3
- key: data-warehouse-loading-distinguish-1
  concept: data-warehouse-loading
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: blanks
  prompt: 'A shop has three copies of its data: a standby that follows every write within a second, a warehouse loaded
    each night, and nightly backups kept for a month. Which one serves each need?'
  text: |-
    The main server dies at noon and sales must go on: {{the standby}}.
    A report over five years of sales and staff hours: {{the warehouse}}.
    A table was emptied by mistake an hour ago: {{a backup}}.
  decoys:
  - the main database
  - a search index
  replies:
  - piece: the standby
    gap: 3
    note: The standby repeated the mistake within a second.
  - piece: the warehouse
    gap: 1
    note: It is up to a day behind and is not built to take orders.
  - piece: the standby
    gap: 2
    note: It holds only the shop's own tables, and a long report would load the spare.
  reference_answer: A standby is current and takes over. A warehouse brings systems together for reports. A backup keeps
    an older state.
  difficulty: 3
- key: data-warehouse-loading-transfer-1
  concept: data-warehouse-loading
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: fix
  prompt: A sports hall copies bookings to its warehouse every night. A cancelled booking keeps its row, and every change
    sets `changed_at`. The warehouse never learns of cancellations. Find the step to fix.
  lines:
  - Read the bookings with an id above the highest one copied.
  - Turn each price into dollars.
  - Write the rows by booking id, replacing old ones.
  - Note how far this load has read.
  wrong: 0
  fix: Read the bookings changed since the last load began.
  decoys:
  - Read the bookings with an id above the highest one, twice.
  - Read the bookings made since the last load began.
  replies:
  - piece: Read the bookings with an id above the highest one, twice.
    note: Reading twice finds the same new ids. The cancelled booking has an old one.
  - piece: Read the bookings made since the last load began.
    note: A booking made last month and cancelled today was not made since then.
  reference_answer: A cancellation changes an old row, so its id is not new. Only a mark on the time of change finds it.
  difficulty: 3
---

## One customer at the till {#operational-workloads}
<!-- locator: Idea 1 -->
<!-- concept: operational-workloads -->
<!-- level: beginner -->

Ben puts one lamp on the counter. The cashier scans it, looks up one price, takes the money and prints a receipt. Then the next customer comes.

Each customer needs very little information. But there are many customers, and nobody wants to wait.

A shop's website works like the till:

- one customer is one small **request**
- the price of one lamp is one row in a table
- the receipt is one new row

The shop may have 5,000 products and a million old orders. For Ben's lamp, the database touches almost none of them.

<!-- level: intermediate -->

A cashier needs one price, not the whole price list. Here is the checkout of Ana, who buys product 7:

- Read product 7: a lamp, 35 dollars, 3 in stock.
- Write order 104 for Ana.
- Change the stock of product 7 to 2.

The database finds product 7 by its **key**, with an index, so it does not search all 5,000 rows. The work stays about the same when the shop grows.

This is an **operational workload**, also called OLTP (online transaction processing):

- many small requests at the same time
- each reads and writes a few rows, found by a key
- each needs an answer within milliseconds
- the data is the current state

What fits is a store that keeps the fields of a row together, with indexes on the keys.

<!-- level: advanced -->

The queries of an operational system are known in advance, because they are written in the application's code. So you can choose an index for each one. This is what keeps response times steady.

Two limits matter in practice:

- **Each index has a price.** An insert must also update every index of the table. Ten indexes for ten rare questions slow down every checkout.
- **Long queries disturb short ones.** A scan of a large table uses the same disk, memory and processors as the checkouts. In PostgreSQL readers do not block writers of the same row, but they still compete for the machine. A very long query also keeps PostgreSQL from cleaning up old row versions.

"Transaction" in OLTP does not promise the guarantees of a database transaction. The word comes from business deals. What transactions guarantee is the subject of a later module.


## A whole year of sales {#analytical-workloads}
<!-- locator: Idea 2 -->
<!-- concept: analytical-workloads -->
<!-- level: beginner -->

At the end of the year, an accountant sits down with all the receipts. The question is: how much did we sell in each month?

The accountant does not care about Ben or the lamp. From each receipt they need two things: the date and the amount. But they need them from *every* receipt.

So the work is the opposite of the cashier's:

- The cashier reads everything about one sale.
- The accountant reads two things about all sales.

The answer is short: twelve numbers. The way to it is long.

<!-- level: intermediate -->

The accountant takes two fields from every receipt. A query for monthly revenue does the same:

`SELECT month, SUM(amount) FROM orders GROUP BY month`

Say the shop has 3 million orders, and one row takes 200 bytes.

- Reading whole rows means 600 MB.
- The query needs only month and amount, 8 bytes each. That is 48 MB.

This is an **analytical workload**, also called OLAP: few queries, each over very many rows, few columns, and a summary as the result.

A store for this work keeps each **column** together. Then the query reads the 48 MB and leaves the rest. For the checkout this layout is bad: one new order would have to be written in many places, one for each column.

<!-- level: advanced -->

Analytical questions are often new. Somebody asks for sales by city, then by city and weekday. You cannot prepare an index for each question, so these systems are built to scan quickly: columns stored together, compressed, and read by many processors at once.

Size decides whether you need a second system. PostgreSQL adds up a few hundred thousand rows in well under a second on ordinary hardware. For a shop with 2,000 orders, a warehouse only adds work.

The line between the two is not sharp. Some databases keep rows and columns side by side to serve both kinds of query. DuckDB is a column store that runs inside your own program, without a server. And a page that shows each customer "your spending by month" is an analytical query with an operational need: a quick answer for thousands of users. Such cases are often solved with derived data that is computed ahead.


## Copies for the accountant {#data-warehouse-loading}
<!-- locator: Idea 3 -->
<!-- concept: data-warehouse-loading -->
<!-- level: beginner -->

Imagine the accountant working at the till. For each question they take the box of receipts, and the queue of customers stops.

A better plan: each evening somebody copies the day's receipts and carries the copies to the office. There the accountant can spread them out and take all the time they need. The till stays free.

There is one catch. The office always works with yesterday's receipts.

In software the office is a **data warehouse**: a separate database, made for big questions. The evening walk is the **load**.

<!-- level: intermediate -->

Like the evening copies, a load brings new orders to the office. It has three parts:

- **Extract:** read what changed in the shop database.
- **Transform:** clean it, for example turn all amounts into dollars.
- **Load:** write it into the warehouse.

In this order it is called **ETL**. If you load the raw rows first and transform them inside the warehouse, it is **ELT**.

The job must know what is new. It keeps a mark, the start time of the last load. Say the mark is Monday 23:00. On Tuesday at 23:00 the job reads all orders whose `changed_at` is later than the mark, copies them, and moves the mark to Tuesday 23:00.

An order from Wednesday 08:00 reaches the warehouse on Wednesday night. Until then, reports do not contain it.

<!-- level: advanced -->

A mark on `changed_at` has gaps that surprise people:

- **Deleted rows.** A deleted order has no row left with a new time. The warehouse keeps it for ever. Mark rows as cancelled in place of deleting them, or read the database's own log of changes.
- **Rows that change during the load.** Take the new mark from the start of the load, not from its end. A row may then be copied twice, so write by key to replace it.
- **Rows saved late.** A long transaction can set `changed_at` before the mark and become visible after the load has read. So read a few minutes twice.

ELT keeps the raw rows, so a mistake in a transform can be repaired later. It also keeps personal data that you may not want there.

**Where the picture breaks down:** paper copies never change, but rows do. An order copied on Monday can be refunded on Tuesday, so a load must also bring changes to old rows. And today's loads do not have to wait for the evening. Many run every few minutes or without a break.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- Designing Data-Intensive Applications: the opening part, on operational and analytical systems.
- [An Overview of Data Warehousing and OLAP Technology](https://www.microsoft.com/en-us/research/publication/an-overview-of-data-warehousing-and-olap-technology/) by Chaudhuri and Dayal: a classic survey of why warehouses are separate.
- [Why DuckDB](https://duckdb.org/why_duckdb): a column store that runs inside your program.
