---
slug: the-last-item-in-two-shops
title: The last item in two shops
objectives:
- Describe what each side of a broken network knows and does not know
- Say exactly what the CAP theorem covers and what it does not
- Decide for each operation whether it may go on during a partition
concepts:
- network-partitions
- availability-or-consistency
- coordination-by-operation
exercises:
- key: network-partitions-do-1
  concept: network-partitions
  kind: check
  dimension: comprehension
  format: choice
  prompt: Two shops share a stock of 5 lamps. Each has a list, and they call each other after every sale. At 14:00,
    the line goes dead. North sells 2 lamps, and South sells 1. North's list now says 3, and South's list says 4.
    How many lamps are really left?
  options:
  - text: '3'
    note: This is what North believes. North has not heard of the sale in South.
  - text: '2'
    correct: true
  - text: '4'
    note: This is what South believes. South has not heard of the two sales in North.
  reference_answer: 5 - 2 - 1 = 2. Neither list is right, and neither shop can notice it. Each has kept its own list
    without a mistake.
  difficulty: 1
- key: network-partitions-do-2
  concept: network-partitions
  kind: check
  dimension: application
  format: blanks
  prompt: A database runs in two regions, North and South. Each region has servers and customers of its own. At 10:00,
    the network between the regions breaks. The price of ALD is 24 in both.
  text: 'At 10:01, a customer in North sets the price to 25. The servers in South still hold {{24}}.

    The servers in South notice only that no {{messages}} arrive from North.

    For South, this looks just as if North had {{crashed}}.

    In truth, North is running and {{serves customers}}.'
  decoys:
  - '25'
  - errors
  - agreed
  - has shut itself down
  replies:
  - piece: '25'
    gap: 1
    note: How should the new price get to South?
  - piece: errors
    gap: 2
    note: Who would send them? The line is dead in both directions.
  - piece: agreed
    gap: 3
    note: South has heard nothing at all, so no agreement either.
  - piece: has shut itself down
    gap: 4
    note: A customer in North has just set a price.
  reference_answer: With a crash, one side is silent and does nothing. With a partition, one side is silent and *goes
    on working*. That is what makes it dangerous.
  difficulty: 2
- key: network-partitions-do-3
  concept: network-partitions
  kind: check
  dimension: application
  format: sort
  prompt: 'A cluster of 5 servers keeps its data by majority. The network breaks: 3 servers are in North and 2 in
    South. All five are running. Which statements are true during the break?'
  groups:
    'True':
    - A write in North can still be confirmed
    - A server in South can still answer with old data
    - South cannot tell whether North has crashed
    'False':
    - A write in South can still be confirmed
    - All customers in South notice the break at once
  replies:
  - piece: A write in North can still be confirmed
    note: 3 of 5 servers are on this side.
  - piece: A server in South can still answer with old data
    note: It holds a copy. Whether it should answer is a decision of the design.
  - piece: South cannot tell whether North has crashed
    note: All it sees is silence.
  - piece: A write in South can still be confirmed
    note: A majority of 5 is 3. How many servers does South have?
  - piece: All customers in South notice the break at once
    note: Somebody who only reads prices from a copy may notice nothing.
  reference_answer: The break lies between servers. What the customers feel depends on what they want to do and on
    which side they are.
  difficulty: 2
- key: network-partitions-do-4
  concept: network-partitions
  kind: check
  dimension: comprehension
  format: choice
  prompt: 'A manager says: "We bought two separate network lines. So we no longer need a plan for partitions." What
    is the best answer?'
  options:
  - text: Partitions are now rarer, but still possible
    correct: true
  - text: That is right, since two lines never fail together
    note: One wrong setting or one digger can hit both. Such faults are often correlated.
  - text: The lines do not matter, since only crashes count
    note: Two lines do prevent many breaks. They just do not prevent all of them.
  reference_answer: And software can cut machines off too, for example a wrong firewall rule. So the question "What
    do we do then?" always needs an answer.
  difficulty: 2
- key: availability-or-consistency-do-1
  concept: availability-or-consistency
  kind: check
  dimension: comprehension
  format: choice
  prompt: 'Two shops share the last lamp. They have agreed: "If the line is dead, only North may sell it." Now the
    line is dead, and Ben asks for the lamp in South. What should South say?'
  options:
  - text: '"Yes, it is yours. I will tell North this evening."'
    note: North may be selling the same lamp at this moment, as agreed.
  - text: '"No, the lamp has been sold to somebody else."'
    note: South does not know that. The lamp may still be in North.
  - text: '"I cannot promise it now. Please try later."'
    correct: true
  reference_answer: The honest answer is neither yes nor no. South is open, and still it has to turn Ben away. This
    is the price for selling each lamp only once.
  difficulty: 1
- key: availability-or-consistency-do-2
  concept: availability-or-consistency
  kind: check
  dimension: application
  format: blanks
  prompt: North and South each hold a copy of the price, 24. The line between them is dead. A customer sets the price
    to 25 in North and gets the answer "saved". After that, Ben asks South for the price.
  text: 'South has not heard of the change. If South answers, it can only say {{24}}.

    But a system that acts like one copy would have to say {{25}}.

    So South has two choices. It can answer and break {{consistency}}.

    Or it can refuse to answer and give up {{availability}}.'
  decoys:
  - '26'
  - durability
  - the partition
  replies:
  - piece: '26'
    gap: 1
    note: Nobody has ever set this price.
  - piece: durability
    gap: 3
    note: No confirmed data is lost. North still has the new price.
  - piece: the partition
    gap: 4
    note: South cannot give up the partition. It is a fault that has happened.
  - piece: '25'
    gap: 1
    note: How should South know the new price?
  - piece: '24'
    gap: 2
    note: The change had been confirmed before Ben asked.
  reference_answer: This little story is nearly the whole proof of the CAP theorem. No clever program can help, because
    South lacks the information.
  difficulty: 2
