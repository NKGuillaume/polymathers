---
slug: time-and-order
title: Two watches that disagree
objectives:
- Say what a clock of a computer can and cannot tell you
- Decide which events can be ordered from the evidence, without a clock
- Work out Lamport timestamps and say what they do not show
concepts:
- unreliable-clocks
- happens-before
- logical-clocks
exercises:
- key: unreliable-clocks-do-1b
  concept: unreliable-clocks
  kind: check
  dimension: comprehension
  format: choice
  prompt: Two witnesses compared their watches this morning. The watches differ by at most 5 minutes. One witness
    noted "rain starts" at 14:10. The other noted "car stops" at 14:30. What can you conclude?
  options:
  - text: The order is unknown, since the watches differ
    note: They differ by at most 5 minutes. How far apart are the two notes?
  - text: Exactly 20 minutes passed between the two
    note: It can be anything from 15 to 25 minutes.
  - text: The rain started before the car stopped
    correct: true
  reference_answer: If you know a limit for the error, you can order the events that are further apart than this limit.
    For events that are closer together, you cannot.
  difficulty: 1
- key: unreliable-clocks-do-2b
  concept: unreliable-clocks
  kind: check
  dimension: application
  format: blanks
  prompt: Two servers, X and Y, stamp each write with their own clock. The database keeps the write with the highest
    stamp. The clock of X is 10 ms fast. The clock of Y is right. The real times are 500 for the first write and 504
    for the second.
  text: 'X writes "price 25" at the real time 500 and stamps it {{510}}.

    Y writes "price 26" at the real time 504 and stamps it {{504}}.

    The database keeps the price {{25}}.

    The write that is lost is the {{later}} one.'
  decoys:
  - '500'
  - '514'
  - '26'
  - earlier
  replies:
  - piece: '500'
    gap: 1
    note: This is the real time. What does the fast clock of X show at this moment?
  - piece: '514'
    gap: 2
    note: It is the clock of X that is fast. This write was stamped by Y.
  - piece: '26'
    gap: 3
    note: Compare the two stamps. Which one is higher?
  - piece: earlier
    gap: 4
    note: Compare the real times of the two writes.
  - piece: '510'
    gap: 2
    note: Only the clock of X is fast.
  reference_answer: Nobody gets an error message. The new price was accepted and then silently dropped, because of
    a clock that was 10 ms fast.
  difficulty: 2
- key: unreliable-clocks-do-3
  concept: unreliable-clocks
  kind: check
  dimension: application
  format: sort
  prompt: A computer has a *time-of-day clock*, which can be corrected, and a *monotonic clock*, which only moves
    forwards. Which clock is right for the job?
  groups:
    Time-of-day clock:
    - Print the date on an invoice
    - Send a reminder at 9:00 on Monday
    Monotonic clock:
    - Measure how long a search took
    - Give up after waiting for 30 seconds
  replies:
  - piece: Print the date on an invoice
    note: The monotonic clock knows no date. Its starting point has no meaning.
  - piece: Send a reminder at 9:00 on Monday
    note: The people who get the reminder live by the calendar.
  - piece: Measure how long a search took
    note: If the other clock is set back in the meantime, the search seems to take less than no time.
  - piece: Give up after waiting for 30 seconds
    note: If the other clock jumps by a minute, you give up at once or wait far too long.
  reference_answer: A date needs the time of day. A length of time needs a clock that never jumps.
  difficulty: 2
- key: unreliable-clocks-do-4
  concept: unreliable-clocks
  kind: check
  dimension: comprehension
  format: choice
  prompt: Two servers record trades. Their clocks may differ by up to 20 ms. Two trades have stamps that are 5 ms
    apart, one from each server. A lawyer wants to know which trade came first. What can you prove from the stamps?
  options:
  - text: The trade with the lower stamp came first
    note: If its clock is 20 ms slow, this trade came 15 ms after the other one.
  - text: Nothing about the order of these two
    correct: true
  - text: Both trades took place at the same moment
    note: The stamps differ, and the real times can differ by up to 25 ms.
  reference_answer: The error is larger than the distance. You would need better clocks with a known limit, or one
    place that numbers all trades.
  difficulty: 3
- key: happens-before-do-1
  concept: happens-before
  kind: check
  dimension: comprehension
  format: choice
  prompt: Ana posts a letter to Ben. Ben reads it and then waters the plants. Chidi has lunch at home and speaks to
    nobody. There are no clocks. What is certain?
  options:
  - text: Chidi had lunch at the time when Ben read the letter
    note: It may have been so. But nothing in the story links the two.
  - text: Ana posted the letter before Ben watered the plants
    correct: true
  - text: Chidi had lunch after Ana had posted the letter to Ben
    note: No message went to Chidi or came from Chidi. So nothing tells you.
  reference_answer: 'Post, read, water: this is a chain, and each link is certain. Chidi is not part of any chain.'
  difficulty: 1
