---
slug: reliable-and-fast
title: Things break. Plan for it.
objectives:
- Tell a fault from a failure
- Work out how much spare capacity a service needs
- Find what spares have in common
concepts:
- reliability
- redundant-parts
- correlated-faults
exercises:
- key: reliability-do-1b
  concept: reliability
  kind: check
  dimension: comprehension
  format: choice
  prompt: On Monday a bus breaks down. A second bus comes at once, and everybody gets to work on time. On Tuesday
    a bus breaks down again. No other bus comes, and everybody is an hour late. What is true?
  options:
  - text: There was a failure on both days, since a bus broke down each time
    note: On Monday a bus broke down, but all passengers got to work on time. The bus service did its job.
  - text: There was a fault on both days, but a failure only on Tuesday
    correct: true
  - text: There was no fault on Monday, since everybody was on time
    note: A bus did break down on Monday. The second bus only kept the passengers from noticing much.
  reference_answer: A broken bus is a fault. It becomes a failure when the passengers do not get what they were promised.
  difficulty: 1
- key: reliability-do-2
  concept: reliability
  kind: check
  dimension: application
  format: blanks
  prompt: A shop has two servers. A load balancer checks each one every 5 seconds and stops using a server after two
    missed checks in a row. Server 1 crashes just after 10:00:00. Finish the trace.
  text: |-
    The check at 10:00:05 is missed.
    The check at {{10:00:10}} is missed too, so server 1 is taken out.
    From then on every request goes to {{server 2}}.
    The crash itself was a {{fault}}.
    A customer who got an error page before that has seen a {{failure}}.
  decoys:
  - '10:00:15'
  - server 1
  replies:
  - piece: '10:00:15'
    gap: 1
    note: That would be the third check. Two missed checks are enough.
  - piece: server 1
    gap: 2
    note: Server 1 is the one that crashed. It is taken out of use.
  - piece: failure
    gap: 3
    note: Only one part went wrong. The shop as a whole went on.
  - piece: fault
    gap: 4
    note: For this customer the shop did not do its job. That is the other word.
  reference_answer: The spare turned a crash into a short disturbance. The time until the crash is noticed decides
    how many people see it.
  difficulty: 2
- key: reliability-do-3
  concept: reliability
  kind: check
  dimension: application
  format: sort
  prompt: A shop has several servers and an online checkout. Sort the events.
  groups:
    Fault:
    - One of three servers crashes
    - A disk in a mirrored pair dies
    - One of two network cables is cut
    Failure:
    - Nobody can log in
    - The checkout shows an error to everybody
    - Customers wait a minute for each page
  replies:
  - piece: One of three servers crashes
    note: Two servers are left, so customers can still buy.
  - piece: A disk in a mirrored pair dies
    note: The other disk of the pair has the same data. One part broke, and the service goes on.
  - piece: One of two network cables is cut
    note: The second cable still carries the traffic.
  - piece: Nobody can log in
    note: The users cannot do what they came for, whatever the cause is.
  - piece: The checkout shows an error to everybody
    note: The shop no longer does its job.
  - piece: Customers wait a minute for each page
    note: Nothing crashed, but for the users the shop is as good as down.
  reference_answer: A fault is about one part. A failure is about what the users get.
  difficulty: 2
- key: reliability-do-4
  concept: reliability
  kind: check
  dimension: comprehension
  format: choice
  prompt: Four teams describe their service to a customer. Which promise can a team really keep?
  options:
  - text: '"Our service survives every fault."'
    note: What if both data centres burn, or somebody deletes all the data? No design covers everything.
  - text: '"Our servers never break down."'
    note: Disks, memory and power supplies wear out. With enough servers, something breaks every week.
  - text: '"Our service survives the loss of any one server."'
    correct: true
  - text: '"Our service has two of everything, so it cannot fail."'
    note: Two copies of the same bug fail together.
  reference_answer: 'A useful promise names the fault and the number. Then you can test it: switch one server off
    and look.'
  difficulty: 2