- key: availability-or-consistency-do-3
  concept: availability-or-consistency
  kind: check
  dimension: application
  format: sort
  prompt: The CAP theorem uses its words in a narrow sense. Which statements does it make, and which does it not make?
  groups:
    CAP says this:
    - During a partition, a system cannot always answer and also act like one copy
    - Available means that every working node answers each request
    CAP does not say this:
    - A system must give up consistency all of the time
    - A database that is up 99.99% of the time is available in the sense of CAP
    - Slow networks force you to use old data
  replies:
  - piece: During a partition, a system cannot always answer and also act like one copy
    note: This is the theorem in one sentence.
  - piece: Available means that every working node answers each request
    note: A single working node that has to refuse is enough to break this.
  - piece: A system must give up consistency all of the time
    note: The theorem speaks about the time of a partition. What happens before and after?
  - piece: A database that is up 99.99% of the time is available in the sense of CAP
    note: One is measured over a year. The other asks whether *every* working node answers, whatever happens to the
      network.
  - piece: Slow networks force you to use old data
    note: Slowness is a different trade. The theorem is about messages that do not arrive.
  reference_answer: The theorem is right, and it says less than many people think. Most design decisions are about
    things outside of it, above all about waiting time.
  difficulty: 3
- key: availability-or-consistency-do-4
  concept: availability-or-consistency
  kind: check
  dimension: comprehension
  format: choice
  prompt: 'A slide says: "Consistency, availability, partition tolerance: pick two of three." What is misleading about
    this?'
  options:
  - text: A partition is a fault that happens, not an option you pick
    correct: true
  - text: You can have all three of them if the servers are fast enough
    note: During a partition, speed does not help. The information cannot get across.
  - text: You can have one of the three at most, and never two of them
    note: Without a partition, a system can be consistent and answer everybody.
  reference_answer: 'A system on a network must expect partitions. So the real question is narrower: *while* the network
    is broken, which requests do you refuse, and which do you answer with possibly old data?'
  difficulty: 3
- key: coordination-by-operation-do-1
  concept: coordination-by-operation
  kind: check
  dimension: comprehension
  format: choice
  prompt: 'Two shops have shared out 10 lamps: 6 for North and 4 for South. Each may sell its own lamps without calling
    the other. The line is dead. South has sold its 4, and North has 3 left. A customer asks for a lamp in South.
    What must South do?'
  options:
  - text: Sell one, since there are 3 left in North
    note: South does not know this number. And North may sell these 3 at any moment.
  - text: Sell one, since North sells fewer than South
    note: South cannot see how fast North is selling. The line is dead.
  - text: Refuse for now, although 3 lamps are left
    correct: true
  reference_answer: Sharing out in advance lets both shops go on during the break. It does not solve everything. One
    side can run out while the other has some left.
  difficulty: 2
- key: coordination-by-operation-do-2
  concept: coordination-by-operation
  kind: check
  dimension: application
  format: blanks
  prompt: A shop has 10 lamps for two regions. Before anything breaks, it gives each region a right to sell 5. Then
    the network breaks. North sells 3 lamps, and South sells 5.
  text: 'No sale needed a call to the other region. No lamp was promised twice.

    North may still sell {{2}} lamps during the break.

    South has used up its rights and must {{refuse}} the next order.

    In both regions together, {{8}} lamps are sold, and that can never become more than {{10}}.'
  decoys:
  - '5'
  - accept
  - '7'
  replies:
  - piece: '5'
    gap: 1
    note: This was the number of rights before the 3 sales.
  - piece: accept
    gap: 2
    note: All of its 5 rights are used. The other rights belong to North.
  - piece: '7'
    gap: 3
    note: Add up the sales of both regions.
  - piece: '5'
    gap: 4
    note: This is the limit for one region. What is the limit for both together?
  reference_answer: The two regions talked to each other *before* the break, when they shared out the lamps. After
    that, each could decide alone.
  difficulty: 2
- key: coordination-by-operation-do-3
  concept: coordination-by-operation
  kind: check
  dimension: application
  format: sort
  prompt: A shop runs in two regions that cannot reach each other at the moment. For each operation, may both regions
    simply go on, or do they need each other first?
  groups:
    Both may go on:
    - Show the product pages
    - Add a new review to a lamp
    - Put a lamp into a shopping basket
    They need each other:
    - Give out a user name that must be unique
    - Confirm the sale of the last lamp
  replies:
  - piece: Show the product pages
    note: A page that is a few minutes old does no harm.
  - piece: Add a new review to a lamp
    note: Later, simply keep all reviews from both sides.
  - piece: Put a lamp into a shopping basket
    note: A basket promises nothing. The stock is checked at the checkout.
  - piece: Give out a user name that must be unique
    note: Both sides could give the same name to two people.
  - piece: Confirm the sale of the last lamp
    note: Both sides see one lamp and would both sell it.
  reference_answer: 'Ask: if both sides do this at the same time and we put the results together, is a rule broken?
    If not, there is no need to talk first.'
  difficulty: 2