- key: happens-before-do-2
  concept: happens-before
  kind: check
  dimension: application
  format: blanks
  prompt: Server A does a1, then a2, then a3. Server B does b1, then b2, then b3. In a2, A sends a message, and in
    b2, B receives it. No other messages are sent.
  text: 'a2 happened before b2, because {{a message links them}}.

    b2 happened before b3, because {{both are on one server}}.

    So a1 happened before b3, by the chain a1, a2, {{b2}}, b3.

    For a3 and b3, there is {{no chain}} in either direction.'
  decoys:
  - their numbers differ
  - b1
  - a message back to A
  replies:
  - piece: their numbers differ
    gap: 1
    note: The numbers are only names. What connects the two servers?
  - piece: b1
    gap: 3
    note: b1 took place before the message arrived. It does not get you from A to B.
  - piece: a message back to A
    gap: 4
    note: The story says that no other messages are sent.
  - piece: their numbers differ
    gap: 2
    note: The numbers are only names. Where do b2 and b3 take place?
  reference_answer: If there is no chain in either direction, the two events are called concurrent. That is not a
    gap in your knowledge. It says that neither can have influenced the other.
  difficulty: 2
- key: happens-before-do-3
  concept: happens-before
  kind: check
  dimension: application
  format: sort
  prompt: Server A does a1, a2, a3 in this order. Server B does b1, b2, b3 in this order. In a2, A sends a message,
    and in b2, B receives it. No other messages are sent. Sort the pairs.
  groups:
    The first happened before the second:
    - a1 and b2
    - a2 and b3
    - b1 and b3
    The two are concurrent:
    - a1 and b1
    - a3 and b2
    - a3 and b3
  replies:
  - piece: a1 and b2
    note: Go from a1 to a2 and then along the message.
  - piece: a2 and b3
    note: Go along the message to b2 and then one step further.
  - piece: b1 and b3
    note: Both take place on server B.
  - piece: a1 and b1
    note: b1 comes before the message arrives. Is there another way from A to B?
  - piece: a3 and b2
    note: a3 comes after the message was sent. What a3 does cannot be in the message.
  - piece: a3 and b3
    note: The message left A before a3. Nothing after that goes from A to B.
  reference_answer: Draw the two servers as two lines and the message as an arrow. An event happened before another
    if you can walk from one to the other along lines and arrows, always forwards.
  difficulty: 3
- key: happens-before-do-4
  concept: happens-before
  kind: check
  dimension: comprehension
  format: choice
  prompt: 'Two writes to the same row are concurrent in the sense of "happened before". A developer says: "So they
    took place within the same second." What is right?'
  options:
  - text: They may lie hours apart; neither knew of the other
    correct: true
  - text: Correct, since concurrent things take place at the same moment
    note: In daily language, yes. Here, a server may have been offline for hours.
  - text: They took place at different times, so one happened before the other
    note: Being earlier is not enough. There must be a chain by which one could affect the other.
  reference_answer: '"Concurrent" is a statement about knowledge and not about time. Think of a laptop that is offline
    for a day. All its edits are concurrent with the edits of the others.'
  difficulty: 3
- key: logical-clocks-do-1
  concept: logical-clocks
  kind: check
  dimension: comprehension
  format: choice
  prompt: People write a running number on each note they make and on each letter they send. If a letter comes in,
    they look at its number and at their own last number, take the *larger* one and add 1. Ben is at 9. A letter from
    Ana arrives with the number 4. Which number does Ben write on the note "letter received"?
  options:
  - text: '10'
    correct: true
  - text: '5'
    note: This is one more than the number of the letter. But Ben is at 9 already.
  - text: '13'
    note: The two numbers are compared and not added up.
  reference_answer: The larger of 9 and 4 is 9, and one more makes 10. So the new number is higher than everything
    that Ben has written so far *and* higher than the letter.
  difficulty: 1
- key: logical-clocks-do-2
  concept: logical-clocks
  kind: check
  dimension: application
  format: blanks
  prompt: Servers X and Y each have a Lamport counter that starts at 0. Each event adds 1. A receiver takes the larger
    of its own and the received number and adds 1. X does two local events and then sends a message, which is its
    third event. Y does one local event and then receives the message.
  text: 'The message from X carries the number {{3}}.

    Before it arrives, the counter of Y is at {{1}}.

    Receiving the message gets the number {{4}} on Y.

    The next local event on Y gets the number {{5}}.'
  decoys:
  - '2'
  - '6'
  replies:
  - piece: '2'
    gap: 3
    note: This is 1 + 1. Y must also look at the number in the message.
  - piece: '6'
    gap: 4
    note: Each event adds 1 to the counter.
  - piece: '2'
    gap: 1
    note: Sending is an event too. It gets the next number after the two local events.
  - piece: '3'
    gap: 3
    note: This is the number of the sending. Receiving comes after it and must be higher.
  - piece: '6'
    gap: 3
    note: Take the larger number and add 1. Do not add up everything.
  reference_answer: Sending has 3 and receiving has 4. This is how the numbers respect every message.
  difficulty: 2