- key: redundant-parts-do-1
  concept: redundant-parts
  kind: check
  dimension: comprehension
  format: choice
  prompt: A house has a generator for emergencies. Nobody has ever started it. Now the mains fail. What do you know?
  options:
  - text: The lights will stay on, because there is a generator
    note: The tank may be empty, or the starter broken. Nobody has looked.
  - text: The generator is broken, because it was never used
    note: It may work perfectly. You have no evidence for either.
  - text: 'Nothing for sure: it may start or not'
    correct: true
  reference_answer: A spare that was never tried is a hope. The same is true of a second server and of a backup.
  difficulty: 1
- key: redundant-parts-do-2
  concept: redundant-parts
  kind: check
  dimension: application
  format: blanks
  prompt: Three servers share 240 requests per second equally. Each can handle 100 per second. Finish the calculation.
  text: |-
    With all three servers, each gets {{80}} requests per second.
    One server crashes. Now each of the others gets {{120}}.
    This is more than 100, so requests {{pile up}}.
    To survive one crash, the shop needs {{4}} servers.
  decoys:
  - '60'
  - get faster
  - '3'
  replies:
  - piece: '60'
    gap: 1
    note: That would be the load on each of four servers. Divide 240 by three.
  - piece: get faster
    gap: 3
    note: A server that gets more than it can handle falls behind, a little more each second.
  - piece: '3'
    gap: 4
    note: Three is what the shop has now. After a crash only two are left, and they get too much.
  reference_answer: 240 requests need at least 3 servers. Add one that may crash, and you have 4. This is called N
    + 1.
  difficulty: 2
- key: redundant-parts-do-3
  concept: redundant-parts
  kind: check
  dimension: application
  format: order
  prompt: A shop has two servers behind a load balancer. Server 1 crashes. Put the events in order. One piece does
    not happen. Leave it out.
  items:
  - Server 1 stops answering
  - The balancer misses two checks in a row
  - The balancer takes server 1 off its list
  - Server 2 receives all requests
  - Server 1 is repaired and answers checks again
  - The balancer puts server 1 back on its list
  decoys:
  - The balancer moves the memory of server 1 to server 2
  replies:
  - piece: The balancer moves the memory of server 1 to server 2
    note: What was only in the memory of server 1 is lost. The balancer sends requests, and nothing else.
  - piece: The balancer takes server 1 off its list
    before: The balancer misses two checks in a row
    note: Without the missed checks the balancer has no reason to remove a server.
  - piece: Server 2 receives all requests
    before: The balancer takes server 1 off its list
    note: As long as server 1 is on the list, half of the requests still go there.
  - piece: The balancer puts server 1 back on its list
    before: Server 1 is repaired and answers checks again
    note: Then requests would go to a dead server again. First it has to answer.
  reference_answer: Detect, switch, carry the load, repair, return. If one link breaks, the spare does not help.
  difficulty: 3
- key: redundant-parts-do-4
  concept: redundant-parts
  kind: check
  dimension: comprehension
  format: choice
  prompt: A small team uses an internal report. It may be down for an hour without harm. Restoring its database from
    a tested backup takes 20 minutes. Does it need a second database that is always running?
  options:
  - text: No, the backup already meets the need
    correct: true
  - text: Yes, every database needs a running spare
    note: A spare costs money and work. Here an hour of waiting costs nothing.
  - text: No, a running spare never helps a database
    note: It does help when minutes count, for example for a checkout.
  reference_answer: 'Compare the promise with the time to recover: 20 minutes are less than an hour. Spend the effort
    elsewhere.'
  difficulty: 2
- key: correlated-faults-do-1
  concept: correlated-faults
  kind: check
  dimension: comprehension
  format: choice
  prompt: You want to be able to see at home when the power fails. Now you have one lamp, and you want to buy a spare.
    Which one helps?
  options:
  - text: A small torch with its own battery
    correct: true
  - text: A second lamp for the socket in the next room
    note: That socket hangs on the same power line. When the power fails, both lamps go out.
  - text: A much stronger lamp for the same socket
    note: It is brighter while there is power. Without power it is as dark as the old one.
  reference_answer: A good spare does not share the thing that may fail. The lamps share the power line, and the torch
    does not.
  difficulty: 1