- key: coordination-by-operation-do-4
  concept: coordination-by-operation
  kind: check
  dimension: comprehension
  format: choice
  prompt: A shop takes orders in both regions during a break and marks them "pending". After the break, it checks
    the stock and cancels some orders with an apology and a voucher. When is this a bad choice?
  options:
  - text: When a wrong promise cannot be made good again
    correct: true
  - text: When there are more than two regions in the system
    note: The method works with any number of regions. There may be more cancellations.
  - text: When the products in the shop cost very little
    note: Then an apology is cheap. This is where the method works best.
  reference_answer: For a lamp, an apology will do. For the last dose of a medicine, it will not. How bad an error
    is cannot be decided by the database. That is a question for the business.
  difficulty: 3
- key: network-partitions-recall-1
  concept: network-partitions
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What is a *network partition*?
  options:
  - text: The data is split into shards on several machines
    note: This is sharding. In some systems a shard is called a partition too, which confuses many people.
  - text: One machine has crashed and no longer sends anything
    note: In a partition, the machines on both sides are running.
  - text: Groups of machines run but cannot reach each other
    correct: true
  reference_answer: It is a fault and not a plan. It can last for seconds or for hours.
  difficulty: 1
- key: network-partitions-recall-2
  concept: network-partitions
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Why is a partition harder to handle than the crash of one side?
  options:
  - text: The data on both of the sides is deleted
    note: No data is lost by the break itself. The trouble comes from what both sides do next.
  - text: Both sides may go on and change data
    correct: true
  - text: It always lasts longer than a crash
    note: It may be over in a few seconds. The length is not the point.
  reference_answer: A crashed machine at least does nothing wrong. A machine that is cut off goes on serving its customers.
  difficulty: 1
- key: network-partitions-solve-1
  concept: network-partitions
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: Two shops share a stock of 12 lamps. The line between them is dead from 13:00 to 15:00. In this time, North
    sells 4 lamps and South sells 3. Neither list contains the sales of the other shop. What number does the list
    in South show at 15:00, before the line works again?
  answer: 9
  tolerance: 0
  unit: lamps
  reference_answer: 'South knows only its own sales: 12 - 3 = 9. In truth, 12 - 4 - 3 = 5 are left. When the line
    is back, both shops must exchange their *sales* and not just their numbers.'
  difficulty: 2
- key: network-partitions-solve-2
  concept: network-partitions
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: After a break in the network, two regions bring their stock up to date. Before the break, both had 20 lamps.
    North then sold 3 and shows 17. South sold 5 and shows 15. One line of the plan gives a wrong stock. Find it and
    fix it.
  lines:
  - Wait until both regions can reach each other
  - Send the list of all sales to the other region
  - Take the lower of the two numbers, 15
  - Save the same stock in both regions
  wrong: 2
  fix: Take all 8 sales off the old stock, which gives 12
  decoys:
  - Take the higher of the two numbers, 17
  - Take the average of the two numbers, 16
  replies:
  - piece: Take the higher of the two numbers, 17
    note: Then the 5 sales of South would be forgotten.
  - piece: Take the average of the two numbers, 16
    note: An average of two wrong numbers. 8 lamps were sold.
  reference_answer: The lower number leaves out the 3 sales in North. Without the old stock of 20, the numbers 17
    and 15 could not be merged at all. Lists of events always can.
  difficulty: 2
- key: network-partitions-solve-3
  concept: network-partitions
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: 'A data centre in Oslo and one in Rome lose their connection. Both go on working. A monitor in Rome reports:
    "Oslo has crashed."'
  typed: true
  accept:
  - - Partition
    - PARTITION
    - split
    - Split
    - SPLIT
    - partitioning
    - Partitioning
    - PARTITIONING
    - netsplit
    - Netsplit
    - NETSPLIT
    - net split
    - Net split
    - NET SPLIT
    - partitions
    - Partitions
    - PARTITIONS
    - break
    - Break
    - BREAK
    - cut
    - Cut
    - CUT
    - separation
    - Separation
    - SEPARATION
  - - Heartbeats
    - HEARTBEATS
    - messages
    - Messages
    - MESSAGES
    - signs of life
    - Signs of life
    - SIGNS OF LIFE
    - heartbeat
    - Heartbeat
    - HEARTBEAT
    - answers
    - Answers
    - ANSWERS
    - replies
    - Replies
    - REPLIES
    - signals
    - Signals
    - SIGNALS
    - message
    - Message
    - MESSAGE
    - packets
    - Packets
    - PACKETS
    - responses
    - Responses
    - RESPONSES
  - - Two
    - TWO
    - '2'
  text: 'The machines in both places are running and cannot reach each other. This is called a network {{partition}}.

    The monitor is wrong. It has only noticed that no {{heartbeats}} arrive.

    If Rome now makes itself the leader and Oslo goes on as the leader, there are {{two}} leaders.'
  decoys:
  - crash
  - errors
  - 'no'
  replies:
  - piece: crash
    gap: 1
    note: All machines are running.
  - piece: errors
    gap: 2
    note: Nothing at all arrives from Oslo. What is a monitor waiting for?
  - piece: 'no'
    gap: 3
    note: Rome has just made itself the leader, and Oslo has not stopped.
  reference_answer: 'This is split brain. If a new leader needs a majority of all servers, it cannot happen: only
    one side can have that.'
  difficulty: 2