- key: logical-clocks-do-3
  concept: logical-clocks
  kind: check
  dimension: application
  format: blanks
  prompt: 'One server keeps a Lamport counter. `events` lists what happens on it: `None` is a local event, and a number
    is a message that arrives with this timestamp. Return the timestamps of all events.


    Example: `stamps([None, 5, None])` returns `[1, 6, 7]`.


    Three pieces in the bank are mistakes.'
  text: "def stamps(events):\n    counter = 0\n    result = []\n    for received in events:\n        if received is\
    \ None:\n            counter = {{counter + 1}}\n        else:\n            counter = {{max(counter, received)\
    \ + 1}}\n        result.append(counter)\n    return result"
  decoys:
  - received + 1
  - max(counter, received)
  - counter
  code: true
  replies:
  - piece: received + 1
    gap: 2
    note: The counter can fall if the message carries a low number. `stamps([None, None, 1])` returns `[1, 2, 2]`.
  - piece: max(counter, received)
    gap: 2
    note: Receiving gets the same number as sending. `stamps([None, 5, None])` returns `[1, 5, 6]`.
  - piece: counter
    gap: 1
    note: A local event does not move the counter. `stamps([None, 5, None])` returns `[0, 6, 6]`.
  reference_answer: The maximum keeps the counter from ever going back. The + 1 makes the effect larger than its cause.
  difficulty: 3
- key: logical-clocks-do-4
  concept: logical-clocks
  kind: check
  dimension: comprehension
  format: choice
  prompt: Event c2 on server C has the Lamport timestamp 2. Event b2 on server B has the timestamp 3. What can you
    conclude about the two events?
  options:
  - text: c2 happened before b2
    note: A lower number does not prove a link. C may never have sent a message.
  - text: b2 did not happen before c2
    correct: true
  - text: c2 and b2 are concurrent events
    note: That is possible. But there may also be a chain of messages from c2 to b2.
  reference_answer: If b2 had happened before c2, its number would have to be lower. That much is certain. Whether
    c2 happened before b2 or the two are concurrent, the numbers do not tell.
  difficulty: 4
- key: unreliable-clocks-recall-1
  concept: unreliable-clocks
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Which clock should measure how long a request took?
  options:
  - text: The time-of-day clock
    note: It may be corrected in between, and even give a negative time.
  - text: The clock of the other machine
    note: Then two clocks that do not agree are mixed.
  - text: The monotonic clock
    correct: true
  reference_answer: It only moves forwards, and you compare it only with itself.
  difficulty: 1
- key: unreliable-clocks-recall-2b
  concept: unreliable-clocks
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Why can the time-of-day clock of a computer jump backwards?
  options:
  - text: It is corrected from outside when it runs fast
    correct: true
  - text: It starts again from zero when its memory is full
    note: It has room for many years. The jumps come from corrections.
  - text: It counts only while the processor is really working
    note: It counts all the time. But no quartz runs at exactly the right speed.
  reference_answer: Computers compare their clocks with time servers, mostly through the protocol NTP. If the difference
    is large, the clock is simply set.
  difficulty: 1
- key: unreliable-clocks-apply-1
  concept: unreliable-clocks
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A clock runs 100 millionths too fast. By how many seconds is it wrong after one day of 86,400 seconds?
  answer: 8.64
  tolerance: 0.05
  unit: seconds
  reference_answer: 86,400 × 0.0001 = 8.64. Without regular correction, this adds up to about a minute in a week.
  difficulty: 2
- key: unreliable-clocks-solve-1
  concept: unreliable-clocks
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: A program measures how long an import takes. Now and then it reports a negative time. Find the line that
    causes this and fix it.
  lines:
  - Read the clock and call the result "start"
  - Import the file with the daily prices
  - Read the clock again and call the result "end"
  - For both, use the time-of-day clock
  - Report "end" minus "start"
  wrong: 3
  fix: For both, use the monotonic clock
  decoys:
  - For both, use the clock of the database server
  - For the start use one clock, for the end the other
  replies:
  - piece: For both, use the clock of the database server
    note: That clock can be corrected in between just as well.
  - piece: For the start use one clock, for the end the other
    note: The two clocks have different starting points. Their difference has no meaning.
  reference_answer: Between the two readings, the clock was set back. A monotonic clock cannot go back. In Python,
    it is `time.monotonic()`.
  difficulty: 2
- key: unreliable-clocks-solve-2
  concept: unreliable-clocks
  kind: end_check
  stage: apply
  dimension: application
  format: sort
  prompt: Each server stamps events with its own clock. Each clock may be wrong by up to 10 ms, too fast or too slow.
    The two events in each pair come from different servers. For which pairs is the order certain?
  groups:
    Order is certain:
    - Stamps 100 and 125
    - Stamps 300 and 340
    Order is not certain:
    - Stamps 100 and 115
    - Stamps 300 and 304
  replies:
  - piece: Stamps 100 and 125
    note: The first took place at 110 at the latest, the second at 115 at the earliest.
  - piece: Stamps 300 and 340
    note: The first took place at 310 at the latest. Can the second be earlier than that?
  - piece: Stamps 100 and 115
    note: The first may have taken place at 108 and the second at 106.
  - piece: Stamps 300 and 304
    note: The first may have taken place at 309 and the second at 295.
  reference_answer: Two events can be ordered if their stamps are more than 20 ms apart, since both errors can add
    up. Google's database Spanner works with such intervals.
  difficulty: 3