- key: correlated-faults-do-2
  concept: correlated-faults
  kind: check
  dimension: application
  format: blanks
  prompt: Each of three servers is down 1% of the time. All three hang on one power supply, which is down 1 time in
    1,000. Finish the calculation.
  text: |-
    If the servers fail independently, all three are down together 1 time in {{1,000,000}}.
    When the power supply is down, {{three}} servers are down.
    So all three are down together at least 1 time in {{1,000}}.
  decoys:
  - '300'
  - one
  - '100'
  replies:
  - piece: '300'
    gap: 1
    note: 'The chances are multiplied, not added: 100 × 100 × 100.'
  - piece: one
    gap: 2
    note: They all hang on the same supply, so none of them has power.
  - piece: '100'
    gap: 3
    note: That is one single server on its own. The shared supply is down 1 time in 1,000.
  reference_answer: The shared power supply decides the result. It makes the rare case 1,000 times more frequent than
    the first line says.
  difficulty: 2
- key: correlated-faults-do-3
  concept: correlated-faults
  kind: check
  dimension: application
  format: sort
  prompt: A shop has eight identical servers. What does each event hit?
  groups:
    One server:
    - A disk wears out
    - Somebody pulls out the wrong cable
    All servers:
    - A release with a bug is installed everywhere
    - The certificate that they share expires
    - A wrong setting is sent to the whole group
  replies:
  - piece: A disk wears out
    note: The disk belongs to one server. The other seven have their own.
  - piece: Somebody pulls out the wrong cable
    note: One cable, one server.
  - piece: A release with a bug is installed everywhere
    note: All eight run the same bug from the same minute on.
  - piece: The certificate that they share expires
    note: It ends for all eight in the same second.
  - piece: A wrong setting is sent to the whole group
    note: The mistake is copied eight times.
  reference_answer: Spares help against the first group. Against the second you need small steps and a quick way back.
  difficulty: 2
- key: correlated-faults-do-4
  concept: correlated-faults
  kind: check
  dimension: comprehension
  format: choice
  prompt: A team installs each release on 1 of 20 servers, watches it for an hour, and then goes on. A new release
    has a counter that overflows after three days. Does this method catch the bug?
  options:
  - text: Yes, because one server shows every bug first
    note: Only bugs that show up while the team is watching. After an hour all looks well.
  - text: No, because the bug shows up much later than one hour
    correct: true
  - text: No, because one server is too few to find any bug
    note: For a bug that crashes the program at once, one server is enough.
  reference_answer: After three days, all 20 servers overflow at about the same time. Small steps help against quick
    bugs. Slow ones need long tests and a quick way back.
  difficulty: 3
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
  - text: A fault can be repaired, a failure cannot
    note: Failures end too, for example when the service is back after an hour.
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
  - text: A fault that happens only once
    note: It is about the place in the system, not about how often something breaks.
  - text: A part whose fault stops the whole system
    correct: true
  - text: The first part to break in an outage
    note: That part may well have had a spare. Then the system would have gone on.
  reference_answer: Look for these parts, and give them a spare or a plan.
  difficulty: 1
- key: reliability-apply-1
  concept: reliability
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: You run five identical servers. Which fault can still take down all of them at once?
  options:
  - text: A disk that dies in one server
    note: The other four carry on.
  - text: A power supply that burns out in one server
    note: Each server has its own, so the others are not affected.
  - text: A bug in the software that they all run
    correct: true
  reference_answer: Identical copies share the same bug. Spares help against independent faults only.
  difficulty: 2
- key: reliability-solve-3
  concept: reliability
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: A team lists its safety measures. One of them does not protect the shop. Find it and fix it.
  lines:
  - Two web servers, so that one may crash
  - Backups every night, tested every month
  - Both servers use the same power socket
  - New versions go to 5% of the users first
  wrong: 2
  fix: The servers have separate power supplies
  decoys:
  - Both servers have the same name
  - Both servers are restarted at the same time
  replies:
  - piece: Both servers have the same name
    note: A name does not keep a server running. When the socket is dead, both are off.
  - piece: Both servers are restarted at the same time
    note: Then for a few minutes there is no server at all, and nobody can use the shop.
  reference_answer: One tripped fuse would take out both servers. A spare must not share the weak point.
  difficulty: 2