- key: availability-or-consistency-recall-1
  concept: availability-or-consistency
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does "consistency" mean in the CAP theorem?
  options:
  - text: The data obeys all the rules of the application
    note: This is the C in ACID. The two share a letter and little else.
  - text: The system acts as if there were one copy
    correct: true
  - text: All of the copies become equal at some time
    note: That is eventual consistency. It is a much weaker promise.
  reference_answer: In the proof of Gilbert and Lynch, it is linearizability of a single value that can be read and
    written.
  difficulty: 2
- key: availability-or-consistency-recall-2
  concept: availability-or-consistency
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does "availability" mean in the CAP theorem?
  options:
  - text: Every working node answers each request
    correct: true
  - text: The system is up for 99.9% of the year
    note: That is a measured value. In the theorem, there is no percentage.
  - text: At least one of the nodes still answers
    note: That is much weaker. In the theorem, *no* working node may refuse.
  reference_answer: There is no limit on how long the answer may take, but it has to come. This makes the word both
    stricter and looser than in daily use.
  difficulty: 2
- key: availability-or-consistency-solve-1
  concept: availability-or-consistency
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A database has one leader in North and a follower in South. The network between them is broken. Customers
    in South can reach only the follower. The database refuses their writes and also their reads. What does it keep,
    and what does it give up?
  options:
  - text: It keeps availability and gives up consistency
    note: Customers in South get no answers, although the follower is running.
  - text: It keeps both, since North works without a limit
    note: The customers in South count too. A working node there refuses them.
  - text: It keeps consistency and gives up availability
    correct: true
  reference_answer: If the follower answered reads with its old data, it would be the other way round for these reads.
    So a system can decide differently for each operation.
  difficulty: 2
- key: availability-or-consistency-solve-2
  concept: availability-or-consistency
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: Two regions hold the stock of a shop. The network between them breaks. The shop has to choose what happens
    to orders for the last lamp.
  typed: true
  accept:
  - - Twice
    - TWICE
    - two times
    - Two times
    - TWO TIMES
    - 2 times
    - 2 TIMES
    - more than once
    - More than once
    - MORE THAN ONCE
    - double
    - Double
    - DOUBLE
    - twice over
    - Twice over
    - TWICE OVER
    - to two people
    - To two people
    - TO TWO PEOPLE
    - to two customers
    - To two customers
    - TO TWO CUSTOMERS
  - - Consistency
    - CONSISTENCY
    - linearizability
    - Linearizability
    - LINEARIZABILITY
    - linearisability
    - Linearisability
    - LINEARISABILITY
    - consistent
    - Consistent
    - CONSISTENT
    - the consistency
    - The consistency
    - THE CONSISTENCY
    - correctness
    - Correctness
    - CORRECTNESS
    - strong consistency
    - Strong consistency
    - STRONG CONSISTENCY
    - c
    - C
  - - Both
    - BOTH
    - both properties
    - Both properties
    - BOTH PROPERTIES
    - both of them
    - Both of them
    - BOTH OF THEM
    - the two
    - The two
    - THE TWO
    - consistency and availability
    - Consistency and availability
    - CONSISTENCY AND AVAILABILITY
    - availability and consistency
    - Availability and consistency
    - AVAILABILITY AND CONSISTENCY
  text: 'If both regions accept orders, the shop stays available. But the last lamp may be sold {{twice}}.

    If one region refuses orders, no lamp is sold too often. This keeps {{consistency}}.

    When the network works again, the choice is over. Then the shop can have {{both}}.'
  decoys:
  - never
  - partition
  - neither
  replies:
  - piece: never
    gap: 1
    note: Each region sees one lamp in its list. What will each of them do?
  - piece: partition
    gap: 2
    note: This is the fault, and nobody wants to keep it.
  - piece: neither
    gap: 3
    note: The regions can now ask each other before each answer.
  reference_answer: 'The theorem speaks only about the time of the break. On a normal day, the question is a different
    one: is it worth waiting for the other region?'
  difficulty: 2
- key: availability-or-consistency-solve-3
  concept: availability-or-consistency
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: A developer explains the CAP theorem to the team. One line is wrong. Find it and fix it.
  lines:
  - A partition is a fault that no network can rule out
  - During it, a node may lack the newest data
  - It must then refuse, or answer with possibly old data
  - So a system must always do without one of the two
  wrong: 3
  fix: So a system must do without one during a partition
  decoys:
  - So a system must do without partitions to have both
  - So a system must do without both during a partition
  replies:
  - piece: So a system must do without partitions to have both
    note: Partitions cannot be ruled out, as the first line says.
  - piece: So a system must do without both during a partition
    note: One of the two is still possible. The third line names both ways.
  reference_answer: As long as the network works, both are possible. What this costs is time, and CAP says nothing
    about that.
  difficulty: 3
- key: availability-or-consistency-solve-4
  concept: availability-or-consistency
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: The network works well. North and South are 80 ms apart. For each read, a team wonders whether to ask the
    other region first or to answer at once from its own copy. Which trade is this?
  options:
  - text: Availability against consistency, as in CAP
    note: Nothing is broken, and every request gets an answer. The question is how soon.
  - text: Waiting time against up-to-date data
    correct: true
  - text: Durability against waiting time, as with a log
    note: These are reads. Nothing can be lost here.
  reference_answer: 'You face this trade with each request, and partitions only now and then. Some authors speak of
    PACELC: if there is a partition, choose A or C; *else*, choose latency or C.'
  difficulty: 3
