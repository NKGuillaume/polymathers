---
slug: when-networks-fail
title: No answer
objectives:
- Say what a client knows after a timeout, and what stays uncertain
- Choose a timeout from measured response times and name its cost
- Explain why a missing sign of life is a suspicion and not a proof
concepts:
- partial-failure
- choosing-timeouts
- failure-detection
exercises:
- key: partial-failure-do-1b
  concept: partial-failure
  kind: check
  dimension: comprehension
  format: choice
  prompt: 'You order a cake from a baker by letter. No reply comes. A friend who lives in the same town as the baker
    tells you: "The shop is open, and they are baking." What do you know now about your cake?'
  options:
  - text: The baker is at work, but my order may never have arrived
    correct: true
  - text: The baker is working, so my cake is being made at the moment
    note: They are baking something. Your friend did not say that they have your letter.
  - text: The letter was lost, since an open shop would have replied
    note: They may have replied, and the reply may be the letter that went missing.
  reference_answer: Your friend has ruled out one cause, a closed shop. Several others are left. A sign that the other
    side is alive does not tell you what happened to your request.
  difficulty: 1
- key: partial-failure-do-2b
  concept: partial-failure
  kind: check
  dimension: application
  format: blanks
  prompt: A client sends order 812, one lamp, to a server. The stock is 10. The client waits 2 seconds. For each case,
    fill in the stock on the server at the end of these 2 seconds.
  text: 'The request got lost on the way. The stock is {{10}}.

    The server saved the order, and its answer got lost. The stock is {{9}}.

    In both cases the client sees {{the same}}.

    So a timeout tells the client that {{no answer came in time}}.'
  decoys:
  - '8'
  - an error message
  - the order failed
  replies:
  - piece: '8'
    gap: 2
    note: One order was sent once. It takes one lamp.
  - piece: an error message
    gap: 3
    note: Who could send it? In both cases, nothing at all arrives at the client.
  - piece: the order failed
    gap: 4
    note: In the second case, the order was saved.
  - piece: '9'
    gap: 1
    note: The server has never heard of this order.
  - piece: '10'
    gap: 2
    note: The order was saved before the answer got lost.
  reference_answer: The state of the server differs, and the view of the client does not. This gap is what makes distributed
    programs hard.
  difficulty: 2
- key: partial-failure-do-3
  concept: partial-failure
  kind: check
  dimension: application
  format: sort
  prompt: A client has sent order 812 and has waited 2 seconds without an answer. It has no other information. What
    does it know, and what does it not know?
  groups:
    It knows this:
    - It sent the order 2 seconds ago
    - No answer has reached it so far
    It does not know this:
    - Whether the server has saved the order
    - Whether the server is running
    - Whether an answer is still on its way
  replies:
  - piece: It sent the order 2 seconds ago
    note: This happened on its own machine.
  - piece: No answer has reached it so far
    note: It can look at its own incoming messages.
  - piece: Whether the server has saved the order
    note: This happens on the other side, and nothing has come back from there.
  - piece: Whether the server is running
    note: A crashed server and a lost message look alike from here.
  - piece: Whether an answer is still on its way
    note: A late answer and no answer look alike until the answer arrives.
  reference_answer: A machine knows for certain only what happened on the machine itself. About the others, it knows
    what their messages said when they were sent.
  difficulty: 2
- key: partial-failure-do-4
  concept: partial-failure
  kind: check
  dimension: comprehension
  format: choice
  prompt: 'A client gets no answer to order 812. After 2 seconds it asks: "Do you have order 812?" The server answers:
    "No." The client concludes that the order will not be carried out. What is wrong with this?'
  options:
  - text: The server may have forgotten an order that it had saved
    note: A saved order is in the database. The server can look it up.
  - text: A server cannot answer a question about an order it never got
    note: It can. It looks for the number and does not find it.
  - text: The order may still arrive after this question
    correct: true
  reference_answer: A message can be held up on the way and overtaken by a later one. "Yes" would have settled the
    matter. "No" is true only for this moment. A safe way out is to send the order again under the same number.
  difficulty: 3
- key: choosing-timeouts-do-1
  concept: choosing-timeouts
  kind: check
  dimension: comprehension
  format: choice
  prompt: A pizza shop usually delivers within 30 minutes. Nearly every pizza arrives within 50 minutes. Yours has
    not come. When is a good time to call and ask whether the order got lost?
  options:
  - text: After 30 minutes
    note: Many pizzas arrive between 30 and 50 minutes. You would often call for nothing.
  - text: After 55 minutes
    correct: true
  - text: After 3 hours
    note: By then you can be sure. But you have been hungry for more than two hours for nothing.
  reference_answer: You look at how long it normally takes, including the slow cases, and add a little. This is just
    how a good timeout is chosen.
  difficulty: 1