- key: reliability-solve-1
  concept: reliability
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A video site promises that a film starts within five seconds. One of its five servers crashes. The viewers
    on it see a pause of two seconds, and then the film goes on from another server. How do you describe this?
  options:
  - text: A failure, because a server crashed
    note: A crash of one part is not enough for that word. What did the viewers get?
  - text: A fault that the site tolerated
    correct: true
  - text: Neither, because the film went on
    note: A server did crash. Somebody has to repair it, or the next crash will hurt more.
  reference_answer: One part went wrong, and the promise was kept. Without the promise in writing, you could argue
    about the two seconds.
  difficulty: 2
- key: reliability-solve-2
  concept: reliability
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: A museum has three ticket desks and one ticket printer. At 10:00 the card reader at desk 1 breaks, and visitors
    go to the other two desks. At 11:00 the printer breaks, and nobody can get a ticket. Type the missing words.
  typed: true
  accept:
  - - Fault
    - faults
    - Faults
    - tolerated fault
    - Tolerated fault
    - partial fault
    - Partial fault
  - - Failure
    - failures
    - Failures
    - outage
    - Outage
    - system failure
    - System failure
    - total failure
    - Total failure
  - - Single
    - sole
    - Sole
    - only
    - Only
  text: |-
    At 10:00 one part is broken, but tickets are still sold. That is a {{fault}}.
    At 11:00 the ticket office can no longer do its job. That is a {{failure}}.
    The printer has no spare and stops everything, so it is a {{single}} point of failure.
  decoys:
  - central
  - backup
  replies:
  - piece: central
    gap: 3
    note: The usual term says that there is only one of it.
  - piece: backup
    gap: 3
    note: A backup is what the printer does not have.
  reference_answer: The same kind of event, a broken machine, had two very different effects. The spare desks made
    the difference.
  difficulty: 2
- key: redundant-parts-recall-1
  concept: redundant-parts
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: A shop has a spare server. What else must be true, so that a crash of the main server does no harm?
  options:
  - text: The spare must be newer than the main server
    note: Age does not matter. It has to work and to be strong enough.
  - text: The crash is noticed, and the spare takes over in time
    correct: true
  - text: The main server must be repaired within a minute
    note: With a working spare there is no hurry. That is the point of having it.
  reference_answer: Detection, switching, and a spare that is ready. All three have to work.
  difficulty: 1
- key: redundant-parts-recall-2
  concept: redundant-parts
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Three servers share the work equally, and each is 90% busy. Why can this group not survive the loss of one?
  options:
  - text: A group needs at least four servers to notice a crash
    note: Noticing a crash needs a check, not a certain number of servers.
  - text: A crash always spreads to the other servers
    note: It does not have to. With enough room, the others simply carry on.
  - text: The other two have no room for its work
    correct: true
  reference_answer: The other two would each need 135% of what they can do. Spare capacity is part of the spare.
  difficulty: 1
- key: redundant-parts-solve-1
  concept: redundant-parts
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A website gets 900 requests per second. One server can handle 200 per second. The site must keep working
    when any two servers are down at the same time. How many servers does it need?
  answer: 7
  tolerance: 0
  unit: servers
  reference_answer: '900 ÷ 200 = 4.5, so the load needs 5 servers. Two more may be down: 5 + 2 = 7.'
  difficulty: 2
- key: redundant-parts-solve-2
  concept: redundant-parts
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A company has a main database and a standby. Three weeks ago the standby stopped copying changes, and nobody
    noticed. Today the main database dies. The alarm rings at once, and the switch to the standby takes ten seconds.
    Customers miss three weeks of orders. Which link was broken?
  options:
  - text: Noticing the crash of the main database
    note: The alarm rang at once. This link worked.
  - text: The state of the spare
    correct: true
  - text: Switching from one to the other
    note: It took ten seconds, as planned. The trouble was what it switched to.
  reference_answer: The standby was running but it was not ready. Watch the spare as closely as the main part.
  difficulty: 2