- key: coordination-by-operation-recall-1
  concept: coordination-by-operation
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: How should a team choose between going on and refusing during a partition?
  options:
  - text: Once for the whole system, for the sake of clarity
    note: Then either the product pages go down or the last lamp is sold twice.
  - text: For each operation, by the harm it could do
    correct: true
  - text: By the size of the data that each operation changes
    note: One byte can hold the right to the last lamp. Size does not matter.
  reference_answer: Reading a product page and selling the last item are in the same system, and they need different
    answers.
  difficulty: 1
- key: coordination-by-operation-recall-2
  concept: coordination-by-operation
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Which test shows that two sides may carry out an operation without asking each other?
  options:
  - text: Any merged result still obeys all the rules
    correct: true
  - text: Both of the sides do it at the same moment
    note: They cannot know this, and it would not help.
  - text: Both sides have the same number of servers
    note: The number of servers says nothing about the rules of the data.
  reference_answer: '"Add a review" passes this test. "Take one off the stock, which must not fall below zero" does
    not.'
  difficulty: 2
- key: coordination-by-operation-solve-1
  concept: coordination-by-operation
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: 'A concert has 100 tickets left for three regions. They are shared out: 50 for North, 30 for South and 20
    for East. Then all connections between the regions break. During the break, 60 people in North, 10 in South and
    25 in East want one ticket each. Each region sells only its own share. How many tickets are sold?'
  answer: 80
  tolerance: 0
  unit: tickets
  reference_answer: North sells 50, South 10 and East 20. That makes 80. 15 people are turned away, although 20 tickets
    are left in South. That is the price of deciding without asking.
  difficulty: 3
- key: coordination-by-operation-solve-2
  concept: coordination-by-operation
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: 'A bank runs in two regions that cannot reach each other. The rule is: a balance must never fall below zero.
    Which operation is safe on both sides at the same time?'
  options:
  - text: Taking money out
    note: Each side may see 50 dollars and pay out 50.
  - text: Closing an empty account
    note: The other side may be paying money in at this moment.
  - text: Paying money in
    correct: true
  reference_answer: Payments in only raise the balance. Whatever is added on the other side, the balance stays at
    zero or above. Whether an operation is safe depends on the operation *and* on the rule.
  difficulty: 3
- key: coordination-by-operation-solve-3
  concept: coordination-by-operation
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: A shop writes down what its two regions do while the network between them is broken. One line can lead to
    a promise that the shop cannot keep. Find it and fix it.
  lines:
  - Product pages are shown from the nearest copy
  - New reviews are saved locally and merged later
  - The last lamp is sold by both regions
  - New user names are given out by the side with a majority
  wrong: 2
  fix: The last lamp is sold by one agreed region only
  decoys:
  - The last lamp is sold by the region that is asked first
  - The last lamp is sold by the region with the faster clock
  replies:
  - piece: The last lamp is sold by the region that is asked first
    note: Neither region knows whether the other one was asked before it.
  - piece: The last lamp is sold by the region with the faster clock
    note: Neither region can see the clock of the other now.
  reference_answer: The decision who may sell has to be made before the break. During the break, it is too late to
    talk.
  difficulty: 2
- key: coordination-by-operation-solve-4
  concept: coordination-by-operation
  kind: end_check
  stage: apply
  dimension: application
  format: order
  prompt: A shop lets both regions take orders during a break in the network and puts things right afterwards. There
    is one lamp. Put the events in order.
  items:
  - The network between the regions breaks
  - Both regions accept an order for the lamp as "pending"
  - The network works again
  - The regions exchange their orders
  - The shop finds two orders for one lamp
  - One customer gets the lamp, the other an apology
  decoys:
  - Both customers are told that the lamp is on its way
  replies:
  - piece: Both customers are told that the lamp is on its way
    note: There is one lamp. "Pending" was chosen in order not to promise this.
  - piece: The regions exchange their orders
    before: The network works again
    note: Without the network, nothing can be exchanged.
  - piece: The shop finds two orders for one lamp
    before: The regions exchange their orders
    note: Before that, each region knows only its own order.
  - piece: One customer gets the lamp, the other an apology
    before: The shop finds two orders for one lamp
    note: Until the conflict is noticed, there is no reason to apologise.
  reference_answer: 'The conflict was not avoided but moved to a later time. For that, the wording "pending" matters:
    it keeps the shop honest.'
  difficulty: 2