- key: unreliable-clocks-solve-4
  concept: unreliable-clocks
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: Two servers disagree about the time. Fill in the missing words.
  typed: true
  accept:
  - - Drift
    - DRIFT
    - clock drift
    - Clock drift
    - CLOCK DRIFT
    - drifting
    - Drifting
    - DRIFTING
    - skew
    - Skew
    - SKEW
    - clock skew
    - Clock skew
    - CLOCK SKEW
    - drift rate
    - Drift rate
    - DRIFT RATE
  - - ntp
    - network time protocol
    - Network time protocol
    - NETWORK TIME PROTOCOL
    - the network time protocol
    - The network time protocol
    - THE NETWORK TIME PROTOCOL
    - ntpd
    - Ntpd
    - NTPD
    - sntp
    - Sntp
    - SNTP
    - ntpv4
    - Ntpv4
    - NTPV4
  - - Fast
    - FAST
    - wrong fast
    - Wrong fast
    - WRONG FAST
    - quick
    - Quick
    - QUICK
    - too fast
    - Too fast
    - TOO FAST
    - leading
    - Leading
    - LEADING
    - faster
    - Faster
    - FASTER
  text: 'Quartz clocks run a little too fast or too slow. This is called {{drift}}.

    A widely used protocol for correcting the clocks over the network is {{NTP}}.

    If a database lets the highest timestamp win, a server with a {{fast}} clock can overwrite newer data with older
    data.'
  decoys:
  - jitter
  - TCP
  - slow
  replies:
  - piece: jitter
    gap: 1
    note: The word is used for delays that vary. Here, the clock moves away from the right time day by day.
  - piece: TCP
    gap: 2
    note: It carries data from machine to machine and knows nothing about the time.
  - piece: slow
    gap: 3
    note: The stamps of such a server are too low. Its writes lose. Which server wins too often?
  reference_answer: Even with corrections, two clocks never agree exactly. The question is only by how much they differ,
    and whether anybody watches this.
  difficulty: 2
- key: happens-before-recall-1
  concept: happens-before
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Event x takes place on one machine and y on another. When does x *happen before* y, in the sense of Lamport?
  options:
  - text: If the clock of x shows an earlier time than the clock of y
    note: Two clocks can disagree. The definition uses no clock at all.
  - text: If x was the reason why somebody carried out y
    note: x *could* have influenced y. Whether it really did does not matter.
  - text: If a chain of steps and messages leads from x to y
    correct: true
  reference_answer: There are three rules. Steps on one machine have an order. Sending comes before receiving. And
    links can be joined into chains.
  difficulty: 2
- key: happens-before-recall-2
  concept: happens-before
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Two events are *concurrent*. What does this mean in a distributed system?
  options:
  - text: Both of them took place at the same moment
    note: They may lie far apart in time. What is missing is a chain of messages.
  - text: Neither of the two happened before the other
    correct: true
  - text: Both of them were carried out on one machine
    note: On one machine, two steps of a process always have an order.
  reference_answer: Neither could have known of the other. If both change the same data, the system needs a rule for
    the conflict.
  difficulty: 1
- key: happens-before-solve-1
  concept: happens-before
  kind: end_check
  stage: apply
  dimension: application
  format: order
  prompt: Three servers write down what they do. All of these events form one chain. Put them in order, using only
    the messages.
  items:
  - A saves order 501
  - A sends "order 501" to B
  - B receives "order 501"
  - B sends "pack 501" to C
  - C receives "pack 501"
  - C prints the label
  replies:
  - piece: B receives "order 501"
    before: A sends "order 501" to B
    note: A message cannot arrive before it is sent.
  - piece: B sends "pack 501" to C
    before: B receives "order 501"
    note: Until then, B does not know that there is an order 501.
  - piece: C prints the label
    before: C receives "pack 501"
    note: C cannot know the number before the message arrives.
  reference_answer: No clock was needed. The clock of C may even show an earlier time than the clock of A. The order
    is certain all the same.
  difficulty: 2
- key: happens-before-solve-2
  concept: happens-before
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: 'Server A logs "price set to 25" at 10:00:03. Server B logs "received: price 25" at 10:00:01. What follows
    from this?'
  options:
  - text: B received the price about 2 seconds before A had set it
    note: The message carries the price. It cannot arrive before the price is set.
  - text: B received an older message with the same price of 25
    note: That would need another write of 25, and the logs show none.
  - text: The clocks of A and B differ by at least 2 seconds
    correct: true
  reference_answer: The message is a proof of the order. The stamps are only claims. If the two disagree, the stamps
    are wrong.
  difficulty: 2
- key: happens-before-solve-3
  concept: happens-before
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: A team collects rules for ordering the events in the logs of its servers. One rule is wrong. Find it and
    fix it.
  lines:
  - Two events of one process have the order of its log
  - Sending a message comes before receiving it
  - If x is before y and y before z, x is before z
  - If there is no chain, the earlier timestamp comes first
  wrong: 3
  fix: If there is no chain, the events are concurrent
  decoys:
  - If there is no chain, the events took place at the same time
  - If there is no chain, the server with the lower name comes first
  replies:
  - piece: If there is no chain, the events took place at the same time
    note: They may lie hours apart. A missing chain says nothing about the time.
  - piece: If there is no chain, the server with the lower name comes first
    note: You may agree on such an order. But it does not tell you what happened.
  reference_answer: The first three rules define "happened before". A timestamp from another machine is no replacement
    for a missing chain.
  difficulty: 2