- key: choosing-timeouts-do-2
  concept: choosing-timeouts
  kind: check
  dimension: application
  format: blanks
  prompt: 'A client has measured ten answers of a healthy server, in milliseconds: 18, 20, 22, 25, 30, 41, 60, 95,
    180, 430. It gives up on every request that takes longer than its timeout.'
  text: 'With a timeout of 100 ms, it gives up on {{2}} of these ten requests for nothing.

    With a timeout of 200 ms, it gives up on {{1}} of them.

    With a timeout of 500 ms, it gives up on {{0}} of them.

    But if the server has crashed, it now notices this only after {{500}} ms.'
  decoys:
  - '3'
  - '430'
  - '95'
  replies:
  - piece: '3'
    gap: 1
    note: Which of the ten numbers are larger than 100?
  - piece: '430'
    gap: 4
    note: This is the slowest answer of a healthy server. How long does the client wait?
  - piece: '95'
    gap: 4
    note: A crashed server sends no answer at all. What ends the waiting?
  reference_answer: A longer timeout makes fewer mistakes with a healthy server and wastes more time with a dead one.
    No value is best at both.
  difficulty: 2
- key: choosing-timeouts-do-3
  concept: choosing-timeouts
  kind: check
  dimension: application
  format: order
  prompt: A server is a little overloaded, and clients with a short timeout make it worse. Put the events in order.
  items:
  - More orders arrive than usual
  - The queue in front of the server grows
  - Answers take longer than the timeout
  - Clients give up and send their requests again
  - The server now also works on repeated requests
  - The queue grows even faster than before
  decoys:
  - The server drops the requests of clients that gave up
  replies:
  - piece: The server drops the requests of clients that gave up
    note: Normally it does not learn that they gave up. It works on answers that nobody is waiting for.
  - piece: Clients give up and send their requests again
    before: Answers take longer than the timeout
    note: They give up because of the slow answers.
  - piece: The queue grows even faster than before
    before: The server now also works on repeated requests
    note: Where does the extra work come from?
  reference_answer: 'This is called a retry storm. The usual protection: wait longer before each new attempt, add
    some chance to the wait, and stop after a few attempts.'
  difficulty: 3
- key: choosing-timeouts-do-4
  concept: choosing-timeouts
  kind: check
  dimension: comprehension
  format: choice
  prompt: 'A developer asks: "Which timeout is certain to be long enough, so that we never give up on a healthy server?"
    The service runs on a normal network. What is the honest answer?'
  options:
  - text: No value is certain, since delays have no upper limit
    correct: true
  - text: Twice the slowest answer that was ever measured is certain
    note: The next slow answer can take longer than any before, for example when a cable is unplugged.
  - text: One minute, since no message can be on its way for longer
    note: A machine can be paused for minutes and then answer after all.
  reference_answer: 'A normal network gives no guarantee about delays. So every timeout is a bet: it will be wrong
    now and then, and the program has to survive that.'
  difficulty: 3
- key: failure-detection-do-1
  concept: failure-detection
  kind: check
  dimension: comprehension
  format: choice
  prompt: A night guard calls the office at every full hour to say that all is well. The calls at 22:00, 23:00 and
    0:00 came in time. It is now 0:40. What does the office know for certain?
  options:
  - text: At 0:00, the guard was all right
    correct: true
  - text: At 0:40, the guard is all right
    note: Something may have happened at 0:10. The office would not have heard of it yet.
  - text: Since 0:00, something has gone wrong
    note: The next call is not due before 1:00. This silence is normal.
  reference_answer: Each sign of life tells you about the past. Between two calls, you do not know. This is true of
    machines as well.
  difficulty: 1
- key: failure-detection-do-2
  concept: failure-detection
  kind: check
  dimension: application
  format: blanks
  prompt: A worker sends a sign of life, a *heartbeat*, to a monitor every second. The monitor suspects a crash when
    it has heard nothing for 5 seconds. Messages take almost no time. The last heartbeat arrives at second 12.
  text: 'At second 13, a heartbeat should arrive. It is missing.

    At second 15, the monitor has heard nothing for {{3}} seconds and goes on waiting.

    At second {{17}}, it declares the worker {{suspected}}.

    In truth, the worker had only paused. At second 20 it wakes up and {{goes on working}}.'
  decoys:
  - '5'
  - '18'
  - proven dead
  - knows it was suspected
  replies:
  - piece: '5'
    gap: 1
    note: From second 12 to second 15.
  - piece: '18'
    gap: 2
    note: Count the 5 seconds from the last heartbeat that did arrive, not from the first one that was missing.
  - piece: proven dead
    gap: 3
    note: The monitor has only silence to go by. Is the worker really dead in this story?
  - piece: knows it was suspected
    gap: 4
    note: Who should have told it? It was paused and believes that no time has passed.
  reference_answer: The monitor acted by the rules and was wrong. That cannot be avoided. So the rest of the system
    must stay correct when a suspected worker comes back.
  difficulty: 2