- key: coordination-by-operation-solve-5
  concept: coordination-by-operation
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: A team goes through its operations for the case of a partition.
  typed: true
  accept:
  - - Quota
    - QUOTA
    - share
    - Share
    - SHARE
    - allocation
    - Allocation
    - ALLOCATION
    - budget
    - Budget
    - BUDGET
    - allotment
    - Allotment
    - ALLOTMENT
    - reserve
    - Reserve
    - RESERVE
    - escrow
    - Escrow
    - ESCROW
    - allowance
    - Allowance
    - ALLOWANCE
    - reservation
    - Reservation
    - RESERVATION
    - contingent
    - Contingent
    - CONTINGENT
    - part
    - Part
    - PART
  - - Compensation
    - COMPENSATION
    - compensating action
    - Compensating action
    - COMPENSATING ACTION
    - compensating transaction
    - Compensating transaction
    - COMPENSATING TRANSACTION
    - correction
    - Correction
    - CORRECTION
    - making good
    - Making good
    - MAKING GOOD
    - compensating step
    - Compensating step
    - COMPENSATING STEP
    - remedy
    - Remedy
    - REMEDY
  - - Coordination
    - COORDINATION
    - agreement
    - Agreement
    - AGREEMENT
    - consensus
    - Consensus
    - CONSENSUS
    - communication
    - Communication
    - COMMUNICATION
    - contact
    - Contact
    - CONTACT
    - talking
    - Talking
    - TALKING
    - consultation
    - Consultation
    - CONSULTATION
    - synchronisation
    - Synchronisation
    - SYNCHRONISATION
    - synchronization
    - Synchronization
    - SYNCHRONIZATION
    - a majority
    - A majority
    - A MAJORITY
    - cooperation
    - Cooperation
    - COOPERATION
  text: 'Each region gets a fixed share of the stock in advance, a so-called {{quota}}. So it can sell without asking.

    If too much was promised all the same, a refund or an apology is a {{compensation}} for the customer.

    A unique user name cannot be shared out like this, so its assignment needs {{coordination}} between the regions.'
  decoys:
  - backup
  - rollback
  - caching
  replies:
  - piece: backup
    gap: 1
    note: A backup is a copy for emergencies. Here, each region gets a right to a part of the stock.
  - piece: rollback
    gap: 2
    note: The order was confirmed long ago. It can only be balanced by a new step.
  - piece: caching
    gap: 3
    note: A cache holds a copy that may be old. What do two regions need before both can be sure?
  reference_answer: 'Share out, put right later, or ask first: these three ways cover most cases.'
  difficulty: 3
- key: availability-or-consistency-connect-1
  concept: availability-or-consistency
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: A cluster of 5 servers uses Raft. The network splits it into 3 and 2. Each customer can reach only one of
    the two sides. How does CAP describe this cluster during the break?
  options:
  - text: Available, since the side with three servers goes on
    note: Most customers would call it so. In the narrow sense of CAP, *every* working node must answer.
  - text: Not available, since two working servers refuse
    correct: true
  - text: Not consistent, since the two servers are now behind
    note: They refuse to confirm anything, so nobody is misled by them.
  reference_answer: 'In practice, this cluster is very useful: it goes on as long as a majority is connected. This
    shows how far the word in the theorem is from daily use.'
  difficulty: 4
- key: coordination-by-operation-connect-2
  concept: coordination-by-operation
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: After a break, two regions merge their data. Which kind of record is the easiest to merge without losing
    anything?
  options:
  - text: A single number that shows the present stock
    note: 17 and 15 alone do not show how many were sold on each side.
  - text: The latest state, chosen by its timestamp
    note: One side wins, and the changes of the other are gone. And clocks disagree.
  - text: A list of events with unique numbers
    correct: true
  reference_answer: Put both lists together and drop repeated numbers. The stock can then be worked out again. This
    is why an event history is so useful in a distributed system.
  difficulty: 3
- key: network-partitions-distinguish-1
  concept: network-partitions
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: A shop runs on two servers. Server South goes silent for an hour. In one story the network between them
    broke, in the other South crashed. Which lines fit which story?
  groups:
    Network broke:
    - South sells lamps during the hour
    - Afterwards two sets of sales must be merged
    South crashed:
    - South's stock stays as it was all hour
    - South must start again before it serves
  replies:
  - piece: South sells lamps during the hour
    note: Only a running server can sell.
  - piece: Afterwards two sets of sales must be merged
    note: Both servers went on and changed data.
  - piece: South's stock stays as it was all hour
    note: A crashed server changes nothing.
  - piece: South must start again before it serves
    note: A server that was only cut off never stopped.
  reference_answer: Both look the same from outside. The difference is that a cut off server goes on working and
    changing data.
  difficulty: 3
- key: network-partitions-transfer-1
  concept: network-partitions
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: blanks
  prompt: Five servers, A to E, keep data by majority. After a fault at a switch, A reaches only B. B, C, D and
    E all reach each other.
  text: 'Counting itself, A reaches {{2}} servers.

    B reaches {{5}} servers.

    C, D and E together with B are {{a majority}}.

    A alone with B is {{a minority}}.'
  decoys:
  - '3'
  - '4'
  - a tie
  replies:
  - piece: '3'
    gap: 1
    note: A has one link, to B.
  - piece: '4'
    gap: 2
    note: B still has its link to A.
  - piece: a tie
    note: Five cannot split into equal halves.
  reference_answer: A partial break leaves B with links to everybody, while A with B is only a pair. The others
    are a majority without A.
  difficulty: 3
- key: availability-or-consistency-distinguish-1
  concept: availability-or-consistency
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: choice
  prompt: A database has copies on five nodes, and the network splits them into 3 and 2. All nodes run, and clients
    reach both sides. Which behaviour is available in the sense of CAP, but not consistent?
  options:
  - text: The side of 3 answers, and the side of 2 refuses
    note: Two working nodes refuse, so it is not available. Its answers stay correct.
  - text: Every node refuses until the network is whole
    note: No node gives an answer, so this is not available.
  - text: Every node answers, and some answers are old
    correct: true
  reference_answer: Available means that every working node answers each request. The smaller side cannot know the
    newest writes, so its answers may be old.
  difficulty: 3