- key: happens-before-solve-4
  concept: happens-before
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: Ana and Ben edit the same product text. Ana works offline on a train from 9 to 12. Ben edits the text at
    11 in the office. At 12, both versions are saved in one system.
  typed: true
  accept:
  - - Concurrent
    - CONCURRENT
    - concurrent edits
    - Concurrent edits
    - CONCURRENT EDITS
    - concurrent events
    - Concurrent events
    - CONCURRENT EVENTS
    - concurrently made
    - Concurrently made
    - CONCURRENTLY MADE
    - unordered
    - Unordered
    - UNORDERED
  - - Conflict
    - CONFLICT
    - write conflict
    - Write conflict
    - WRITE CONFLICT
    - clash
    - Clash
    - CLASH
    - collision
    - Collision
    - COLLISION
    - merge conflict
    - Merge conflict
    - MERGE CONFLICT
    - edit conflict
    - Edit conflict
    - EDIT CONFLICT
    - a conflict
    - A conflict
    - A CONFLICT
  - - Before
    - BEFORE
    - earlier than
    - Earlier than
    - EARLIER THAN
    - prior to
    - Prior to
    - PRIOR TO
    - ahead of
    - Ahead of
    - AHEAD OF
  text: 'No message went from Ben to Ana between 9 and 12, and none from Ana to Ben. So the two edits are {{concurrent}}.

    The system should treat this as a {{conflict}} and not simply keep the version with the later time.

    If Ana had loaded Ben''s version first and then edited it, Ben''s edit would have happened {{before}} Ana''s.'
  decoys:
  - simultaneous
  - backup
  - after
  replies:
  - piece: simultaneous
    gap: 1
    note: They took place at different hours. What is the word for "neither knew of the other"?
  - piece: backup
    gap: 2
    note: A backup is a copy for emergencies. Here, two people have changed the same text.
  - piece: after
    gap: 3
    note: Ana would have started from the text of Ben.
  reference_answer: What counts is not who was later but who knew what.
  difficulty: 2
- key: logical-clocks-recall-1
  concept: logical-clocks
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does a Lamport clock count?
  options:
  - text: Events
    correct: true
  - text: Seconds since 1970
    note: That is the time-of-day clock on most systems.
  - text: Machines in the network
    note: Their number plays no part.
  reference_answer: It gives an order that respects cause and effect. It does not give the time of day.
  difficulty: 1
- key: logical-clocks-recall-2
  concept: logical-clocks
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does a server do with its Lamport counter when a message arrives?
  options:
  - text: It takes the number from the message as it is
    note: Then receiving would have the same number as sending, or the counter might even go back.
  - text: It ignores the number and adds 1 to its own
    note: Then receiving could get a lower number than sending.
  - text: It takes the larger number and adds 1
    correct: true
  reference_answer: So the number of the receiving is always higher than that of the sending.
  difficulty: 1
- key: logical-clocks-solve-1
  concept: logical-clocks
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: Three servers P, Q and R have Lamport counters at 0. P does one local event and then sends a message to
    Q, which is its second event. Q has done nothing so far. It receives the message and then sends one to R. R has
    done 6 local events before this message arrives. Which timestamp does R give to receiving it?
  answer: 7
  tolerance: 0
  unit: as timestamp
  reference_answer: P sends with 2. Q receives with 3 and sends with 4. R is at 6, the larger of 6 and 4 is 6, and
    one more makes 7.
  difficulty: 3
- key: logical-clocks-solve-2
  concept: logical-clocks
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A chat service must find out whether two edits of a message are concurrent, so that it can show both. Which
    kind of clock can tell?
  options:
  - text: A Lamport clock, one single number for each event
    note: Two different numbers look the same whether the edits are linked or not.
  - text: One counter for each server, sent along as a list
    correct: true
  - text: The time-of-day clock, corrected at short intervals
    note: It shows which edit is later at best. It does not show who knew of whom.
  reference_answer: 'With one counter for each server, you see who knew what. This is a version vector or vector clock.
    The price: the list grows with the number of servers.'
  difficulty: 3
- key: logical-clocks-solve-3
  concept: logical-clocks
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: A developer writes down facts about Lamport timestamps. One line is wrong. Find it and fix it.
  lines:
  - Each event gets a higher number than the one before it on the same server
  - Receiving a message gets a higher number than sending it
  - If x has a lower number than y, then x happened before y
  - Two events on different servers may have the same number
  wrong: 2
  fix: If x happened before y, then x has a lower number than y
  decoys:
  - If x has a lower number than y, then x took place earlier in time
  - If x and y have different numbers, then they are not concurrent
  replies:
  - piece: If x has a lower number than y, then x took place earlier in time
    note: A quiet server counts slowly. Its event number 2 can be hours later than event number 90 of a busy one.
  - piece: If x and y have different numbers, then they are not concurrent
    note: A server without any messages counts on by itself. Its events are concurrent with everything.
  reference_answer: The rule works in one direction only. From "happened before" follows "lower number". The other
    way round does not follow.
  difficulty: 3