- key: redundant-parts-solve-3
  concept: redundant-parts
  kind: end_check
  stage: apply
  dimension: application
  format: sort
  prompt: A price service wants to be more reliable. Which measures prevent a fault, and which keep a fault from becoming
    a failure?
  groups:
    Prevents a fault:
    - Tests that run before each release
    - A question before a table is deleted
    - A check of each setting before it is used
    Limits its effect:
    - A second server that takes over
    - Showing the last known price if the feed is down
    - Trying a request again on another server
  replies:
  - piece: Tests that run before each release
    note: They stop a bug before it reaches a server.
  - piece: A question before a table is deleted
    note: It stops the mistake from happening.
  - piece: A check of each setting before it is used
    note: It catches a typing mistake before any server gets it.
  - piece: A second server that takes over
    note: The first server still crashes. Users just do not notice.
  - piece: Showing the last known price if the feed is down
    note: The feed is still broken, but users get a useful page.
  - piece: Trying a request again on another server
    note: The first try did fail. The second one hides it.
  reference_answer: You need both. Prevention makes faults rare, and tolerance makes the remaining ones harmless.
  difficulty: 2
- key: correlated-faults-recall-1
  concept: correlated-faults
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: When are faults called correlated?
  options:
  - text: When two of them happen on the same day by chance
    note: Chance is the opposite. Correlated faults have something in common.
  - text: When the same part breaks again and again
    note: That is one weak part. The word is about several parts.
  - text: When one cause hits several parts together
    correct: true
  reference_answer: Typical causes are power, network, a shared bug, and a setting that is sent everywhere.
  difficulty: 1
- key: correlated-faults-recall-2
  concept: correlated-faults
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What lowers the risk that a bad release stops all servers at once?
  options:
  - text: Installing it on a few servers first
    correct: true
  - text: Buying more servers for the same release
    note: More copies of the same bug do not help.
  - text: Installing it everywhere at night
    note: Then all servers stop at night, when fewer people are there to repair them.
  reference_answer: If the first few servers have trouble, you go back, and the others never had the bug.
  difficulty: 1
- key: correlated-faults-solve-1
  concept: correlated-faults
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A company keeps three copies of its prices. It has three racks, and each has its own power supply. If any
    one rack loses power, two copies must still be there. Where do the copies go?
  options:
  - text: All three in the newest rack
    note: If that rack loses power, no copy is left.
  - text: Two in the first rack and one in the second
    note: If the first rack loses power, only one copy is left.
  - text: One in each of the three racks
    correct: true
  reference_answer: Then no two copies share a power supply. Whichever rack goes dark, two copies remain.
  difficulty: 2
- key: correlated-faults-solve-2
  concept: correlated-faults
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: An engineer estimates how often a service is down. One step is wrong. Find it and fix it.
  lines:
  - Each server is down 1% of the time.
  - We have three, in one room, with the same software.
  - So all three are down together only 1 time in a million.
  - We need at least one server to be up.
  wrong: 2
  fix: So one cause, such as a bug or a power cut, can stop all three.
  decoys:
  - So all three are down together 3% of the time.
  - So at least one of the three is always up.
  replies:
  - piece: So all three are down together 3% of the time.
    note: The chances of single servers are not added to find out when all are down.
  - piece: So at least one of the three is always up.
    note: One power cut in the room, and none is up.
  reference_answer: 1 in a million is 0.01 × 0.01 × 0.01. That is only right if nothing connects the three, and here
    room and software do.
  difficulty: 3
- key: correlated-faults-solve-3
  concept: correlated-faults
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: Three servers each run at 80% of their capacity. They have separate power, and there is no bug. At 09:00
    the first one dies of a broken disk. At 09:01 the second one goes down, and at 09:02 the third. What links the
    three?
  options:
  - text: 'Bad luck: three independent faults in two minutes'
    note: Possible, but extremely rare. Look at what the first crash did to the others.
  - text: The work of the first one moved to the other two
    correct: true
  - text: The broken disk, which the other two used as well
    note: Each server has its own disk. What they share is the stream of requests.
  reference_answer: After the first crash each of the others needed 120%. They broke down under the load. This is
    a cascading failure.
  difficulty: 3