- key: availability-or-consistency-transfer-1
  concept: availability-or-consistency
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: blanks
  prompt: A door lock in a cellar is cut off from the front desk. It holds an old list of valid cards. An hour ago
    the desk cancelled card 7, a lost one. The lock has not heard of this.
  text: 'If the lock goes by its old list, card 7 {{opens}} the door. It chose {{availability}}.

    If it opens for no card until the line is back, the owner of a valid card {{stays out}}. It chose {{consistency}}.'
  decoys:
  - does not open
  - durability
  - gets in
  replies:
  - piece: does not open
    gap: 1
    note: On the old list, card 7 is still valid.
  - piece: durability
    note: Durability is about keeping confirmed writes.
  - piece: gets in
    gap: 3
    note: A lock that opens for no card shuts out valid cards too.
  reference_answer: While the line is down, the lock cannot both serve everybody and follow the newest list.
  difficulty: 3
- key: coordination-by-operation-distinguish-1
  concept: coordination-by-operation
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: 'Two regions cannot reach each other. A club has two rules: at most 100 members, now 100 minus 1, and
    at least 2 admins, now exactly 2. For which operations may each region simply go on?'
  groups:
    Safe in both regions:
    - A member leaves the club
    - A member is made an admin
    Must coordinate:
    - A new member joins
    - An admin gives up the role
  replies:
  - piece: A member leaves the club
    note: Fewer members never break the upper limit.
  - piece: A member is made an admin
    note: More admins never break the lower limit.
  - piece: A new member joins
    note: Each region sees one free place, and both may fill it.
  - piece: An admin gives up the role
    note: Only 2 admins exist, so the rule breaks at once.
  reference_answer: The same kind of operation can be safe or unsafe. What counts is whether two regions together
    can break a rule.
  difficulty: 3
- key: coordination-by-operation-transfer-1
  concept: coordination-by-operation
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: fix
  prompt: Regions share a stock in advance, so that each can sell without asking, even during a break. No lamp may
    be sold twice, and every lamp should belong to a region. For 12 lamps and 3 regions, fix the wrong line.
  code: true
  lines:
  - 'def shares(stock, regions):'
  - '    part = stock'
  - '    return [part] * regions'
  wrong: 1
  fix: '    part = stock // regions'
  decoys:
  - '    part = stock // regions + 1'
  - '    part = stock - regions'
  replies:
  - piece: '    part = stock // regions + 1'
    note: Three shares of 5 are 15 lamps, but only 12 exist.
  - piece: '    part = stock - regions'
    note: Three shares of 9 are 27 lamps, far more than exist.
  reference_answer: Each region gets its own part, 12 // 3 = 4. Together that is 12, so no sale needs a call.
  difficulty: 3
---

## Two shops and a dead telephone line {#network-partitions}
<!-- locator: Idea 1 -->
<!-- concept: network-partitions -->
<!-- level: beginner -->

A firm has two shops, North and South. They share one stock of lamps. Each shop has a list. After each sale, it calls the other shop, and both cross out one lamp.

One afternoon, the telephone line goes dead.

Both shops are open. The lights are on, and customers come in. North sells a lamp and wants to call South. Nobody answers. South sells a lamp and wants to call North. Nobody answers.

From North, it looks as if South had closed. From South, it looks as if North had closed. Both are wrong.

With each sale, the two lists differ a little more. Neither shop has made a mistake.

Computers in two places are like these shops. If the network between them breaks, both groups go on running, but they cannot reach each other. This is called a **network partition**.

The word "partition" has a second meaning, a part of a table. That has nothing to do with this one.

<!-- level: intermediate -->

The shops are now two regions of a database. Both have servers and customers. The stock is 10 in both.

1. 10:00: the network between the regions breaks.
2. 10:01: North sells 2 lamps. North says **8**.
3. 10:02: South sells 1 lamp. South says **9**.
4. The true stock is **7**. No server knows this number.
5. 10:30: the network works again. The regions must bring 8 and 9 together.

From the two numbers alone, you cannot work out 7. You need the *sales*: 10 - 2 - 1.

What makes a partition special?

- **It looks like a crash.** South sees only silence.
- **It is not a crash.** The silent side goes on and changes data.
- **It can be partial.** A reaches B, and B reaches C, but A does not reach C. Or messages go through in one direction only.

It is seldom a cut cable alone. A wrong firewall rule, a faulty switch or an overloaded line has the same effect. For a program, even a very slow network is a partition, as soon as its timeout is over.

<!-- level: advanced -->

**How often does it happen?** Published numbers differ a lot, and most operators publish none. Within one data centre with doubled equipment, long breaks are rare. Between distant regions, they are more frequent. Bailis and Kingsbury collected many reported cases under the title "The network is reliable", which is meant ironically. A design should not depend on the exact number.

**What a side can do by itself.** It can find out how many servers it still reaches. If the cluster has 5 and it reaches 3, it holds the majority, and the other side cannot. This is the only knowledge that needs no contact. It is why consensus works in a partition, on one side.

**Two halves of equal size.** With 2 regions of 2 servers each, neither side has a majority, and both stop. A small fifth server in a third place helps. It can vote, and it need not serve customers.

**Testing.** You can cause partitions on purpose, for example with firewall rules in a test system. The most interesting moment is often not the break but the time after it, when both sides meet again.


## One lamp, two customers {#availability-or-consistency}
<!-- locator: Idea 2 -->
<!-- concept: availability-or-consistency -->
<!-- level: beginner -->

The line between the shops is still dead. Only **one** lamp is left. Both lists say "1".

Ana is in North and wants to buy it. At the same time, Ben is in South and wants to buy it too.

The shops have two possibilities.