- key: logical-clocks-solve-4
  concept: logical-clocks
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: Two servers use Lamport timestamps. An event on A has the timestamp 7, and so does an event on B. The system
    wants to put all events into one list, in the same order everywhere.
  typed: true
  accept:
  - - Concurrent
    - CONCURRENT
    - unordered
    - Unordered
    - UNORDERED
    - independent
    - Independent
    - INDEPENDENT
    - unrelated
    - Unrelated
    - UNRELATED
    - not linked
    - Not linked
    - NOT LINKED
    - parallel
    - Parallel
    - PARALLEL
  - - Names
    - NAMES
    - name
    - Name
    - NAME
    - ids
    - Ids
    - IDS
    - id
    - Id
    - ID
    - identifiers
    - Identifiers
    - IDENTIFIERS
    - identifier
    - Identifier
    - IDENTIFIER
    - server names
    - Server names
    - SERVER NAMES
    - server ids
    - Server ids
    - SERVER IDS
    - numbers
    - Numbers
    - NUMBERS
    - server numbers
    - Server numbers
    - SERVER NUMBERS
    - addresses
    - Addresses
    - ADDRESSES
  - - eight
    - Eight
    - EIGHT
  text: 'Two events with the same timestamp cannot be linked by a chain, so they are {{concurrent}}.

    To get one order for all, the system compares the timestamps first and, if they are equal, the {{names}} of the
    servers.

    If an event with the timestamp 7 sends a message and the receiver''s counter is at 2, receiving it gets the timestamp
    {{8}}.'
  decoys:
  - linked
  - clocks
  - '3'
  replies:
  - piece: linked
    gap: 1
    note: If there were a chain between them, one of the numbers would have to be higher.
  - piece: clocks
    gap: 2
    note: The clocks can disagree, and then so would the lists. What is fixed and different for each server?
  - piece: '3'
    gap: 3
    note: Look at the number in the message as well.
  reference_answer: The order between equal numbers is arbitrary. What matters is that all servers use the same rule.
  difficulty: 3
- key: happens-before-connect-1
  concept: happens-before
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: Two writes to one row reach a database with several leaders. Database 1 keeps the write with the later timestamp.
    Database 2 compares version vectors. What does database 2 notice that database 1 does not?
  options:
  - text: Which of the two writes came first in real time
    note: Version vectors contain no time. They show who knew what.
  - text: Which of the two leaders has a clock that is wrong
    note: Version vectors do not look at the clocks at all.
  - text: Whether one writer had seen the other write
    correct: true
  reference_answer: If one writer had seen the other write, the newer write may replace the older. If not, the two
    are concurrent, and both should be kept or merged. Timestamps always pick a winner and hide the conflict.
  difficulty: 3
- key: logical-clocks-connect-2
  concept: logical-clocks
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: Two servers each accept the user name "ana" and stamp it with a Lamport timestamp. The lower stamp shall
    win. Why can a server not say "yes, the name is yours" at once?
  options:
  - text: Another server may hold a lower stamp unknown to it
    correct: true
  - text: Lamport timestamps cannot be compared between servers
    note: They can. With the server name as a tie-break, there is always a clear order.
  - text: Lamport timestamps change when messages arrive later
    note: The stamp of an event never changes. Only the counter goes on.
  reference_answer: 'The order is clear only after you have heard from everybody. If one server is down, you wait.
    To decide at once and for good takes more: consensus, a later lesson.'
  difficulty: 4
- key: unreliable-clocks-distinguish-1
  concept: unreliable-clocks
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: fix
  prompt: Server A makes a pass that is valid for one hour. Server B later runs `time.time() < expires`. Both time-of-day
    clocks agree within a second. The monotonic clock of A shows 500, that of B shows 90,000. Fix the wrong line.
  code: true
  lines:
  - import time
  - 'def pass_expiry():'
  - '    now = time.monotonic()'
  - '    return now + 3600'
  wrong: 2
  fix: '    now = time.time()'
  decoys:
  - '    now = time.perf_counter()'
  - '    now = time.process_time()'
  replies:
  - piece: '    now = time.perf_counter()'
    note: This is another clock for durations. B sees a tiny number and calls the pass expired at once.
  - piece: '    now = time.process_time()'
    note: This counts processor time of A. B calls the pass expired at once.
  reference_answer: Another machine can only compare with the time of day. A monotonic value means nothing outside
    the machine that made it.
  difficulty: 3
- key: unreliable-clocks-transfer-1
  concept: unreliable-clocks
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: 'A ski race is timed by two devices. The one at the start runs 0.03 s fast. The one at the finish runs
    0.02 s slow. A run is reported as finish stamp minus start stamp: 49.80 s. How many seconds did the run really
    take?'
  answer: 49.85
  tolerance: 0
  unit: seconds
  reference_answer: 'The start stamp is 0.03 too high and the finish stamp 0.02 too low. Both make the run look
    shorter: 49.80 + 0.05 = 49.85.'
  difficulty: 3
- key: happens-before-distinguish-1
  concept: happens-before
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: choice
  prompt: Server A sends a message to server B. B receives it, ignores its content and later writes a new price.
    Did the sending of the message happen before that write?
  options:
  - text: No, since B ignored what the message said
    note: The relation is about possible influence, not about actual use.
  - text: Yes, a chain of steps and a message leads to it
    correct: true
  - text: Only if the clock of A shows the earlier time
    note: No clock takes part in this relation.
  reference_answer: Happened before means that a chain exists, so that influence was possible. Whether anything
    was used does not matter.
  difficulty: 3