- key: correlated-faults-connect-1
  concept: correlated-faults
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: A shop uses a managed database with a standby copy. The provider runs both. The shop wants to survive the
    loss of a whole building. Which question to the provider matters most?
  options:
  - text: How many patches do you install in a year?
    note: That says something about the work, but nothing about the loss of a building.
  - text: How large can our database become?
    note: A useful question, but it has nothing to do with this risk.
  - text: Are the two copies in different buildings?
    correct: true
  reference_answer: The provider does the daily work, but you have to know which faults the product covers. Two copies
    in one building share its power, its network and its fire.
  difficulty: 3
- key: reliability-distinguish-1
  concept: reliability
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: A shop promises the right price within 2 seconds. Is each event only a fault, or a failure?
  groups:
    Fault only:
    - A disk dies, and its mirror answers in time
    - A worker crashes, and a retry answers in 1 second
    - One network card breaks, the second takes over
    Failure:
    - All servers run, but prices are ten times too low
    - All servers run, but each page takes 30 seconds
    - Every page loads fast and shows yesterday's prices
  replies:
  - piece: A disk dies, and its mirror answers in time
    note: A part broke, and the promise held.
  - piece: A worker crashes, and a retry answers in 1 second
    note: The user still got the price in time.
  - piece: One network card breaks, the second takes over
    note: One part failed, and users saw nothing.
  - piece: All servers run, but prices are ten times too low
    note: Users get wrong prices, though nothing has crashed.
  - piece: All servers run, but each page takes 30 seconds
    note: The promise of 2 seconds is broken.
  - piece: Every page loads fast and shows yesterday's prices
    note: A price that is no longer right breaks the promise.
  reference_answer: Being up is not enough. A failure is a broken promise to users, whether or not any machine has stopped.
  difficulty: 3
- key: reliability-transfer-1
  concept: reliability
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: A ticket service promises that at most 0.1% of the requests in a month fail. This month will have 5 million
    requests. A crash has already made 3,000 fail. How many more may fail without breaking the promise?
  answer: 2000
  tolerance: 0
  unit: requests
  reference_answer: 0.1% of 5 million is 5,000. With 3,000 used, 2,000 are left. The crash was a fault, and so far not
    a failure of the monthly promise.
  difficulty: 3
- key: redundant-parts-distinguish-1
  concept: redundant-parts
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: fix
  prompt: A team plans how to recover. It treats a live mirror as if it were a backup. Find that line and fix it.
  lines:
  - A mirror on a second server repeats each write at once.
  - A backup is made each night and kept for 30 days.
  - If the main disk dies, we switch to the mirror.
  - If a command empties a table, we switch to the mirror.
  wrong: 3
  fix: If a command empties a table, we restore a backup.
  decoys:
  - If a command empties a table, we restart the mirror.
  - If a command empties a table, we add a second mirror.
  replies:
  - piece: If a command empties a table, we restart the mirror.
    note: After a restart the mirror still holds the empty table.
  - piece: If a command empties a table, we add a second mirror.
    note: A new mirror copies the empty table too.
  reference_answer: A mirror covers a broken machine. It copies a bad command at once, so only an older state helps there.
  difficulty: 3
- key: redundant-parts-transfer-1
  concept: redundant-parts
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: order
  prompt: A café takes card payments over a fixed internet line and has a mobile router as a spare. Plan a drill that
    shows whether the spare really works.
  items:
  - Pick a quiet hour and tell the staff
  - Unplug the fixed line
  - Try a small card payment
  - Plug the fixed line back in
  decoys:
  - Wait for the line to fail on a busy day
  replies:
  - piece: Wait for the line to fail on a busy day
    note: That is not a drill. A spare that fails then costs you the day.
  - piece: Unplug the fixed line
    before: Pick a quiet hour and tell the staff
    note: A drill without warning in a busy hour can lose real sales.
  - piece: Try a small card payment
    before: Unplug the fixed line
    note: With the fixed line still in, the payment does not test the spare.
  - piece: Plug the fixed line back in
    before: Try a small card payment
    note: Then the payment goes over the fixed line again and proves nothing.
  reference_answer: A spare is only known to work after somebody has used it. Test it at a time when a problem costs little,
    then go back.
  difficulty: 3