**Both sell.** Ana is happy, and Ben is happy. Tomorrow, somebody must call one of them and apologise. There is only one lamp.

**One shop refuses.** South says: "I am sorry, I cannot check this at the moment." Nobody is promised too much. But Ben leaves with empty hands, although the shop is open.

There is no third way. As long as the line is dead, South *cannot* know what North is doing. Being clever does not help.

In a database, "acting as if there were one list" is called **consistency** here. "Always giving an answer" is called **availability**. During a partition, you cannot promise both. This is the core of the **CAP theorem**.

<!-- level: intermediate -->

The two shops become two servers, North and South. Look at a price in place of the lamp. It is 24 in both.

1. The network between them breaks.
2. Ana writes 25 in North. If North waits for South, it never answers. So it answers "saved".
3. Ben reads in South. The write has been confirmed, so a system that acts like **one copy** must say 25. South knows only 24.

South can

- **answer 24**: available, not consistent, or
- **refuse**: consistent, not available.

That is the idea of the proof by Gilbert and Lynch from 2002. Their words are narrow:

- *Consistent* means **linearizable**.
- *Available* means that **every** working node answers each request.
- *Partition* means that messages between nodes may be lost.

**It is not "pick two of three".** A partition is a fault and not an option. You cannot leave it out. The theorem says only: **while** the network is broken, you cannot guarantee both. Without a partition, you can have both. Then you pay with waiting time.

<!-- level: advanced -->

**What the theorem leaves out.** It speaks about one value, about linearizability and about one kind of fault. It says nothing about crashed nodes, slow answers, transactions or weaker guarantees. Read your own writes, for example, is often possible in a partition if each user stays with one copy.

**Labels that mislead.** People call databases "CP" or "AP". Many are neither. A database with one leader and followers that lag behind is not linearizable if you read from the followers. It is not available in the sense of CAP either, because a customer who is cut off from the leader cannot write. Kleppmann therefore advises against these labels.

**The author of the idea agrees.** Eric Brewer, who put CAP forward in 2000, wrote in 2012 that "two of three" was misleading. Partitions are rare, and there is little reason to give up C or A when there is none.

**The more frequent question.** Abadi's PACELC adds the normal case: *else*, choose between latency and consistency. A shop with regions 80 ms apart meets this question with each request.


## Decide before the line breaks {#coordination-by-operation}
<!-- locator: Idea 3 -->
<!-- concept: coordination-by-operation -->
<!-- level: beginner -->

The two shops sit down together. The line will fail again, that is certain. So they write a list for that day. What may each shop do without calling the other?

- *Show the catalogue:* yes. An old page does no harm.
- *Note down a customer's wish:* yes. We put the notes together later.
- *Sell a lamp:* it depends.

For the lamps, they have an idea. There are 10. They share them out **now**: 5 for North and 5 for South. Each shop may sell its own five without asking. If one runs out, it has to call.

For the one large mirror in the window, that does not work. It cannot be shared out. So they agree: only North may sell it.

So the question is not "Do we close, or do we go on?" The question is asked **for each task**.

In a system, this is the same. Asking the other side first is called **coordination**. Use it only where something would really go wrong without it.

<!-- level: intermediate -->

The list of the two shops becomes a table of operations. For each one, ask: **if both sides do it at the same time and we merge the results, is a rule broken?**

- **Read a product page.** No rule is at risk. Answer from the nearest copy.
- **Add a review.** Keep both. No coordination.
- **Take a lamp off the stock, never below 0.** Both sides see 1 and both sell. The rule is broken. **Coordinate.**
- **Give out a unique user name.** The same. **Coordinate.**

There are ways to coordinate less:

1. **Share out in advance.** With 10 lamps, each region gets the right to sell 5. During the break, North sells 3 and South 5. That is 8, and never more than 10. South must now refuse, although 2 lamps are left.
2. **Put right later.** Take the order as "pending". After the break, one customer gets the lamp and the other an apology.
3. **One side decides.** Only the side with a majority confirms. The other refuses.

Which one fits depends on what an error costs. The database cannot know that.

<!-- level: advanced -->

**The test has a theory behind it.** Bailis and others call it *invariant confluence*. If valid states always merge into a valid state, no coordination is needed. The rule counts as much as the operation. "Stock must not fall below 0" is safe when lamps are added and unsafe when they are taken away.

**Data types that merge by themselves.** With CRDTs, all copies reach the same state, in whatever order the changes arrive. But "the same state" does not mean "a permitted state". Two copies can agree that the stock is -1.

**A choice for each request.** In Cassandra, you set for each query how many copies must answer. So one application can treat the last lamp and the product page differently.

**Coming back together.** Plan the time after the break. Which orders are checked first? Who writes the apologies?

**Where the picture breaks down:** the shops *know* that the line is dead. A server only sees that an answer is taking long. It decides after a timeout, and so it sometimes refuses although the other side would have answered a moment later.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- Designing Data-Intensive Applications: the parts on the cost of linearizability and on avoiding coordination.
- [CAP twelve years later: how the "rules" have changed](https://www.infoq.com/articles/cap-twelve-years-later-how-the-rules-have-changed/) by Eric Brewer: why "two of three" misleads.
- [A critique of the CAP theorem](https://arxiv.org/abs/1509.05393) by Martin Kleppmann: what the words mean exactly, and what to ask in their place.
- [Coordination avoidance in database systems](https://arxiv.org/abs/1402.2237) by Bailis and others: when an operation needs no agreement.