- key: happens-before-transfer-1
  concept: happens-before
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: A wrong total shows up at event c2. Server A does a1, a2, a3. Server B does b1, b2, b3. Server C does
    c1, c2, c3. A sends a message in a2, and B receives it in b2. B sends one in b3, and C receives it in c2. No
    other messages exist. How many other events happened before c2 and could have caused it?
  answer: 6
  tolerance: 0
  unit: events
  reference_answer: a1 and a2 reach c2 through both messages, b1, b2 and b3 through the second one, and c1 is on
    the same server. a3 has no path.
  difficulty: 3
- key: logical-clocks-distinguish-1
  concept: logical-clocks
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: fix
  prompt: A team plans its logs. Every event gets a Lamport number, and no wall clock is read. One line of the plan
    expects something that these numbers cannot give. Fix it.
  lines:
  - Give each event a Lamport number
  - Send the number along with each message
  - On receipt, go past the number received
  - Show the number as the time of the event
  wrong: 3
  fix: Read a wall clock to show the time
  decoys:
  - Divide the number by 1000 to get seconds
  - Show the largest number as the time now
  replies:
  - piece: Divide the number by 1000 to get seconds
    note: The number counts events, so no division turns it into time.
  - piece: Show the largest number as the time now
    note: A busy server has a large number early in the day.
  reference_answer: A Lamport number orders causes before effects. It says nothing about the time of day or about
    seconds.
  difficulty: 3
- key: logical-clocks-transfer-1
  concept: logical-clocks
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: fix
  prompt: 'A server restarts. `log` holds the Lamport numbers of all events that it saved. The function returns
    the number for its next event, which must be higher than all of them. Fix the wrong line. Example: for [1, 2,
    7, 8] it returns 9.'
  code: true
  lines:
  - 'def next_number(log):'
  - '    counter = len(log)'
  - '    return counter + 1'
  wrong: 1
  fix: '    counter = max(log, default=0)'
  decoys:
  - '    counter = log[0]'
  - '    counter = len(set(log))'
  replies:
  - piece: '    counter = log[0]'
    note: The first entry is the oldest. The example then gives 2.
  - piece: '    counter = len(set(log))'
    note: This still counts entries. The example gives 5.
  reference_answer: The counter continues from the highest number seen. The count of entries is smaller, since receiving
    a message jumps ahead.
  difficulty: 3
---

## Two witnesses and a broken window {#unreliable-clocks}
<!-- locator: Idea 1 -->
<!-- concept: unreliable-clocks -->
<!-- level: beginner -->

A shop window was broken. Two people saw something, and both looked at their watches.

- Witness 1 says: "I heard glass break at **10:03**."
- Witness 2 says: "I saw somebody run away at **10:01**."

By the watches, the person ran before the glass broke. So they had nothing to do with it?

Then the police compare the two watches. The watch of witness 2 is 4 minutes slow. In truth, the person ran at 10:05.

Neither witness lied. Each time was noted with care. The mistake was to *compare* the times of two watches that did not agree.

Computers are such witnesses. Each server has its own clock, and each clock runs a little too fast or too slow. A server writes a time next to each event, a **timestamp**. Within one server, that is mostly fine. Between two servers, the timestamps can show the wrong order.

<!-- level: intermediate -->

The two witnesses are now servers A and B. The clock of A is 8 ms fast. The database keeps the write with the highest timestamp.

1. Real time 100: A writes "ALD = 25". Its stamp is **108**.
2. Real time 103: B writes "ALD = 26". Its stamp is **103**.
3. The database compares 108 and 103 and keeps 25.

The later price is gone, and nobody gets an error message.

A computer has two kinds of clock:

- The **time-of-day clock** gives the date and time. It is corrected over the network with **NTP** and can jump backwards. In Python: `time.time()`.
- The **monotonic clock** only moves forwards. Use it to measure how long something took. Its value means nothing on another machine. In Python: `time.monotonic()`.

Between corrections, a clock moves away from the right time. This is **drift**. An error of 50 millionths makes more than 4 seconds a day.

So never let the clocks of two machines decide which of two close events came first.

<!-- level: advanced -->

**How good can clocks be?** The standard for NTP version 4 speaks of a few tens of milliseconds if servers are asked only rarely. In a well-run data centre, the error is much smaller. But the usual figure is a typical error and not a limit. A blocked port or a broken clock can go unnoticed for weeks. So watch the difference between your servers, and take out a server that is too far off.

**Leap seconds.** Now and then, an extra second was added to the official time. Some programs crashed because of it. Many operators spread the second over several hours. In 2022, the body in charge decided to give up the present system by 2035.

**Being honest about the error.** Google's database Spanner gets each time as an interval, from the earliest to the latest possible moment. Before a write becomes visible, Spanner waits until its timestamp has certainly passed. So timestamps respect the real order. This only pays if the intervals are short, and this takes special clocks in each data centre.


## The telephone call proves the order {#happens-before}
<!-- locator: Idea 2 -->
<!-- concept: happens-before -->
<!-- level: beginner -->

The police stop asking for times. They ask what each person did, and in which order.