- key: correlated-faults-distinguish-1
  concept: correlated-faults
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Several servers went down together. Did one outside cause hit them all, or did trouble spread from one to the
    next?
  groups:
    One shared cause:
    - A power strip trips, and both servers on it stop
    - A leap day bug stops every server at midnight
    - A bad setting is sent to all servers at once
    Spreads in turn:
    - One server dies, and its load sinks the next one
    - A stuck service makes callers wait, then their callers
    - Retries pile up and knock over one server after another
  replies:
  - piece: A power strip trips, and both servers on it stop
    note: Both hang on the same strip.
  - piece: A leap day bug stops every server at midnight
    note: All run the same code on the same date.
  - piece: A bad setting is sent to all servers at once
    note: One mistake reaches all of them directly.
  - piece: One server dies, and its load sinks the next one
    note: The second fails because the first did.
  - piece: A stuck service makes callers wait, then their callers
    note: Each layer is blocked by the one below.
  - piece: Retries pile up and knock over one server after another
    note: Each fall adds load to those left.
  reference_answer: A shared cause is removed by not sharing it. A spreading fault is stopped by spare room, limits on
    retries and refusing load early.
  difficulty: 3
- key: correlated-faults-transfer-1
  concept: correlated-faults
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: An office has two internet providers. Each fails on its own 1% of the time. Both also use one cable in the street,
    which is cut 0.1% of the time. All of this is independent. What percentage of the time is the office offline? Give
    two decimals.
  answer: 0.11
  tolerance: 0.004
  unit: '%'
  reference_answer: The cable is cut 0.1% of the time. In the other 99.9%, both fail together 1% × 1% of the time. 0.1
    + 0.999 × 0.01 = 0.11%, about eleven times the 0.01% without the cable.
  difficulty: 3
---

## The mains fail, the lights stay on {#reliability}
<!-- locator: Idea 1 -->
<!-- concept: reliability -->
<!-- level: beginner -->

At two in the morning the mains fail in a hospital. After a few seconds a generator starts, and the lights are on again. The patients sleep on.

Something did break. But the hospital went on doing its job.

Two words keep this apart:

- A **fault** is one part that goes wrong. The mains failed.
- A **failure** is when the whole no longer does its job for the people who use it. That did not happen.

In software it is the same. A server crashes: that is a fault. Customers cannot order: that is a failure. You cannot prevent every fault. You can build so that a fault does not turn into a failure.

<!-- level: intermediate -->

In the hospital the mains failed and the patients were fine. Here is a shop with two application servers behind a **load balancer**, which spreads the requests.

- 10:00:00. Server 1 crashes. This is a **fault**.
- The balancer asks each server every 5 seconds: "Are you well?" After two missed answers it stops using a server.
- 10:00:10. It has missed two answers from server 1. From now on, server 2 gets every request.

In those 10 seconds, about half of the requests went to a dead server. If the balancer tries them again on server 2, customers see a short delay. If not, some see an error, and for them it was a **failure**.

A part without a spare, whose fault stops everything, is a **single point of failure**. If both servers use one database, the database may be one.

<!-- level: advanced -->

What counts as a failure depends on what was promised. "Prices load within one second" and "prices load" are different promises. Without a written target, nobody can say whether a slow evening was a failure.

The two words also depend on where you stand. The disk fails, which is a failure of the disk. For the database it is a fault in one part. If the database stops, that is its failure, and a fault for the shop. In the literature a third word stands in between: an *error* is the wrong state inside a part, before anybody outside notices.

No system tolerates every fault. State which ones you plan for and how many at once, for example "any one server". Some faults cannot be tolerated at all: if data has leaked, no spare brings it back. There, prevention is the only way.


