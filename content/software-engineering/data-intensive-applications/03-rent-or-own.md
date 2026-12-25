---
slug: rent-or-own
title: Rent it or run it
objectives:
- Say which duties stay with the team when a database is managed
- Explain what happens when a machine dies, with and without shared storage
- Weigh the price of cutting a program into services
concepts:
- managed-services
- storage-and-compute-split
- service-boundaries
exercises:
- key: managed-services-do-1
  concept: managed-services
  kind: check
  dimension: comprehension
  format: choice
  prompt: You rent a car with full service. One day the brakes are worn out. In the same week a bag is stolen from
    the car, because you did not lock it. Whose job was what?
  options:
  - text: Both were the job of the rental firm, since it owns the car
    note: The firm keeps the car in order. It is not there when you park and walk away.
  - text: The firm looks after the brakes, and you lock the car
    correct: true
  - text: Both were your job, since you are the one who drives
    note: Then you would pay for a service that you do not use. Worn brakes are part of the car.
  reference_answer: The service covers the machine, not how you use it and who can get in. A managed database has
    the same line.
  difficulty: 1
- key: managed-services-do-2
  concept: managed-services
  kind: check
  dimension: application
  format: blanks
  prompt: A shop uses a managed PostgreSQL. It has a query that reads all 2 million orders, because an index is missing.
    Finish the notes.
  text: |-
    A disk breaks at night. {{The provider}} replaces it.
    The slow query needs an index. {{The shop's team}} has to add it.
    Backups are made every night, but nobody has ever restored one. So the backups are {{not proven to work}}.
  decoys:
  - Nobody
  - safe to rely on
  replies:
  - piece: Nobody
    gap: 1
    note: Somebody has to, or the data is in danger. This is what the shop pays for.
  - piece: Nobody
    gap: 2
    note: Then the query stays slow. The missing index is a decision about the shop's own tables.
  - piece: safe to rely on
    gap: 3
    note: You know that files were written. You do not know that you can get a working database from them, or how
      long it takes.
  - piece: The provider
    gap: 2
    note: The provider runs the database, but does not know which queries matter to the shop.
  reference_answer: The provider looks after machines and software. Tables, queries and tested restores stay with
    the team.
  difficulty: 2
- key: managed-services-do-3
  concept: managed-services
  kind: check
  dimension: application
  format: sort
  prompt: A team uses a typical managed PostgreSQL. Who does what?
  groups:
    The provider:
    - Replace a machine that has died
    - Install a security patch of PostgreSQL
    - Copy the data for the nightly backup
    The team:
    - Remove the login of someone who left
    - Add an index for a slow query
    - Try out whether a restore works
  replies:
  - piece: Replace a machine that has died
    note: The machines belong to the provider, so it does this, usually by itself.
  - piece: Install a security patch of PostgreSQL
    note: The provider runs the software. You usually only choose the time.
  - piece: Copy the data for the nightly backup
    note: The provider's system makes the copies. You decide how long they are kept.
  - piece: Remove the login of someone who left
    note: The provider does not know who works for you.
  - piece: Add an index for a slow query
    note: It depends on your tables and your queries. The provider does not change them.
  - piece: Try out whether a restore works
    note: Only you can tell whether the restored data is complete and quick enough to get.
  reference_answer: If the duty needs knowledge of your data or your people, it stays with you.
  difficulty: 2
- key: managed-services-do-4
  concept: managed-services
  kind: check
  dimension: comprehension
  format: choice
  prompt: Which situation is a good reason to run the database yourself?
  options:
  - text: The team has two people and a small shop
    note: Then every hour spent on patches and backups is missing for the shop.
  - text: Nobody on the team wants to be woken at night
    note: If you run it yourself, the alarm for a dead disk rings at your place.
  - text: You need an extension that no provider offers
    correct: true
  reference_answer: Special needs, or very large and steady load with a team that knows the work, speak for running
    it yourself.
  difficulty: 2
- key: storage-and-compute-split-do-1
  concept: storage-and-compute-split
  kind: check
  dimension: comprehension
  format: choice
  prompt: In kitchen A, each of four cooks keeps a quarter of the food in their own locked fridge. In kitchen B, all
    the food is in one open store room. Tonight a fifth cook comes to help. What has to happen in kitchen A, but not
    in kitchen B?
  options:
  - text: The fifth cook has to hear what the guests ordered
    note: That is needed in both kitchens. It has nothing to do with where the food is.
  - text: The four cooks have to walk farther for their food
    note: In kitchen A each cook has a fridge of their own nearby. The long walk belongs to kitchen B.
  - text: Some food has to move to the fifth cook first
    correct: true
  reference_answer: Where each cook keeps a part of the food, a new cook starts with nothing. With one store room,
    the fifth cook opens the door and begins.
  difficulty: 1
- key: storage-and-compute-split-do-2
  concept: storage-and-compute-split
  kind: check
  dimension: application
  format: blanks
  prompt: A system holds 10 TB. In design A, four machines each keep an equal part on their own disks. In design B,
    all data is in shared storage. In both, one machine is lost. Finish the comparison. (1 TB is 1,000 GB.)
  text: |-
    Design A: the lost machine held {{2.5 TB}}.
    Copying that at 1 GB per second takes about {{42 minutes}}.
    Design B: before a new machine can start, it has to copy {{nothing}}.
  decoys:
  - 10 TB
  - 4 minutes
  replies:
  - piece: 10 TB
    gap: 1
    note: That is all the data. It was divided over four machines.
  - piece: 10 TB
    gap: 3
    note: The data stays in the shared storage. A new machine fetches only what its queries need.
  - piece: 4 minutes
    gap: 2
    note: 2.5 TB are 2,500 GB, so 2,500 seconds. Divide by 60.
  reference_answer: 2,500 seconds ÷ 60 is about 42 minutes. In design B the new machine starts empty and gets files
    when it needs them.
  difficulty: 2
- key: storage-and-compute-split-do-3
  concept: storage-and-compute-split
  kind: check
  dimension: application
  format: order
  prompt: A worker in a system with shared storage gets a query for the average price in March. Its cache is empty.
    Put the steps in order. One piece is a mistake. Leave it out.
  items:
  - Find out which files hold the prices of March
  - Look for these files in its own cache
  - Fetch the missing files from shared storage
  - Compute the average from the files
  decoys:
  - Copy all 10 TB to its own disk
  replies:
  - piece: Copy all 10 TB to its own disk
    note: Then it would need hours before the first answer. It fetches only the files of March.
  - piece: Fetch the missing files from shared storage
    before: Look for these files in its own cache
    note: It would use the network even for files it already has.
  - piece: Look for these files in its own cache
    before: Find out which files hold the prices of March
    note: It does not know yet which files to look for.
  - piece: Compute the average from the files
    before: Fetch the missing files from shared storage
    note: The files of March are not on this machine yet.
  reference_answer: The cache saves the second walk. The first query on a new worker always pays for the network.
  difficulty: 3
- key: storage-and-compute-split-do-4
  concept: storage-and-compute-split
  kind: check
  dimension: comprehension
  format: choice
  prompt: For which job is storage across the network a bad fit?
  options:
  - text: Reading one small row in under a millisecond
    correct: true
  - text: Keeping ten years of prices that are rarely read
    note: 'That fits well: cheap storage, and hardly any machines to pay for.'
  - text: Running heavy reports on the last day of the month
    note: 'That fits well too: many workers for one day, few for the rest.'
  reference_answer: The way over the network alone can take longer than that. Such requests need the data in memory
    or on a local disk.
  difficulty: 2
- key: service-boundaries-do-1
  concept: service-boundaries
  kind: check
  dimension: comprehension
  format: choice
  prompt: Two people cook dinner together every evening. They use the same pots and taste each other's dishes. Somebody
    suggests a wall and two separate kitchens. Is that a good idea?
  options:
  - text: Yes, because two kitchens are always better than one
    note: The dinner is still one dinner. Now each pot and each spoon to taste has to go around the wall.
  - text: Yes, because behind a wall they will not need each other
    note: The wall does not change how they cook. They still need the same pots and each other's taste.
  - text: No, they would ring at each other's door all evening
    correct: true
  reference_answer: A wall helps where two sides seldom need each other. If they need each other all the time, each
    question becomes a walk and a wait.
  difficulty: 1
- key: service-boundaries-do-2
  concept: service-boundaries
  kind: check
  dimension: application
  format: blanks
  prompt: In one program, the checkout looks up the stock in 1 ms. Now the stock becomes a service of its own. The
    network adds 20 ms to each question. Finish the notes.
  text: |-
    One stock check now takes {{21 ms}}.
    Only the {{stock service}} may read or change the table `stock`.
    The checkout sends its question to the {{interface}} of the other side.
    If the stock service is down, the checkout gets {{no answer}}.
  decoys:
  - 19 ms
  - checkout
  - table
  - the old stock
  replies:
  - piece: 19 ms
    gap: 1
    note: The network comes on top of the look-up itself. Nothing gets quicker.
  - piece: checkout
    gap: 2
    note: Then the stock team could not change its table without breaking the checkout.
  - piece: table
    gap: 3
    note: Reading the table directly goes around the boundary. A renamed column would then break the checkout.
  - piece: the old stock
    gap: 4
    note: Nobody is there to send even an old number. The checkout itself has to decide what to show.
  reference_answer: The table is private, and the interface is public. The price is time, and the chance of no answer.
  difficulty: 2
- key: service-boundaries-do-3
  concept: service-boundaries
  kind: check
  dimension: application
  format: sort
  prompt: 'A shop runs as one program. The team asks for each part: make it a service, or keep it in the program?'
  groups:
    Speaks for a service:
    - Two teams block each other at each release
    - Resizing pictures needs ten times the machines
    Speaks for one program:
    - Three people look after all the code
    - Both parts have to change together every time
    - Both writes must succeed or fail together
  replies:
  - piece: Two teams block each other at each release
    note: With separate services each team can release alone.
  - piece: Resizing pictures needs ten times the machines
    note: As a service it can have its own machines, without copying the whole program ten times.
  - piece: Three people look after all the code
    note: They have nobody to be independent of. They would only get more to run.
  - piece: Both parts have to change together every time
    note: Then the line is in the wrong place. Two releases would replace one.
  - piece: Both writes must succeed or fail together
    note: In one database this is a single transaction. Across two services it is hard.
  reference_answer: A boundary pays when teams or machines have different needs. It hurts between parts that belong
    together.
  difficulty: 3
- key: service-boundaries-do-4
  concept: service-boundaries
  kind: check
  dimension: comprehension
  format: choice
  prompt: A shop splits its program into six services. All six still read and write the same tables in one database.
    What is missing?
  options:
  - text: 'Independence: one changed table can break all six'
    correct: true
  - text: Nothing, as long as each service has its own team
    note: The teams still have to agree on each change of a table. That is what the split should have ended.
  - text: 'Speed: six services need six databases to be fast'
    note: One database may well be fast enough. The problem is who may change what.
  reference_answer: They pay for the network between services and still cannot change alone. Each table needs one
    owner.
  difficulty: 2
- key: managed-services-recall-1
  concept: managed-services
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does a managed database take off your team?
  options:
  - text: The daily care of machines and database software
    correct: true
  - text: The design of the tables and the queries
    note: Those depend on what your application does. They stay with you.
  - text: The decision about who may see which data there
    note: The provider offers the tools. Whom you let in is your decision.
  reference_answer: Hardware, patches, scheduled backups and the switch to a standby. What is inside the database
    is yours.
  difficulty: 1
- key: managed-services-recall-2
  concept: managed-services
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What do you give up with a managed service, apart from the money?
  options:
  - text: The right to your own data, once it is there
    note: The data stays yours. Moving it may take work, though.
  - text: Some control, and an easy way to leave
    correct: true
  - text: The possibility to use SQL
    note: A managed PostgreSQL speaks the same SQL as one on your own machine.
  reference_answer: You often cannot log in to the machine or add any extension you like. Special features also make
    it hard to change provider.
  difficulty: 1
- key: managed-services-solve-1
  concept: managed-services
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A managed database has a standby copy that follows every change within a second. At 14:05 Ben deletes the
    table `customers` by mistake. At 14:20 somebody notices. What brings the table back?
  options:
  - text: Switching to the standby copy
    note: The standby followed this change too. The table is gone there since 14:05.
  - text: A request to the provider to repair the disk
    note: The disk did what it was told. Nothing is broken.
  - text: Restoring a backup to the state of 14:04
    correct: true
  reference_answer: A standby helps when a machine dies. Against a wrong command you need an older state, and the
    team has to know how to restore it.
  difficulty: 3
- key: managed-services-solve-2
  concept: managed-services
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: A new colleague writes down who does what with the managed PostgreSQL. One line is wrong. Find it and fix
    it.
  lines:
  - The provider replaces broken machines.
  - The provider installs patches of PostgreSQL.
  - The provider makes our queries fast.
  - We decide who can log in.
  wrong: 2
  fix: We make our queries fast, with indexes and good SQL.
  decoys:
  - The provider rewrites our slow queries at night.
  - We buy a larger machine, so no query can be slow.
  replies:
  - piece: The provider rewrites our slow queries at night.
    note: A provider may show you which queries are slow. Changing them is your work.
  - piece: We buy a larger machine, so no query can be slow.
    note: A query that reads 2 million rows to find one order wastes a large machine too.
  reference_answer: The provider cannot know which queries matter to you. Tables, indexes and SQL belong to the application.
  difficulty: 2
- key: managed-services-solve-3
  concept: managed-services
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: 'A team compares costs for one month. Running the database itself: 300 dollars for machines and 10 hours
    of work. Managed: 700 dollars and 2 hours of work. One hour of work costs 60 dollars. How many dollars does the
    managed database save per month?'
  answer: 80
  tolerance: 0.5
  unit: dollars
  reference_answer: 'Own: 300 + 10 × 60 = 900. Managed: 700 + 2 × 60 = 820. The bill alone says 300 against 700 and
    points the other way.'
  difficulty: 2
- key: storage-and-compute-split-recall-1
  concept: storage-and-compute-split
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What do you gain when storage and compute are separate?
  options:
  - text: Queries no longer need to use the network
    note: They need it more. That is the price of the design.
  - text: Each of the two can grow without the other
    correct: true
  - text: Each value is stored only once
    note: The storage service still keeps several copies, so that a broken disk does no harm.
  reference_answer: Ten times the data does not force you to rent ten times the machines, and the other way round.
  difficulty: 1
- key: storage-and-compute-split-recall-2
  concept: storage-and-compute-split
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: A system keeps its tables in shared storage. A worker that runs queries dies. What is lost?
  options:
  - text: Its share of the tables
    note: It had no share. The tables are in shared storage.
  - text: All writes of the last day, on every table
    note: Finished writes are saved in shared storage, not only on a worker.
  - text: Its cache, and the queries it was running
    correct: true
  reference_answer: A new worker starts with an empty cache, and the queries have to run again. The data itself is
    safe.
  difficulty: 1
- key: storage-and-compute-split-solve-1
  concept: storage-and-compute-split
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A team pays 500 dollars per month for shared storage. It needs 20 workers for 3 hours a day, on 30 days.
    A worker costs 2 dollars per hour and is switched off when it is not needed. What does the month cost, in dollars?
  answer: 4100
  tolerance: 1
  unit: dollars
  reference_answer: 20 × 3 × 30 = 1,800 hours, so 3,600 dollars, plus 500 for storage. If the workers ran all day,
    it would be 28,800 plus 500.
  difficulty: 2
- key: storage-and-compute-split-solve-2
  concept: storage-and-compute-split
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A company keeps ten years of prices. The amount is huge, and most of it is rarely read. Five analysts run
    queries on weekdays between 9 and 17. Which design fits?
  options:
  - text: A cluster with enough local disks for all ten years
    note: To hold the data you need many machines, and at night and at weekends they do nothing.
  - text: Shared storage, and workers only in office hours
    correct: true
  - text: One very large machine that is always switched on
    note: You pay for 168 hours a week and use 40. If it fails, nobody can work.
  reference_answer: The data grows all the time, and the work comes in office hours. The two needs differ, so pay
    for each on its own.
  difficulty: 2
- key: storage-and-compute-split-solve-3
  concept: storage-and-compute-split
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: A worker fetches the files for a query from shared storage and keeps them on its own disk. The first run
    of the query takes 40 seconds, the second 4 seconds. At night the worker is replaced by a new one. Type the missing
    parts.
  typed: true
  accept:
  - - Cache
    - local cache
    - Local cache
    - caches
    - Caches
    - own cache
    - Own cache
    - disk cache
    - Disk cache
    - local disk
    - Local disk
    - disk
    - Disk
  - - forty
    - Forty
    - 40 seconds
    - 40 s
  - - Shared storage
    - storage
    - Storage
    - shared store
    - Shared store
    - object storage
    - Object storage
    - object store
    - Object store
    - the shared storage
    - The shared storage
  text: |-
    The second run is quick, because the files are in the worker's {{cache}}.
    In the morning the new worker runs the same query for the first time. It takes about {{40}} seconds.
    The data was never in danger, because it is in the {{shared storage}}.
  decoys:
  - '4'
  - backup
  replies:
  - piece: '4'
    gap: 2
    note: The new worker has none of the files yet, so it has to fetch them over the network again.
  - piece: backup
    gap: 3
    note: No backup is needed here. The worker only had copies.
  reference_answer: After each restart, the first queries are slow. Teams often run the important queries once before
    the users arrive.
  difficulty: 2
- key: service-boundaries-recall-1
  concept: service-boundaries
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Two services each have their own tables. Service A needs data that belongs to service B. How does it get
    the data?
  options:
  - text: It reads the tables of B directly
    note: Then B can no longer change its tables without breaking A.
  - text: It asks B through its interface
    correct: true
  - text: It writes what it needs into the tables of B
    note: Then two services change the same tables, and neither can rely on what it finds there.
  reference_answer: The interface is the promise. What lies behind it can change.
  difficulty: 1
- key: service-boundaries-recall-2
  concept: service-boundaries
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What is the main gain when a program is split into services?
  options:
  - text: Calls between the parts get faster
    note: They get slower, because they now go over the network.
  - text: There are fewer things in it that can fail
    note: 'There are more: every call can now be lost or come late.'
  - text: Teams can change and release their part alone
    correct: true
  reference_answer: The gain is mostly about people and releases. The price is paid in time, failures and more to
    run.
  difficulty: 1
- key: service-boundaries-solve-1
  concept: service-boundaries
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A page needs five services, one after another. If one of them is down, the page fails. Each is up 99.9%
    of the time, and they fail independently of each other. What percentage of the time does the page work? Give one
    decimal.
  answer: 99.5
  tolerance: 0.05
  unit: '%'
  reference_answer: 0.999 multiplied by itself five times is 0.995. The page is down about five times as long as one
    single service.
  difficulty: 2
- key: service-boundaries-solve-2
  concept: service-boundaries
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: 'Three developers start a new product. One of them says: "We will begin with twelve services, so we never
    have to split anything later." What is the best objection?'
  options:
  - text: Twelve is too many, but six would be right for three people
    note: The number is not the point. Nobody knows yet which parts will belong together.
  - text: Services are only possible in very large companies
    note: Small teams can run services too. The question is what they gain from it.
  - text: They pay for the network now, and can only guess the boundaries
    correct: true
  reference_answer: Clear modules in one program keep the way open. When the lines have proved right, a module can
    become a service.
  difficulty: 2
- key: service-boundaries-solve-3
  concept: service-boundaries
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: 'A program already has a clean module for stock: other parts call its functions and never touch its tables.
    Now the module becomes a service. What is new?'
  options:
  - text: It can be released alone, and calls to it can fail
    correct: true
  - text: Its tables are now hidden from the other parts
    note: They were hidden before. A good module does that without a network.
  - text: It now has an interface that others have to use
    note: The functions of the module were an interface already.
  reference_answer: A module separates code. A service also separates the running programs, with the good and the
    bad sides of that.
  difficulty: 3
- key: service-boundaries-connect-1
  concept: service-boundaries
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: A shop moves its orders to a managed database. A report service keeps its own copy of the orders for quick
    reports. Which duty stays with the shop's team, whatever the provider offers?
  options:
  - text: Replacing the disks under both databases
    note: The provider does this for a managed database.
  - text: Making sure that the copy still agrees with the orders
    correct: true
  - text: Installing the monthly patches of the database
    note: This is one of the main things a managed database takes over.
  reference_answer: The copy is derived data. Only the team knows which data is the source, how old the copy may be,
    and how to rebuild it.
  difficulty: 3
- key: managed-services-distinguish-1
  concept: managed-services
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Compare PostgreSQL that you install on a rented virtual machine with a managed PostgreSQL, whose provider patches
    it, backs it up and restarts it. In both, the provider owns the hardware. Sort the duties.
  groups:
    Yours on either:
    - Add an index for a slow query
    - Remove the login of a former colleague
    - Check that a restore gives complete data
    Yours only on the rented machine:
    - Install a security patch of PostgreSQL
    - Write and watch the nightly backup job
    - Start the database again after it crashes
  replies:
  - piece: Add an index for a slow query
    note: It depends on your tables.
  - piece: Remove the login of a former colleague
    note: Only you know who has left.
  - piece: Check that a restore gives complete data
    note: Only you know what complete means.
  - piece: Install a security patch of PostgreSQL
    note: On the rented machine, the software is yours.
  - piece: Write and watch the nightly backup job
    note: The managed service does this for you.
  - piece: Start the database again after it crashes
    note: The managed service does this for you.
  reference_answer: Renting a machine hands over the hardware only. A managed database also hands over the care of the
    database software, never your data or your people.
  difficulty: 3
- key: managed-services-transfer-1
  concept: managed-services
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: fix
  prompt: A studio moves its films to a managed file storage, where they are encrypted on the provider's disks. It notes
    who does what. One line is dangerous. Find it and fix it.
  lines:
  - The provider replaces failed disks.
  - The provider updates the storage software.
  - We can skip checking who may open our folders.
  - We watch what we pay each month.
  wrong: 2
  fix: We check who may open our folders.
  decoys:
  - The provider checks who may open our folders.
  - We can skip that check, as the files are encrypted.
  replies:
  - piece: The provider checks who may open our folders.
    note: The provider offers the settings, but does not know who should see your films.
  - piece: We can skip that check, as the files are encrypted.
    note: The service decrypts a file for anyone whom your settings let in.
  reference_answer: The same line holds for any managed service. The provider runs the machines. Who may open your files
    stays your decision.
  difficulty: 3
- key: storage-and-compute-split-distinguish-1
  concept: storage-and-compute-split
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: In one design all data is in shared storage, and machines keep only a cache. In the other, each machine keeps
    its own part on its disk. Which design does each sentence describe?
  groups:
    Shared storage:
    - A new machine can answer before any data is moved
    - Idle machines go off, and all data stays reachable
    - A machine's first read of a file uses the network
    Own parts:
    - A new machine must be filled with data first
    - A lost machine's part is copied from another copy
    - Even the first query reads from the local disk
  replies:
  - piece: A new machine can answer before any data is moved
    note: It fetches files when a query needs them.
  - piece: Idle machines go off, and all data stays reachable
    note: The data does not live on them.
  - piece: A machine's first read of a file uses the network
    note: Its cache starts empty.
  - piece: A new machine must be filled with data first
    note: Its part has to be moved to it.
  - piece: A lost machine's part is copied from another copy
    note: The data lived on that machine.
  - piece: Even the first query reads from the local disk
    note: The part is already there.
  reference_answer: With shared storage, machines come and go and the data stays put. With own parts, the data is tied
    to the machines, and reads are local.
  difficulty: 3
- key: storage-and-compute-split-transfer-1
  concept: storage-and-compute-split
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: A film studio keeps 30 TB of frames in equal parts on the disks of 5 render machines. It adds a sixth, and all
    six must then hold equal parts. How many TB have to move to the new machine?
  answer: 5
  tolerance: 0
  unit: TB
  reference_answer: 30 ÷ 6 = 5 TB. With shared storage, the sixth machine could have started with no data moved at all.
  difficulty: 3
- key: service-boundaries-distinguish-1
  concept: service-boundaries
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: A team can run five copies of its whole program behind a load balancer, on one database, or cut it into five
    services. Which does each sentence describe?
  groups:
    Five copies:
    - Any machine can handle any request
    - Every release puts the same code everywhere
    - Checkout reads the stock table in one local step
    Five services:
    - One team can release its part alone
    - Checkout asks for stock over the network
    - Each part owns tables that others cannot read
  replies:
  - piece: Any machine can handle any request
    note: Each one runs the whole program.
  - piece: Every release puts the same code everywhere
    note: There is only one program to release.
  - piece: Checkout reads the stock table in one local step
    note: The code is in the same program.
  - piece: One team can release its part alone
    note: Its part is a program of its own.
  - piece: Checkout asks for stock over the network
    note: Stock runs as a separate program.
  - piece: Each part owns tables that others cannot read
    note: Every service keeps its own data.
  reference_answer: Copies add capacity and keep one program. Services cut the program itself, with their own data, releases
    and network calls.
  difficulty: 3
- key: service-boundaries-transfer-1
  concept: service-boundaries
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: choice
  prompt: A school app is one program. One part of it is to become the first service. Which part gains most and loses
    least?
  options:
  - text: 'Video conversion: it needs big machines and runs for minutes'
    correct: true
  - text: 'Saving a mark: it must succeed or fail with the report card'
    note: Across two services one transaction is no longer simple.
  - text: 'Date formatting: every page calls it a few hundred times'
    note: Each call would cross the network, hundreds of times for one page.
  reference_answer: A boundary pays when a part has different needs and seldom has to answer at once or together with
    the rest.
  difficulty: 3
---

## Who fixes the heating {#managed-services}
<!-- locator: Idea 1 -->
<!-- concept: managed-services -->
<!-- level: beginner -->

You can own a building or rent a flat in one.

If you own it, everything is your job: the roof, the heating, the broken lift at night. You also decide everything.

If you rent a flat with service, the landlord looks after the building. But some things stay with you. You choose the furniture. You lock your door. If you put a cupboard in front of the window, the landlord will not move it.

A database is the same:

- **Run it yourself:** you own the building.
- **Managed database:** you rent. The provider looks after machines and software.

What you put inside, and who has a key, is always your job.

<!-- level: intermediate -->

As with the flat, the question is who does what. Take PostgreSQL. On your own machines, every duty is yours. With a typical managed PostgreSQL, the **provider**:

- replaces broken disks and machines
- installs patches of the operating system and the database
- makes backups on a schedule
- switches to a standby copy, if you pay for one

The **application team** keeps:

- the tables, the indexes and the queries
- who may log in, and what they may see
- how long backups are kept, and testing that a restore works
- choosing the size, watching the cost, and reacting to alarms

So a query that reads 2 million rows because an index is missing is slow in both cases. No provider adds that index for you.

<!-- level: advanced -->

"Managed" is a range. With a rented virtual machine you still patch PostgreSQL yourself. With a managed database you choose a size. With a "serverless" one the provider also changes the size. Read the provider's list of shared duties, because the line differs from product to product.

What you give up:

- **Control.** You often cannot log in to the machine or install any extension you like. When something is slow, you see only the measurements that the provider shows.
- **Easy exit.** Special features tie you to one provider. Plain PostgreSQL is easier to move than a database with an interface of its own.

Running it yourself pays off with special needs, steady large load, or a team that knows the work well.

**Where the picture breaks down:** a landlord repairs one flat at a time. A provider runs thousands of databases with the same software, so its mistake can hit all tenants at once. And you cannot send your own plumber. You wait.


## One store room for all the cooks {#storage-and-compute-split}
<!-- locator: Idea 2 -->
<!-- concept: storage-and-compute-split -->
<!-- level: beginner -->

A large kitchen has four cooks. Each has their own fridge with a quarter of the food. One cook falls ill and has the only key. Now a quarter of the menu is gone.

Another kitchen has one big store room and four cooks. If a cook is ill, another one fetches the same food. On a busy evening two more cooks come, and they can start at once.

In a data system:

- the store room is **storage**, where the data is kept
- the cooks are **compute**, the machines that work with it

If the two are separate, you can add cooks without moving the food. The price is the walk to the store room.

<!-- level: intermediate -->

In the first kitchen each cook keeps their own food. Many older data systems do that: 10 TB on four machines, 2.5 TB on the disks of each. If one machine is lost, its 2.5 TB must be copied from other copies. At 1 GB per second that takes 2,500 seconds, about 42 minutes. A fifth machine must be filled before it can help.

With **separate storage and compute**, all 10 TB lie in shared storage, for example an object store. The query machines, called **workers**, keep only a **cache** of files they used lately.

- A worker dies: no data is lost. A new one starts with an empty cache.
- The end of the month is busy: go from 2 workers to 6, then back.
- Nobody asks anything at night: pay for storage only.

The price is distance. The first read of a file crosses the network, and is much slower than a local disk.

<!-- level: advanced -->

Object stores are built to keep data safe and to read large pieces, not to answer tiny requests quickly. One small read often takes tens of milliseconds or more. A local solid state disk needs around a tenth of a millisecond. So the split first became common in analytical systems, which read large files. Snowflake described this design in 2016.

Operational databases can be split too. Amazon Aurora keeps its storage in a separate service that receives the log of changes. A commit then has to wait until enough storage machines have saved it.

Some consequences:

- **Cold caches.** After a restart, the first queries are slow. Average measurements hide this.
- **Two bills.** Storage is paid by size, and compute by time. A forgotten worker costs money while doing nothing.
- **One shared part.** If the storage service has an outage, every worker stops, however many there are.


## Two flats, two kitchens {#service-boundaries}
<!-- locator: Idea 3 -->
<!-- concept: service-boundaries -->
<!-- level: beginner -->

Two families share one kitchen. They get in each other's way, and nobody can change the cooker without asking the others.

So they build a wall and make two flats, each with its own kitchen. Now each family can change its kitchen when it likes.

But one evening the salt is empty. Before, they reached for the shelf. Now they have to go out, ring the bell and wait. Maybe nobody is at home.

Software can be cut into **services** in the same way. Each service has its own data and its own team. If it needs something from another one, it has to ask over the network and wait for an answer.

<!-- level: intermediate -->

After the wall goes up, each family has its own kitchen and has to ring for salt. A shop that splits its program does the same. The checkout becomes one service, and the stock another.

- Only the stock service reads and writes the table `stock`.
- The checkout asks: "Is product 7 available?" It uses the **interface** of the stock service, not its table.
- The stock team can rename a column on Monday. The checkout does not notice.

What it costs:

- A call inside one program takes well under a millisecond. The same question over the network may take 20 ms.
- The stock service can be down while the checkout is up. The checkout needs a plan for that.
- One change over both sides is no longer a single transaction.

So a boundary buys **independence** and pays with **distance**.

<!-- level: advanced -->

A service boundary is worth its price when teams block each other, or when one part needs very different machines. A small team with one product usually has neither problem. A program with clear modules inside gives most of the order, without the network. Many teams begin that way and split later, when they know where the lines are. Whether to start with services is debated. Martin Fowler argues for beginning with one program, and names good arguments against it on the same page.

A boundary in the wrong place is worse than none. Warning signs:

- Two services always have to be released together.
- Every request passes through five services in a row. If each is up 99.9% of the time, and they fail independently, the chain is up 99.5%.
- Several services write to the same tables. Then nobody can change them alone, and you pay for the network without the independence.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- Designing Data-Intensive Applications: the opening part, on cloud services and on distributed systems.
- [What is Amazon RDS?](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Welcome.html): one real list of who does what, for one managed database.
- [The Snowflake Elastic Data Warehouse](https://www.cs.cmu.edu/~15721-f24/papers/Snowflake.pdf): the paper that describes separate storage and compute for analysis.
- [Monolith First](https://martinfowler.com/bliki/MonolithFirst.html) by Martin Fowler, with arguments on both sides.