- key: failure-detection-do-3
  concept: failure-detection
  kind: check
  dimension: application
  format: blanks
  prompt: 'A monitor keeps the time at which it last heard from each worker. Return the names of the workers that
    have been silent for longer than `limit`.


    Example: `suspects({''A'': 12, ''B'': 17}, 18, 5)` returns `[''A'']`.


    Three pieces in the bank are mistakes.'
  text: "def suspects(last_heard, now, limit):\n    result = []\n    for name, moment in last_heard.items():\n   \
    \     if {{now - moment}} {{>}} limit:\n            result.append({{name}})\n    return result"
  decoys:
  - moment
  - <
  - now
  code: true
  replies:
  - piece: moment
    gap: 1
    note: 'This compares the time of day with a length of time. `suspects({''A'': 12, ''B'': 17}, 18, 5)` returns
      `[''A'', ''B'']`.'
  - piece: <
    gap: 2
    note: 'This returns the workers that were heard from a short while ago. `suspects({''A'': 12, ''B'': 17}, 18,
      5)` returns `[''B'']`.'
  - piece: now
    gap: 3
    note: 'This puts the current time into the list and not the worker. `suspects({''A'': 12, ''B'': 17}, 18, 5)`
      returns `[18]`.'
  reference_answer: 'The time is always taken from the clock of the monitor: when a heartbeat *arrived* and what time
    it is *now*. The clocks of the workers play no part.'
  difficulty: 3
- key: failure-detection-do-4
  concept: failure-detection
  kind: check
  dimension: comprehension
  format: choice
  prompt: A monitor suspects worker A and gives its task to worker B. What must the design take into account?
  options:
  - text: A will notice the change and will stop at once
    note: A may be cut off from the monitor. Then nobody can tell it.
  - text: A may still be running and doing the same task
    correct: true
  - text: B may start only when A has confirmed its crash
    note: A crashed machine confirms nothing. B would wait for ever.
  reference_answer: A suspicion can be wrong. Then two workers do one task. Either this must do no harm, or the shared
    data must refuse the work of A. You will see how in the lesson on leases.
  difficulty: 3
- key: partial-failure-recall-1
  concept: partial-failure
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: A request times out. What do you know?
  options:
  - text: That the request was not carried out
    note: It may have been, with the reply lost on the way.
  - text: Only that no reply arrived in time
    correct: true
  - text: That the other machine has crashed
    note: It may just be slow, or cut off from you.
  reference_answer: The cause cannot be told from the silence.
  difficulty: 1
- key: partial-failure-recall-2b
  concept: partial-failure
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does *partial failure* mean?
  options:
  - text: Every part works, but at only half of its usual speed
    note: That is slowness. Here, some parts do not work at all.
  - text: The whole system stops until somebody has repaired it
    note: That would be a total failure. It would be easier to notice.
  - text: Some parts are broken while others go on working
    correct: true
  reference_answer: A single program mostly works or crashes as a whole. In a system of many machines, there is nearly
    always something in between.
  difficulty: 1
- key: partial-failure-solve-1
  concept: partial-failure
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A shop asks a courier service to collect a parcel. The request goes out, and the connection breaks before
    an answer comes. The shop shows the customer a message. Which one is honest?
  options:
  - text: '"We are checking whether the courier has your parcel."'
    correct: true
  - text: '"The courier could not be booked. Please choose another one."'
    note: The booking may have worked. Then two couriers will come.
  - text: '"The courier is booked and will collect your parcel today."'
    note: Perhaps the request never arrived. Then nobody will come.
  reference_answer: 'There are three states and not two: yes, no and unknown. Programs that have no place for "unknown"
    have to lie in one direction or the other.'
  difficulty: 2
- key: partial-failure-solve-2
  concept: partial-failure
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: A client asks a server to delete a file and gets no answer within 5 seconds. Fill in the missing words.
  typed: true
  accept:
  - - Timeout
    - TIMEOUT
    - time-out
    - Time-out
    - TIME-OUT
    - time out
    - Time out
    - TIME OUT
    - a timeout
    - A timeout
    - A TIMEOUT
  - - Reply
    - REPLY
    - answer
    - Answer
    - ANSWER
    - response
    - Response
    - RESPONSE
    - confirmation
    - Confirmation
    - CONFIRMATION
    - acknowledgement
    - Acknowledgement
    - ACKNOWLEDGEMENT
    - acknowledgment
    - Acknowledgment
    - ACKNOWLEDGMENT
    - ack
    - Ack
    - ACK
    - result
    - Result
    - RESULT
  - - Idempotent
    - IDEMPOTENT
    - an idempotent operation
    - An idempotent operation
    - AN IDEMPOTENT OPERATION
    - idempotence
    - Idempotence
    - IDEMPOTENCE
    - idempotency
    - Idempotency
    - IDEMPOTENCY
    - safe to repeat
    - Safe to repeat
    - SAFE TO REPEAT
    - repeatable
    - Repeatable
    - REPEATABLE
  text: 'The client waited 5 seconds and then stopped. This event is called a {{timeout}}.

    The file may be gone already, because the {{reply}} got lost and not the request.

    If the client sends the request again, no harm is done, because deleting this file twice is {{idempotent}}.'
  decoys:
  - crash
  - file
  - partial
  replies:
  - piece: crash
    gap: 1
    note: Nothing is known about a crash. The client only ran out of patience.
  - piece: file
    gap: 2
    note: Which message travels from the server to the client?
  - piece: partial
    gap: 3
    note: The word describes an operation that may be repeated with the same effect.
  reference_answer: If the request can be repeated safely, the client need not find out what happened. That is often
    the cheapest way to deal with the unknown.
  difficulty: 2
- key: partial-failure-solve-4
  concept: partial-failure
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: A developer writes down what a client may conclude after sending a request over the network. One line is
    wrong. Find it and fix it.
  lines:
  - An answer "saved" means that the order was saved
  - An answer "no lamps left" means that the order was refused
  - No answer means that the order was not saved
  - A late answer can come after the client has given up
  wrong: 2
  fix: No answer means that the order may or may not be saved
  decoys:
  - No answer means that the server is switched off
  - No answer means that the order was saved
  replies:
  - piece: No answer means that the server is switched off
    note: It may be running and busy, or the network may have lost the answer.
  - piece: No answer means that the order was saved
    note: The request may have been lost before it reached the server.
  reference_answer: Every answer is information, also a refusal. Silence is not a third kind of answer. It leaves
    all possibilities open.
  difficulty: 2
- key: partial-failure-solve-5
  concept: partial-failure
  kind: end_check
  stage: apply
  dimension: application
  format: order
  prompt: A lamp is sold, although the client believes that the order failed. The network loses one message. Put the
    events in order.
  items:
  - The client sends the order
  - The server receives the order
  - The server takes one lamp off the stock
  - The server sends "saved"
  - The network loses the message
  - The client gives up after 2 seconds
  decoys:
  - The server puts the lamp back
  replies:
  - piece: The server puts the lamp back
    note: It does not know that its message was lost. From its side, all went well.
  - piece: The server takes one lamp off the stock
    before: The server receives the order
    note: It cannot act on an order that it has not received.
  - piece: The network loses the message
    before: The server sends "saved"
    note: The order arrived. So the lost message must be the one that came after it.
  reference_answer: Both sides behaved correctly, and they now hold different beliefs. No machine has failed. One
    lost message was enough.
  difficulty: 2
- key: choosing-timeouts-recall-1
  concept: choosing-timeouts
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What is a *false timeout*?
  options:
  - text: The client waits, although the server crashed long ago
    note: That is the opposite trouble. It comes from a timeout that is too long.
  - text: The client gets an answer, although it sent no request
    note: Then there would be no waiting and no timeout.
  - text: The client gives up, although the server is healthy
    correct: true
  reference_answer: Shorter timeouts cause more of them. Longer timeouts make you slower to notice a real crash.
  difficulty: 1
- key: choosing-timeouts-recall-2
  concept: choosing-timeouts
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What is a sound basis for choosing a timeout?
  options:
  - text: The average of all of the measured response times
    note: Many healthy requests take longer than the average. All of these would be cut off.
  - text: The slow end of the measured response times
    correct: true
  - text: A round number that has worked in another program
    note: The other program talks to another server over another network.
  reference_answer: For example, a timeout at the 99.9th percentile gives up on about 1 healthy request in 1,000.
    Then you add some room.
  difficulty: 1
- key: choosing-timeouts-solve-1
  concept: choosing-timeouts
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A server has crashed and sends no answers. Each second, 50 new requests come to a program that calls this
    server. Each request waits 4 seconds for its timeout. How many requests are waiting at the same time, once this
    has gone on for a while?
  answer: 200
  tolerance: 0
  unit: requests
  reference_answer: 50 requests a second × 4 seconds = 200. Each of them occupies memory and perhaps a connection.
    With a timeout of 30 seconds it would be 1,500, and the healthy program could go down together with the dead server.
  difficulty: 2
- key: choosing-timeouts-solve-2
  concept: choosing-timeouts
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A price service answers half of its requests within 20 ms, 99% within 180 ms and 99.9% within 450 ms. A
    page needs a price and may repeat a request once. The team accepts that 1 in 1,000 healthy requests is cut off.
    Which timeout fits?
  options:
  - text: 20 ms
    note: Half of all healthy requests would be cut off and sent again.
  - text: 180 ms
    note: 1 in 100 healthy requests takes longer. That is ten times more than the team accepts.
  - text: 450 ms
    correct: true
  - text: 10,000 ms
    note: No healthy request would be cut off. But if the service is down, each page hangs for 10 seconds.
  reference_answer: The team first says which rate of false timeouts it can bear. The matching percentile then gives
    the number.
  difficulty: 2
- key: choosing-timeouts-solve-3
  concept: choosing-timeouts
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: A shop page asks the order service, and the order service asks the stock service. A team writes down its
    rules for timeouts. One rule causes trouble. Find it and fix it.
  lines:
  - Each call over the network has a timeout
  - The page waits 1 second for the order service
  - The order service waits 5 seconds for the stock service
  - A repeated attempt waits longer than the one before
  wrong: 2
  fix: The order service waits 0.5 seconds for the stock service
  decoys:
  - The order service waits for the stock service without a limit
  - The order service waits 10 seconds for the stock service
  replies:
  - piece: The order service waits for the stock service without a limit
    note: Then each call to a dead stock service hangs for ever, against the first rule.
  - piece: The order service waits 10 seconds for the stock service
    note: The page gave up 9 seconds earlier. Who is this answer for?
  reference_answer: After 1 second, nobody is waiting for the result any more. An inner timeout must fit inside the
    outer one. Some systems pass the remaining time along with the request.
  difficulty: 3
- key: choosing-timeouts-solve-4
  concept: choosing-timeouts
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: A team compares two timeouts for calls to a payment service. The service is sometimes slow and sometimes
    really down.
  typed: true
  accept:
  - - 'False'
    - 'FALSE'
    - wrong
    - Wrong
    - WRONG
    - needless
    - Needless
    - NEEDLESS
    - premature
    - Premature
    - PREMATURE
    - unnecessary
    - Unnecessary
    - UNNECESSARY
    - mistaken
    - Mistaken
    - MISTAKEN
    - early
    - Early
    - EARLY
    - spurious
    - Spurious
    - SPURIOUS
  - - Crash
    - CRASH
    - failure
    - Failure
    - FAILURE
    - fault
    - Fault
    - FAULT
    - outage
    - Outage
    - OUTAGE
    - breakdown
    - Breakdown
    - BREAKDOWN
    - down
    - Down
    - DOWN
    - dead server
    - Dead server
    - DEAD SERVER
    - real crash
    - Real crash
    - REAL CRASH
    - real failure
    - Real failure
    - REAL FAILURE
    - crashed service
    - Crashed service
    - CRASHED SERVICE
    - downtime
    - Downtime
    - DOWNTIME
    - problem
    - Problem
    - PROBLEM
  - - Rises
    - RISES
    - increases
    - Increases
    - INCREASES
    - goes up
    - Goes up
    - GOES UP
    - grows
    - Grows
    - GROWS
    - gets higher
    - Gets higher
    - GETS HIGHER
    - climbs
    - Climbs
    - CLIMBS
    - doubles
    - Doubles
    - DOUBLES
    - gets worse
    - Gets worse
    - GETS WORSE
    - is higher
    - Is higher
    - IS HIGHER
    - increase
    - Increase
    - INCREASE
    - rise
    - Rise
    - RISE
  text: 'The timeout of 100 ms leads to more {{false}} timeouts.

    The timeout of 60 seconds makes the program slower to notice a {{crash}}.

    If every client repeats its requests at once, the load on a slow service {{rises}}.'
  decoys:
  - correct
  - retry
  - falls
  replies:
  - piece: correct
    gap: 1
    note: Many healthy answers take longer than 100 ms. Were these requests right to be cut off?
  - piece: retry
    gap: 2
    note: What does the program have to find out about the service?
  - piece: falls
    gap: 3
    note: The old requests are still in the queue, and now the new ones join them.
  reference_answer: Both errors have a price. A short timeout costs needless work, and a long one costs waiting.
  difficulty: 2
- key: failure-detection-recall-1
  concept: failure-detection
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What is a *heartbeat* between two machines?
  options:
  - text: A regular message that says "I am still here"
    correct: true
  - text: A test of how fast the processor of a machine is
    note: It carries no measurement. What matters is that it arrives.
  - text: A message that is sent just before a machine crashes
    note: Few machines know in advance that they are about to crash.
  reference_answer: What tells you something is its absence. If several of them are missing, the monitor suspects
    a crash.
  difficulty: 1
- key: failure-detection-recall-2
  concept: failure-detection
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Why can a monitor not be sure that a silent machine has crashed?
  options:
  - text: It can be sure as soon as three heartbeats are missing
    note: Three missing heartbeats make it more likely. A pause of ten seconds hides many more than three.
  - text: Heartbeats are encrypted, so it cannot read them
    note: It would not matter. The trouble is that none arrive.
  - text: A pause or a broken network looks just the same
    correct: true
  reference_answer: 'From the outside, "dead", "paused" and "cut off" are one and the same: silence.'
  difficulty: 1
- key: failure-detection-solve-1
  concept: failure-detection
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A worker sends a heartbeat every 2 seconds. A monitor suspects a crash 10 seconds after the last heartbeat
    that it received. Messages take almost no time. The worker crashes immediately before it would have sent the next
    heartbeat. How many seconds after the crash does the monitor suspect it?
  answer: 8
  tolerance: 0
  unit: seconds
  reference_answer: The last heartbeat came 2 seconds before the crash, so 10 - 2 = 8. If the worker had crashed immediately
    after a heartbeat, it would take the full 10 seconds.
  difficulty: 3
- key: failure-detection-solve-2
  concept: failure-detection
  kind: end_check
  stage: apply
  dimension: application
  format: sort
  prompt: A monitor hears nothing from worker A for 10 seconds. A second monitor in another building does hear from
    A. Which explanations are still possible, and which are ruled out?
  groups:
    Still possible:
    - The network between A and the first monitor is broken
    - The first monitor is overloaded and handles messages late
    Ruled out:
    - A has been switched off for 10 seconds
    - The whole program of A has been paused for 10 seconds
  replies:
  - piece: The network between A and the first monitor is broken
    note: A works, and its messages take another way to the second monitor.
  - piece: The first monitor is overloaded and handles messages late
    note: The fault may lie with the one who listens.
  - piece: A has been switched off for 10 seconds
    note: Somebody has heard from A during this time.
  - piece: The whole program of A has been paused for 10 seconds
    note: A paused program sends nothing to anybody.
  reference_answer: A second view rules out some causes. This is why many systems ask several machines before they
    declare one of them dead.
  difficulty: 2
- key: failure-detection-solve-3
  concept: failure-detection
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: 'A developer claims: "Our monitor waits only 1 second before it replaces a server. So we recover faster
    than everybody else." The servers sometimes pause for 2 or 3 seconds under heavy load. What will happen?'
  options:
  - text: Crashed servers will no longer be noticed in time
    note: They are noticed very quickly. The trouble lies with the others.
  - text: Healthy servers are replaced when load is highest
    correct: true
  - text: Nothing bad, since a server that pauses is useless
    note: After 3 seconds it would have been back. The replacement needs data, connections and time.
  reference_answer: Then the rest of the servers get more load and pause as well. One wrong suspicion can lead to
    the next.
  difficulty: 3
- key: failure-detection-solve-4
  concept: failure-detection
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: 'A failure detector should be *complete*: it suspects each crashed machine sooner or later. It should also
    be *accurate*: it suspects no healthy one. A detector suspects every machine all the time. What is true of it?'
  options:
  - text: It is accurate but not complete
    note: It suspects healthy machines too. That is the very mistake that accuracy forbids.
  - text: It is both complete and accurate
    note: Every crashed machine is on its list. But who else is?
  - text: It is complete but not accurate
    correct: true
  reference_answer: Either goal is easy by itself. Both together cannot be guaranteed on a network without a limit
    on delays.
  difficulty: 3
- key: partial-failure-connect-1
  concept: partial-failure
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: In a two-phase commit, the coordinator asks a database for its vote and hears nothing in time. It treats
    this as a "no". Yet a timeout does not prove a "no". Why is this still correct?
  options:
  - text: Until it decides, "abort" is safe, whatever happened
    correct: true
  - text: A database that does not answer has voted "no" for certain
    note: It may have voted "yes", and this answer may have been lost.
  - text: A database that does not answer will undo its work by itself
    note: If it has voted "yes", it must wait for the decision.
  reference_answer: The coordinator does not find out what happened. It makes a decision that is right in every case.
    That is the general way to handle a timeout.
  difficulty: 3
- key: failure-detection-connect-2
  concept: failure-detection
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: A follower takes over when the leader has been silent for 10 seconds. The leader was only paused and wakes
    up. What does this lead to if nothing else is done?
  options:
  - text: The old leader deletes the writes of the new one
    note: It does not even know of the new one. It simply goes on.
  - text: Two machines accept writes at the same time
    correct: true
  - text: The new leader steps back when the old one wakes up
    note: Nothing tells it to. The two may not even be able to reach each other.
  reference_answer: This is split brain. It follows directly from the fact that a detector can be wrong. So a failover
    must always shut out the old leader.
  difficulty: 2
- key: partial-failure-distinguish-1
  concept: partial-failure
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: fix
  prompt: The function turns the reply about an order into its status. A reply of None means that no answer came
    before the timeout. The server may have saved the order all the same. Find the wrong line and fix it.
  code: true
  lines:
  - 'def status(reply):'
  - '    if reply == "saved":'
  - '        return "done"'
  - '    if reply == "no lamps":'
  - '        return "refused"'
  - '    return "refused"'
  wrong: 5
  fix: '    return "unknown"'
  decoys:
  - '    return "done"'
  - '    return reply'
  replies:
  - piece: '    return "done"'
    note: With no reply, the order may never have arrived, and this calls it done.
  - piece: '    return reply'
    note: With no reply this gives None, which tells the caller nothing about the order.
  reference_answer: An answer of "no lamps" is a clear refusal. No answer is not an answer, so the status stays
    open.
  difficulty: 3
- key: partial-failure-transfer-1
  concept: partial-failure
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: blanks
  prompt: 'A card holds 20 euros. An app sends "add 5 euros". No answer comes, so it sends the same request again,
    and once more after that. Only the third request is answered: "added". Each request that reaches the server
    adds 5. By now, every request has arrived or is lost for good.'
  text: 'The lowest balance that the card can have now is {{25}} euros.

    The highest balance that it can have is {{35}} euros.'
  decoys:
  - '20'
  - '30'
  - '40'
  replies:
  - piece: '20'
    gap: 1
    note: The third request was answered, so at least one addition happened.
  - piece: '30'
    gap: 2
    note: Both of the unanswered requests may have arrived.
  - piece: '40'
    gap: 2
    note: Only three requests were sent.
  reference_answer: The third request arrived for certain. Each of the first two may or may not have arrived.
  difficulty: 3
- key: choosing-timeouts-distinguish-1
  concept: choosing-timeouts
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: fix
  prompt: A thousand clients fail at the same moment. They already wait longer before each new attempt, yet they
    all come back together each time. Fix the line so that their attempts spread out.
  code: true
  lines:
  - import random
  - 'def wait(base, attempt):'
  - '    delay = base * 2 ** attempt'
  - '    return delay'
  wrong: 3
  fix: '    return delay + random.random() * delay'
  decoys:
  - '    return delay * 2'
  - '    return delay + base'
  replies:
  - piece: '    return delay * 2'
    note: The waits are longer, but all clients still compute the same number.
  - piece: '    return delay + base'
    note: A fixed addition is the same for every client.
  reference_answer: Backoff makes the waits longer. Only jitter, a random part, makes them differ from client to
    client.
  difficulty: 3
- key: choosing-timeouts-transfer-1
  concept: choosing-timeouts
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: A warehouse scanner sends a booking with a timeout of 3 seconds and makes 3 attempts at most. It waits
    1 second before the second attempt and 2 seconds before the third. The server is dead. How many seconds after
    the first attempt starts does the scanner give up?
  answer: 12
  tolerance: 0
  unit: seconds
  reference_answer: 3 + 1 + 3 + 2 + 3 = 12 seconds. Every attempt waits for its whole timeout.
  difficulty: 3
- key: failure-detection-distinguish-1
  concept: failure-detection
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: blanks
  prompt: A worker sends a heartbeat every second. Monitor M1 suspects it after 3 seconds of silence, monitor M2
    after 10 seconds. Messages take no time. The last heartbeat came at second 20.
  text: 'The worker was only paused and sends again at second 27.

    M1 suspects it at second {{23}}.

    M2 suspects it {{never}} during this pause.

    If the worker had crashed instead, M2 would suspect it at second {{30}}.'
  decoys:
  - '27'
  - at once
  - '21'
  replies:
  - piece: '27'
    gap: 1
    note: M1 does not wait for the worker to return. Its 3 seconds are over earlier.
  - piece: at once
    gap: 2
    note: M2 needs 10 seconds of silence, and the pause lasts 7.
  - piece: '21'
    gap: 3
    note: One missing heartbeat is not 10 seconds of silence.
  reference_answer: A short limit suspects a pause that a long one sits out. The long limit pays for this with a
    later reaction to a real crash.
  difficulty: 3
- key: failure-detection-transfer-1
  concept: failure-detection
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: 'A greenhouse monitor looks at its sensors only every 4 seconds: at seconds 4, 8, 12 and so on. It suspects
    a sensor at the first look at which the sensor has been silent for 10 seconds or more. The last message of one
    sensor came at second 9. At which second is it suspected?'
  answer: 20
  tolerance: 0
  reference_answer: At second 16 the silence is 7 seconds. The next look is at second 20, when it is 11 seconds.
  difficulty: 3
---

## Silence has many causes {#partial-failure}
<!-- locator: Idea 1 -->
<!-- concept: partial-failure -->
<!-- level: beginner -->

You write a letter to a hotel in the mountains. "Please keep a room for me on Friday." You wait for a week. No reply comes.

Several stories fit this silence:

- Your letter was lost.
- The hotel is closed.
- The hotel has kept the room, and *its* letter was lost.
- The reply is still on its way.

In the third story, you have a room. In the first, you have none. Your letter box looks the same in both.

One thing you do know: no reply has come *so far*. That is all.

Two programs that talk over a network are like you and the hotel. The one that asks is the **client**. The one that answers is the **server**.

If everything runs on one machine, it mostly works or fails as a whole. With many machines and a network, some parts break while others go on. This is called **partial failure**.

<!-- level: intermediate -->

The client now sends order 812, one lamp, to a server with 10 lamps in stock. After 2 seconds without an answer, it gives up. This is a **timeout**. What may have happened?

- **The request was lost.** Stock 10.
- **The server had crashed.** Stock 10.
- **The request waits in a queue.** Stock 10 now, and 9 later.
- **The server saved the order, and the answer was lost.** Stock 9.
- **The answer is late.** Stock 9.

The client sees the same in all five cases.

It can ask: "Do you have order 812?" The answer "yes" settles it. The answer "no" does not. The order may still be waiting somewhere and arrive after the question.

So there are three possible results of a request: **yes**, **no** and **unknown**. A good program has a plan for the third. It repeats the request if that is safe, or it stores "unknown" and checks later.

A machine is certain only of what happened on the machine itself.

<!-- level: advanced -->

**TCP does not close the gap.** TCP repeats lost packets and confirms those that arrive. But a confirmation only says that the TCP software on the other machine has taken the data. The first TCP standard, RFC 793, says so openly. Whether the *program* read it, saved it or crashed first, TCP does not know.

**What we assume about faults.** Most databases assume that machines may crash, pause and come back, and that messages may be lost, repeated or delayed. They also assume that no machine lies. If some may lie, as in a public blockchain, one needs *Byzantine* fault tolerance, which takes more machines.

**Another way: stop everything.** Large scientific computations often save their state at intervals. If one machine fails, they stop all of them and go back to the last saved state. This turns a partial failure into a total one, which is easier to handle. An online shop cannot do that.

**Half-broken is worse than broken.** A disk that is a hundred times slower than usual still answers. Such *grey failures* are hard to notice, because simple tests keep saying that all is well.


## How long to wait {#choosing-timeouts}
<!-- locator: Idea 2 -->
<!-- concept: choosing-timeouts -->
<!-- level: beginner -->

You have written to the hotel, and you want to know when to give up and write again.

You have written to many hotels before. Most of them replied within 4 days. A few took 9 days.

If you give up after **5 days**, you often write a second letter for nothing. The first reply was already on its way.

If you give up after **60 days**, you make no such mistake. But if your letter was lost, you lose two months.

So there is no perfect number. Each choice has its price. The best you can do is look at how long replies *normally* take, and wait a little longer than that.

For programs, this limit is the **timeout**. The days are milliseconds. Writing again for nothing is a **false timeout**: the server was healthy, only slow.

There is one more danger. Perhaps the hotel is slow because it drowns in letters. If all guests now write a second time, it gets even slower.

<!-- level: intermediate -->

The replies from earlier hotels become measurements. Ten answers of a healthy server took, in ms:

18, 20, 22, 25, 30, 41, 60, 95, 180, 430

- **Timeout 50:** gives up on 4 of 10 healthy requests.
- **Timeout 200:** gives up on 1 of 10.
- **Timeout 500:** gives up on none. A dead server is noticed after half a second.
- **Timeout 5,000:** no better for healthy requests, and ten times slower to notice a crash.

With many measurements, you work with percentiles. A timeout at p99.9 cuts off about 1 healthy request in 1,000.

**Waiting is not free.** With 100 requests per second to a dead server and a timeout of 5 seconds, 500 requests wait at the same time.

**Giving up is not free either.** When a server is overloaded, answers get slower. Clients give up and send again, and the queue grows. To prevent this **retry storm**, each client

- waits longer before each attempt (**backoff**)
- adds some chance to the wait (**jitter**)
- stops after a few attempts.

<!-- level: advanced -->

**Let the timeout follow the network.** TCP measures the time that packets take to be confirmed. It keeps a smoothed average and a smoothed deviation. The timeout is the average plus 4 times the deviation, and RFC 6298 asks for at least 1 second. If a timeout fires, the next one is twice as long. 

**Why no value is safe.** In an *asynchronous* network, there is no upper limit on the delay. The internet and normal data centres are of this kind, since packets wait in queues. A network could reserve a fixed share for each connection, as old telephone lines did. Then delays have a limit, but much of the capacity stays unused.

**Pass the deadline on.** If the user gives up after 1 second, all inner calls are pointless after that. gRPC lets a client set a deadline, and in some languages it is passed on to further calls.

**A second question in place of a longer wait.** For reads, a client can ask a second copy as soon as the first is slower than p95. This costs about 5% more requests and shortens the slow end.


## The guard who does not call {#failure-detection}
<!-- locator: Idea 3 -->
<!-- concept: failure-detection -->
<!-- level: beginner -->

A night guard watches a warehouse. At every full hour, the guard calls the office. "All is well."

At 3:00, the phone does not ring. At 3:15 it is still silent.

Perhaps the guard is hurt. Perhaps the guard is on the roof and has forgotten the time. Perhaps the telephone line is broken, and the guard is calling again and again.

The office cannot see the warehouse. It has to decide on the basis of silence. It sends a second guard.

If the first guard is well after all, two guards are now walking through the dark. Neither expects the other.

Machines do the same. Each one sends a short message at fixed intervals, a **heartbeat**. A **monitor** listens. If several heartbeats are missing, it treats the machine as dead.

But it does not *know* that. It only **suspects** it.

<!-- level: intermediate -->

The guard is now a worker process. It sends a heartbeat every second. The monitor suspects a crash after 5 seconds of silence.

- Second 12: a heartbeat arrives.
- Seconds 13 to 16: nothing.
- Second 17: the monitor marks the worker as **suspected** and gives its task to another.

Three quite different stories lead to this:

1. **Crash.** The worker is gone. The monitor is right.
2. **Pause.** The worker stood still and wakes up at second 20. It believes that no time has passed, and goes on with its task.
3. **Broken network.** The worker has been working all the time. Only its messages are missing.

In stories 2 and 3, two workers now do the same task.

A longer limit makes such mistakes rarer and the reaction to a real crash slower. It never makes them impossible.

So a design needs two things: a detector that is right most of the time, and a rule that keeps the data correct when it is wrong.

<!-- level: advanced -->

**A number in place of yes or no.** A *phi accrual* detector learns how regular the heartbeats of a machine are. It returns a level of suspicion that rises with the silence. Cassandra uses a variant of it: each node judges the others by itself, and it sends no more reads to a node that it takes for dead.

**What theory says.** Chandra and Toueg described detectors by two qualities. *Completeness*: each crashed machine is suspected in the end. *Accuracy*: healthy ones are not. Without a limit on delays, no detector can guarantee both. But a detector that stops making mistakes at some point is enough for consensus, if a majority of machines works.

**Alive is not the same as useful.** One thread can send heartbeats while all others hang. So a health check should do a little real work. If it does too much, for example call the database, one slow database makes *all* servers look sick.

**Where the picture breaks down:** the office can send somebody to look. A monitor cannot. It can only send another message, over a network that may itself be the trouble.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- Designing Data-Intensive Applications: the part on unreliable networks.
- [Timeouts, retries and backoff with jitter](https://aws.amazon.com/builders-library/timeouts-retries-and-backoff-with-jitter/): how one large operator chooses timeouts and keeps retries under control.
- [Dynamo architecture in Cassandra](https://cassandra.apache.org/doc/latest/cassandra/architecture/dynamo.html): see the part on ring membership and failure detection.