## A spare that really helps {#redundant-parts}
<!-- locator: Idea 2 -->
<!-- concept: redundant-parts -->
<!-- level: beginner -->

The hospital has a generator. Is that enough? Ask three questions:

- **Does anybody notice** that the mains have failed? A sensor has to start the generator.
- **Does the switch work?** The hospital must be connected to the generator, and not to the dead line.
- **Is the generator ready, and strong enough?** An empty tank helps nobody. Neither does a generator that can only run half of the building.

If one answer is no, the lights go out, although there was a spare.

A second server is like the generator. Buying it is the easy part.

<!-- level: intermediate -->

Like a generator, a spare server must be strong enough. Three servers can each handle 100 requests per second, and 240 arrive.

- All three up: 240 ÷ 3 = 80 each. That fits.
- One crashes: 240 ÷ 2 = 120 each. That is more than 100. Requests pile up, and soon the whole service is slow or down.
- With four servers, one crash leaves 80 each. That fits.

The rule is called **N + 1**: count how many parts the load needs, N, then add one.

The path from fault to rescue has several steps: the fault is **detected**, the balancer **switches**, the others **take over**. Each step can fail. So switch a server off on purpose, on a quiet morning, and watch what happens.

<!-- level: advanced -->

Gunawi and others studied 597 outages of 32 internet services (2016). They asked why outages still happen when spares are everywhere. Their answer: the whole recovery chain has to work. Detection, the code that switches, and the spare itself were each the weak link in some of the outages.

Recovery code runs rarely, so its bugs stay hidden. That is the idea behind **chaos engineering**: cause faults on purpose, in a controlled way, and see whether users notice.

Spares also bring work. A spare for a server without data is simple. A spare for a database must hold the same data, and somebody has to decide which of the two is in charge. A later module is about that.

A spare is not always worth its price. If a tool may be down for an hour and a restore takes 20 minutes, a tested backup is enough.


## One cause, many victims {#correlated-faults}
<!-- locator: Idea 3 -->
<!-- concept: correlated-faults -->
<!-- level: beginner -->

A house has two lifts. If one breaks, you take the other.

Then the power fails, and both lifts stop. The second lift was a good spare for a broken motor. It is no spare for a missing current, because both hang on the same line.

When one cause hits several parts at once, the faults are **correlated**.

Computers share many things too:

- the same power line or network cable
- the same software, with the same bug
- the same settings, typed by the same person

So ask of each spare: what does it share with the part it replaces?

<!-- level: intermediate -->

Two lifts on one line stop together. Now the numbers. Say each server is down 1% of the time.

- If three servers fail **independently**, all are down together in 0.01 × 0.01 × 0.01, which is 1 in 1,000,000.
- Now all three hang on one power supply that is down 1 in 1,000. Then all three are down at least that often. The estimate was wrong by a factor of 1,000.

The bigger danger is what you change yourself. A new release with a bug goes to all servers, and all of them crash.

What helps:

- put copies in different racks or buildings
- release to one server first, watch it, then go on
- be able to go back quickly

<!-- level: advanced -->

Faults can also pass from one part to the next. Three servers each run at 80% of their capacity. One crashes, and the others get 120%. They crash too. Nothing was shared except the load. This is a **cascading failure**, and retries make it worse, because each failed request comes back.

A slow release catches only what shows up while you watch. A counter that overflows after 40 days passes every test of one hour. A certificate that expires hits all servers on the same day, whenever they were installed.

Full independence is hardly possible. Copies share an operating system, a time service, a team. So name the shared causes that remain.

**Where the picture breaks down:** mains and generator are two different machines with different weak points. Spare servers are usually exact copies. A generator does not copy the fault of the mains, but server 2 runs the same bug as server 1.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- Designing Data-Intensive Applications: the opening part, on reliability.
- [Why Does the Cloud Stop Computing?](https://ucare.cs.uchicago.edu/pdf/socc16-cos.pdf) by Gunawi and others: hundreds of outages, and why spares did not prevent them.
- [Principles of Chaos Engineering](https://principlesofchaos.org/): testing recovery by causing faults on purpose.