- The baker *heard the glass break* and then *called the police*.
- The police officer *took the call* and then *stopped a car*.

Now one thing is certain. The glass broke before the car was stopped. Nobody needs a watch for this. The call links the two notebooks, because nobody can take a call before it is made.

There is a third notebook. A neighbour *closed a window*. The neighbour spoke to nobody. Did this come before the call or after it? There is no link. The notebooks cannot tell.

In a computer system, the notebooks are the logs of the servers, and the calls are messages. If a chain leads from one event to another, the first **happened before** the second. If there is no chain in either direction, the two events are **concurrent**.

<!-- level: intermediate -->

The notebooks are now two servers. A does a1, a2, a3. B does b1, b2, b3. In a2, A sends the new price to B. In b2, B receives it.

**Happened before** has three rules:

1. *Same process:* a1 is before a2, and a2 is before a3. The same holds for B.
2. *Message:* sending is before receiving. So a2 is before b2.
3. *Chain:* if x is before y and y is before z, then x is before z. So a1 is before b3.

Now look at a3 and b2. No path leads from one to the other. They are **concurrent**.

This does not mean "at the same moment". It means that neither could have known of the other. a3 may even have taken place an hour after b2.

So the order is only **partial**. For some pairs it is certain, and for others the question has no answer in the logs. That matters for data. If one write happened before the other, the newer may replace the older. If they are concurrent, you have a conflict.

<!-- level: advanced -->

**It is about possible influence.** Lamport defined this relation in 1978. "x happened before y" says that x *could* have influenced y. It need not have done so. A server may receive a message and ignore it.

**What a system can promise with it.** *Causal consistency* means that effects are never visible without their causes. Nobody sees a reply before the question. Concurrent events may appear in a different order to different readers. A copy can keep this promise without waiting for other data centres. But it has to store which writes each write depended on.

**A total order costs more.** To put *all* events into one order on which everybody agrees, the servers have to talk before they answer.

**Where the picture breaks down:** the police can ask whether two people also met in the street. A system knows only the messages that it carries itself. Suppose Ana saves a price, then *phones* Ben, and Ben saves another price. For the database, the two writes are concurrent, although one led to the other. Such a link outside the system is called a hidden channel.


## A running number on every letter {#logical-clocks}
<!-- locator: Idea 3 -->
<!-- concept: logical-clocks -->
<!-- level: beginner -->

Three offices want to keep their notes in order without watches. So each office numbers what it does: 1, 2, 3 and so on. If it sends a letter, it writes the number on it.

There is one more rule for **incoming** letters. Look at the number on the letter and at your own last number. Take the larger one and add 1.

Say that office B is at number 1. A letter from office A arrives with the number 2. B notes "letter received" under the number **3**.

What is this good for? Receiving a letter always gets a higher number than sending it. So a cause always has a lower number than its effect.

But be careful. The numbers do not tell the time. A quiet office may reach number 2 in the evening. A busy one has reached 90 by noon.

In computers, this is a **Lamport clock**, named after its inventor. The offices are servers, and the running number is a **counter** that travels with each message.

<!-- level: intermediate -->

The offices are now servers A, B and C with counters at 0. Each event adds 1. A receiver takes max(own, received) + 1.

- **A:** a1 = 1. a2 sends the message m1 = 2. a3 = 3.
- **B:** b1 = 1. b2 receives m1: max(1, 2) + 1 = **3**. b3 sends the message m2 = 4.
- **A:** a4 receives m2: max(3, 4) + 1 = **5**.
- **C:** c1 = 1, c2 = 2. C sends and receives nothing.

Check a chain: a1, a2, b2, b3, a4 has the numbers 1, 2, 3, 4, 5. The numbers rise along each chain.

**What the numbers do not show.** c2 has 2 and b2 has 3. But no message ever left C, so the two are concurrent. So:

- If x happened before y, x has the lower number.
- If x has the lower number, you do **not** know whether x happened before y.

a3 and b2 both have 3. To get one order for all, compare the names of the servers as well: (3, A) comes before (3, B).

<!-- level: advanced -->

**To notice that events are concurrent**, one number is not enough. A *vector clock* keeps one counter for each server. If one list is at least as high in every place, its event came later. If each is higher somewhere, the two are concurrent. The version vectors of the lesson on several writers work in this way. The price is a list that grows with the number of servers.

**One order is not yet a decision.** Lamport timestamps with server names give a total order. But you know it only afterwards. Say that server A registers a user name with stamp 7. Another server may hold stamp 6 for the same name and be out of reach. A cannot confirm the name until it has heard from all others.

**Close to real time.** *Hybrid logical clocks* join both ideas. They follow the time-of-day clock and count on when a message carries a higher time. CockroachDB uses them for its timestamps.

**Old friends.** The position in a replication log is a logical clock with one writer. You will soon meet another one, the term number of an elected leader.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- Designing Data-Intensive Applications: the parts on unreliable clocks and on ordering events.
- [Time, clocks, and the ordering of events in a distributed system](https://lamport.azurewebsites.net/pubs/time-clocks.pdf) by Leslie Lamport, 1978. The first four pages are enough.
- [TrueTime and external consistency](https://docs.cloud.google.com/spanner/docs/true-time-external-consistency): how one database works with clocks that admit their error.
