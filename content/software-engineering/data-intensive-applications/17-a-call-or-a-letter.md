---
slug: a-call-or-a-letter
title: A call or a letter
objectives:
- Explain how old and new code meet in one database
- Say what a caller knows when no answer comes
- Choose between a call and a message and handle failures
concepts:
- dataflow-through-databases
- remote-call-pitfalls
- asynchronous-messaging
exercises:
- key: dataflow-through-databases-do-1
  concept: dataflow-through-databases
  kind: check
  dimension: comprehension
  format: choice
  prompt: You leave a note about the heating in a kitchen drawer. Somebody whom you will never meet reads it in three
    years. Which note helps them most?
  options:
  - text: '"Call the usual firm if it stops again."'
    note: You know which firm that is. In three years the reader does not, and cannot ask you.
  - text: '"Add water to the heating each October."'
    correct: true
  - text: '"It made the same noise again yesterday."'
    note: Which noise, and which day was yesterday? Only the writer knows that.
  reference_answer: The note must be clear without its writer. What a program stores in a database is also read much
    later, by programs that cannot ask back.
  difficulty: 1
- key: dataflow-through-databases-do-2
  concept: dataflow-through-databases
  kind: check
  dimension: application
  format: blanks
  prompt: |-
    A document database holds this record:

    ticker: ALD, price: 2200, currency: USD

    An old version of a program is still running on one server. It knows only `ticker` and `price`. It loads the record into its own object, changes the price to 2400 and writes the object back.
  text: |-
    The object in the memory of the old program has {{2}} fields.
    After the write, the record has the price {{2400}}.
    The field `currency` is {{gone}}. The database reports {{success}}.
  decoys:
  - '3'
  - still USD
  - an error
  replies:
  - piece: '3'
    gap: 1
    note: Three fields are stored. Which of them does the old program know?
  - piece: still USD
    gap: 3
    note: The whole record was replaced by an object without this field.
  - piece: an error
    gap: 4
    note: Writing a record without `currency` is allowed here. Nobody checks what was there before.
  reference_answer: Nothing was deleted on purpose. The old program did not know that it threw something away.
  difficulty: 3
- key: dataflow-through-databases-do-3
  concept: dataflow-through-databases
  kind: check
  dimension: application
  format: blanks
  prompt: |-
    A program changes the price in a record. The record may contain fields that this program does not know, and they must survive. The original must not be changed.

    Example: `set_price({'ticker': 'ALD', 'price': 2200, 'currency': 'USD'}, 2400)` returns `{'ticker': 'ALD', 'price': 2400, 'currency': 'USD'}`.

    Three pieces in the bank are mistakes.
  text: |-
    def set_price(record, price):
        changed = {{dict(record)}}
        changed[{{'price'}}] = {{price}}
        return changed
  decoys:
  - '{''ticker'': record[''ticker'']}'
  - '{}'
  - record['price']
  code: true
  replies:
  - piece: '{''ticker'': record[''ticker'']}'
    gap: 1
    note: 'This copies only the field that the program knows. `set_price({''ticker'': ''ALD'', ''price'': 2200, ''currency'':
      ''USD''}, 2400)` returns `{''ticker'': ''ALD'', ''price'': 2400}`.'
  - piece: '{}'
    gap: 1
    note: 'This starts with an empty record. `set_price({''ticker'': ''ALD'', ''price'': 2200, ''currency'': ''USD''},
      2400)` returns `{''price'': 2400}`.'
  - piece: record['price']
    gap: 3
    note: 'This writes the old price again. `set_price({''ticker'': ''ALD'', ''price'': 2200, ''currency'': ''USD''},
      2400)` returns `{''ticker'': ''ALD'', ''price'': 2200, ''currency'': ''USD''}`.'
  reference_answer: Copy everything, then change one field. Even better, let the database change this one field, with
    a statement that sets only the price.
  difficulty: 3
- key: dataflow-through-databases-do-4
  concept: dataflow-through-databases
  kind: check
  dimension: comprehension
  format: choice
  prompt: A table in PostgreSQL has 80 million orders. A team adds a column `note` without a default value. What happens
    to the 80 million old rows?
  options:
  - text: Each row is rewritten with an empty note, which takes hours
    note: Without a default, PostgreSQL does not rewrite the table. Only its description changes.
  - text: The database refuses, because old rows have no note
    note: It would refuse if the column were declared NOT NULL without a default. That is not the case here.
  - text: They stay as they are, and a query shows NULL for the note
    correct: true
  reference_answer: The old rows keep their old form on disk. The database fills the gap while reading. So one table
    can contain rows from many versions of the schema.
  difficulty: 3
- key: remote-call-pitfalls-do-1
  concept: remote-call-pitfalls
  kind: check
  dimension: comprehension
  format: choice
  prompt: 'You call a colleague in another town and say: "Pack a lamp for me." The line goes dead before you hear
    an answer. You call again and say the same, and the line goes dead again. How many lamps may be packed now?'
  options:
  - text: 2 lamps, since you asked twice
    note: Perhaps the line was dead before your colleague heard you, once or even both times.
  - text: No lamp, since nobody said yes
    note: Perhaps your colleague heard you, and only the answer was lost.
  - text: 0, 1 or 2, and you cannot tell
    correct: true
  reference_answer: Each call may have arrived or not. No answer does not mean "no", and each repeat adds one more
    possible lamp.
  difficulty: 1
- key: remote-call-pitfalls-do-2
  concept: remote-call-pitfalls
  kind: check
  dimension: application
  format: blanks
  prompt: A checkout asks the stock service to take one lamp off the stock. The stock is 10. The checkout waits 2
    seconds for an answer. The service subtracts 1 for each request that arrives.
  text: |-
    Case 1: the request is lost on the way. The stock is {{10}}, and the checkout hears nothing.
    Case 2: the request arrives, and the answer is lost. The stock is {{9}}, and the checkout hears {{nothing}} either.
    In case 2 the checkout tries again, and this time all goes well. The stock is {{8}}.
    One lamp was sold, but {{2}} were subtracted.
  decoys:
  - an error
  - '0'
  - '7'
  replies:
  - piece: an error
    gap: 3
    note: Nobody is there to send one. The answer got lost on the way.
  - piece: '0'
    gap: 5
    note: Both requests arrived at the service.
  - piece: '7'
    gap: 4
    note: The service got two requests in total, not three.
  reference_answer: For the caller, cases 1 and 2 look the same. That is why "try again" is not harmless. A later
    lesson shows how a number for each request solves this.
  difficulty: 3
- key: remote-call-pitfalls-do-3
  concept: remote-call-pitfalls
  kind: check
  dimension: application
  format: sort
  prompt: A program calls another service over the network and gets no answer. It does not know whether the request
    arrived. It sends exactly the same request again. In which cases can the repeat do harm?
  groups:
    Harmless:
    - Read the price of lamp 7
    - Set the address of Ana to Harbour Street 5
    - Delete order 12
    Can do harm:
    - Add one lamp to the basket
    - Charge Ben's card 35 dollars
    - Send a welcome letter to Dana
  replies:
  - piece: Read the price of lamp 7
    note: Reading changes nothing, however often you do it.
  - piece: Set the address of Ana to Harbour Street 5
    note: After one or two such requests, the address is the same.
  - piece: Delete order 12
    note: After the first one, the order is gone. The second changes nothing more.
  - piece: Add one lamp to the basket
    note: What does the basket contain if both requests arrived?
  - piece: Charge Ben's card 35 dollars
    note: Two requests that arrive are two payments.
  - piece: Send a welcome letter to Dana
    note: Each request that arrives sends one.
  reference_answer: A request that has the same effect once or many times is called idempotent. In HTTP, GET, PUT
    and DELETE are meant to be like this, and POST is not.
  difficulty: 3
- key: remote-call-pitfalls-do-4
  concept: remote-call-pitfalls
  kind: check
  dimension: comprehension
  format: choice
  prompt: A program needs the names of 200 products. It calls a function `name(id)` in a loop, 200 times, and takes
    less than a millisecond. Then the function is moved into another service. Each call now takes 5 ms. What do you
    suggest?
  options:
  - text: Leave it, since the code has not changed
    note: 200 × 5 ms is a whole second. The user notices, though the code looks the same.
  - text: Call the service from two loops, one after the other
    note: That is still 200 calls in a row.
  - text: Offer a call that returns many names at once
    correct: true
  reference_answer: One request for 200 names takes one trip. An interface over the network should ask for more at
    a time than a function in the same program would.
  difficulty: 3
- key: asynchronous-messaging-do-1
  concept: asynchronous-messaging
  kind: check
  dimension: comprehension
  format: choice
  prompt: Every day, 10 letters arrive in the letterbox of a friend. The friend reads 6 letters a day. How do things
    stand after 5 days?
  options:
  - text: The senders have to wait until there is time for them
    note: A sender drops the letter into the box and goes on. Only the letters wait.
  - text: The 4 letters that are too many each day are lost
    note: A letter stays in the box until it is read. It does not disappear in the evening.
  - text: 20 letters are waiting in the box
    correct: true
  reference_answer: 50 letters came and 30 were read. The box lets the senders go on, but it does not make the reader
    faster. A queue in a broker grows in the same way.
  difficulty: 1
- key: asynchronous-messaging-do-2
  concept: asynchronous-messaging
  kind: check
  dimension: application
  format: blanks
  prompt: The shop sends a message "pack order 501" to a broker, a server that keeps messages in a queue. A worker
    in the warehouse takes messages from there. When the work is done, it sends an acknowledgement (ack), and then
    the broker deletes the message.
  text: |-
    The broker stores the message and confirms it. From now on the shop {{can go on}}.
    The worker takes the message and packs order 501. Before the ack, the worker crashes.
    The broker has received no ack, so it {{delivers the message again}}.
    A second worker packs order 501. The order has now been packed {{twice}}.
    Then the second worker sends its ack, and the broker {{deletes the message}}.
  decoys:
  - has to wait for the parcel
  - once
  - reports an error to the shop
  replies:
  - piece: has to wait for the parcel
    gap: 1
    note: Then it would be a call. The broker keeps the message for the shop.
  - piece: once
    gap: 3
    note: The first worker had finished packing before the crash.
  - piece: reports an error to the shop
    gap: 2
    note: The shop has long been served. The message is still with the broker.
  reference_answer: No message was lost, but one was carried out twice. So the worker should check whether order 501
    is already packed.
  difficulty: 3
- key: asynchronous-messaging-do-3
  concept: asynchronous-messaging
  kind: check
  dimension: application
  format: order
  prompt: A worker takes orders from a queue. No order may be lost, even if the worker crashes at any moment. Put
    the steps in order. One piece is a mistake. Leave it out.
  items:
  - The shop sends the message to the broker
  - The broker stores it and confirms it to the shop
  - A worker receives the message
  - The worker saves in its database that the order is packed
  - The worker sends the ack to the broker
  - The broker deletes the message
  decoys:
  - The broker deletes the message as soon as it is sent out
  replies:
  - piece: The broker deletes the message as soon as it is sent out
    note: If the worker crashes now, nobody has the message any more.
  - piece: The worker sends the ack to the broker
    before: The worker saves in its database that the order is packed
    note: If the worker crashes in between, the broker has already deleted the message, and the order is lost.
  - piece: The broker deletes the message
    before: The worker sends the ack to the broker
    note: Without the ack, the broker cannot know that the work is done.
  reference_answer: First the work, then the ack. The price is that a crash between the two leads to a repeat.
  difficulty: 3
- key: asynchronous-messaging-do-4
  concept: asynchronous-messaging
  kind: check
  dimension: comprehension
  format: choice
  prompt: A concert has one seat left. A customer clicks "Buy" and wants to know at once whether they have it. A developer
    wants to put the click into a queue, "because queues are more reliable". What is the catch?
  options:
  - text: The queue can only say that the request was received
    correct: true
  - text: A queue loses messages when many people click at once
    note: Coping with a rush is what queues are good at. The messages wait.
  - text: A queue cannot carry requests that change data
    note: It can. Many orders are processed like that. What does the customer see meanwhile?
  reference_answer: 'Whether the seat is theirs is known only when a worker has handled the request. If you use a
    queue, the page must say so: "We have your request and will tell you soon." For the last seat, a direct answer
    is better.'
  difficulty: 3
- key: dataflow-through-databases-recall-1
  concept: dataflow-through-databases
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: In which way is a database a means of communication between programs?
  options:
  - text: One program writes data, and another one reads it later
    correct: true
  - text: Programs log in and then send each other messages directly
    note: They never talk to each other. Each one talks only to the database.
  - text: The database starts the other program when something is written
    note: Usually it does not. The reader comes by itself, perhaps years later.
  reference_answer: The reader may even be a newer version of the same program. So the stored form has to be understood
    in the future.
  difficulty: 1
- key: dataflow-through-databases-recall-2
  concept: dataflow-through-databases
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What is meant by "data outlives code"?
  options:
  - text: Programs are deleted when their data is too old
    note: Neither deletes the other. Think of how often each of them is replaced.
  - text: New code is running in minutes, but old records keep their old form for years
    correct: true
  - text: Data is stored more safely than programs are
    note: Safety is not the point. The point is which versions exist side by side.
  reference_answer: After an update, all servers run the new code. The database still contains rows that were written
    by every version before.
  difficulty: 1
- key: dataflow-through-databases-solve-1
  concept: dataflow-through-databases
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: A shop's table `orders` has the rows 1, 2 and 3. Then a column `note` is added, without a default. After
    that, order 4 is saved with the note "gift". Type the missing parts. Remember that in SQL a comparison with a
    missing value is never true.
  typed: true
  accept:
  - - none
    - None
    - NONE
    - nothing
    - Nothing
    - NOTHING
    - empty
    - Empty
    - EMPTY
    - missing
    - Missing
    - MISSING
    - no value
    - No value
    - NO VALUE
    - unknown
    - Unknown
    - UNKNOWN
  - - three
    - Three
    - THREE
  - - zero
    - Zero
    - ZERO
    - 'no'
    - 'No'
    - 'NO'
    - none
    - None
    - NONE
  text: |-
    A query shows for the note of order 2 the value {{NULL}}.
    `WHERE note IS NULL` finds {{3}} orders.
    `WHERE note <> 'gift'` finds {{0}} orders.
  decoys:
  - gift
  - '4'
  - '1'
  replies:
  - piece: gift
    gap: 1
    note: Only order 4 has this note.
  - piece: '4'
    gap: 2
    note: Order 4 has a note.
  - piece: '1'
    gap: 2
    note: Which orders were there before the column?
  - piece: '3'
    gap: 3
    note: For the orders 1 to 3 the note is missing. Is "missing <> 'gift'" true?
  reference_answer: The third result surprises many people. For the orders 1 to 3, the comparison gives neither true
    nor false. Code for the new column has to deal with old rows.
  difficulty: 3
- key: dataflow-through-databases-solve-2
  concept: dataflow-through-databases
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: The checkout and the warehouse software are made by two teams. Both read and write the same table directly.
    The checkout team renames a column, and at night the warehouse software fails. What is the lasting repair?
  options:
  - text: Rename the column back and never change the table again
    note: It helps tonight. But then no team can ever improve anything.
  - text: Give the warehouse a copy of the table, renamed once a day by hand
    note: The next change will break the copy too, and now somebody has to do it by hand each day.
  - text: Let one team own the table, and give the other an agreed interface
    correct: true
  reference_answer: A table that two teams use directly is a public interface, although nobody planned it. With a
    service or a view in between, the owner can change the inside as long as the outside stays the same.
  difficulty: 3
- key: dataflow-through-databases-solve-3
  concept: dataflow-through-databases
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: A team notes how it handles changes of its document database. One line will lead to lost data. Find it and
    fix it.
  lines:
  - New fields are optional.
  - New code can read documents of all older versions.
  - Old code saves only the fields that it knows.
  - Old documents are converted when they are next saved.
  wrong: 2
  fix: Old code keeps unknown fields when it saves.
  decoys:
  - Old code deletes unknown fields when it saves.
  - Old code saves unknown fields as empty.
  replies:
  - piece: Old code deletes unknown fields when it saves.
    note: 'That says openly what goes wrong: new data is thrown away.'
  - piece: Old code saves unknown fields as empty.
    note: The field then exists, but its value is lost.
  reference_answer: During a rolling upgrade, old and new code change the same documents. If old code saves only what
    it knows, every new field that passes through it disappears.
  difficulty: 3
- key: remote-call-pitfalls-recall-1
  concept: remote-call-pitfalls
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Which result can a call over the network have that a call inside one program cannot?
  options:
  - text: No answer, so that the caller does not know what happened
    correct: true
  - text: An error, because the values that were passed make no sense
    note: A function in the same program can report such an error too.
  - text: A result that arrives after some work and not at once
    note: A local function can take long as well.
  reference_answer: A local call returns, fails or never ends, and all of this happens in one place. With a network
    in between, the work may be done and the caller may never hear of it.
  difficulty: 1
- key: remote-call-pitfalls-recall-2
  concept: remote-call-pitfalls
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Why should every call over the network have a time limit?
  options:
  - text: The other service works faster if it knows the limit
    note: It may not even know it. The limit is there for the caller.
  - text: Otherwise the caller may wait for ever for an answer that never comes
    correct: true
  - text: After the limit, the caller knows that the request has failed
    note: It knows only that no answer came in time. The request may have been carried out.
  reference_answer: Waiting calls hold memory and connections. If enough of them pile up, the caller stops too. Some
    tools, such as gRPC, have no limit unless you set one.
  difficulty: 1
- key: remote-call-pitfalls-solve-1
  concept: remote-call-pitfalls
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: To show an order, a page needs answers from 4 services. If one of them does not answer, the page fails.
    Each service answers 99.5% of the time, independently of the others. For what percentage of requests does the
    page work? Round to a whole number.
  answer: 98
  tolerance: 0.1
  unit: '%'
  reference_answer: '0.995 × 0.995 × 0.995 × 0.995 = 0.980. The page is worse than each of its parts. Ask which answers
    are really needed: without the recommendations, the order could still be shown.'
  difficulty: 3
- key: remote-call-pitfalls-solve-2
  concept: remote-call-pitfalls
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A web server calls service A, A calls service B, and B asks a database. When an answer is missing, each
    of the three callers tries again, up to 3 attempts in all. The database is overloaded and answers nobody. How
    many requests can one click of a user send to the database?
  answer: 27
  tolerance: 0
  unit: requests
  reference_answer: 'The web server makes 3 attempts, A makes 3 for each of them, and B makes 3 for each of those:
    3 × 3 × 3 = 27. So the load grows just when the database is in trouble. Retry in one layer only, wait longer after
    each attempt, and set a limit.'
  difficulty: 3
- key: remote-call-pitfalls-solve-3
  concept: remote-call-pitfalls
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: A travel site asks a hotel to book room 12 for Chidi. The hotel has 5 free rooms and takes one off for each
    request that it gets. The first request is carried out, but the answer is lost. After 3 seconds the site sends
    the same request again, and the answer arrives. Type the missing parts.
  typed: true
  accept:
  - - four
    - Four
    - FOUR
  - - zero
    - Zero
    - ZERO
    - 'no'
    - 'No'
    - 'NO'
    - none
    - None
    - NONE
  - - three
    - Three
    - THREE
  text: |-
    After the first request, the hotel has {{4}} free rooms.
    At this moment, the site has received {{0}} answers.
    After the second request, the hotel has {{3}} free rooms, although Chidi needs only one.
  decoys:
  - '5'
  - '1'
  - '2'
  replies:
  - piece: '5'
    gap: 1
    note: The request was carried out. Only the answer was lost.
  - piece: '1'
    gap: 2
    note: The hotel sent one. Did it arrive?
  - piece: '2'
    gap: 3
    note: Two requests arrived in total. The hotel started with 5.
  reference_answer: If the site sent a booking number with both requests, the hotel could notice that it has already
    done this one.
  difficulty: 2
- key: remote-call-pitfalls-solve-4
  concept: remote-call-pitfalls
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: A developer writes down how the shop calls the payment service. One line is wrong. Find it and fix it.
  lines:
  - The call has a time limit of 5 seconds.
  - If the service answers "declined", we tell the customer.
  - If no answer comes in time, the payment has failed.
  - We write down every call with its result.
  wrong: 2
  fix: If no answer comes in time, the result is unknown.
  decoys:
  - If no answer comes in time, the payment has gone through.
  - If no answer comes in time, we send a new payment.
  replies:
  - piece: If no answer comes in time, the payment has gone through.
    note: That is a guess in the other direction. The request may never have arrived.
  - piece: If no answer comes in time, we send a new payment.
    note: If the first one arrived, the customer pays twice.
  reference_answer: 'The shop has to find out: ask the payment service for the state of this payment, or repeat the
    request with the same number, so that the service can recognise it.'
  difficulty: 3
- key: asynchronous-messaging-recall-1
  concept: asynchronous-messaging
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does a message broker do?
  options:
  - text: It translates messages between two programming languages
    note: The two sides have to agree on a format themselves.
  - text: It takes messages, keeps them and passes them on to receivers
    correct: true
  - text: It carries out the work and sends back the result
    note: The work is done by the receiver.
  reference_answer: So the sender and the receiver do not have to run at the same time.
  difficulty: 1
- key: asynchronous-messaging-recall-2
  concept: asynchronous-messaging
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Three workers read from one queue, and three other programs subscribe to one topic. One message is sent
    to each. Who gets it?
  options:
  - text: One of the workers, and each of the three subscribers
    correct: true
  - text: Each of the workers, and one of the three subscribers
    note: It is the other way round. Workers at a queue share the work.
  - text: All six, since every receiver gets every message
    note: Then each order in the queue would be packed three times.
  reference_answer: A queue spreads work, and a topic spreads news. Many brokers can do both.
  difficulty: 2
- key: asynchronous-messaging-solve-1
  concept: asynchronous-messaging
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: During a sale, a shop sends 50 orders per second into a queue for 10 minutes. The warehouse software handles
    40 per second. After the sale, only 20 new orders per second come in. How many seconds after the sale is the queue
    empty?
  answer: 300
  tolerance: 0
  unit: seconds
  reference_answer: 'In 600 seconds, 10 orders per second are left over: 6,000 wait. After the sale, 40 - 20 = 20
    per second are worked off, and 6,000 ÷ 20 = 300. No order was lost, but some of them waited for minutes.'
  difficulty: 3
- key: asynchronous-messaging-solve-2
  concept: asynchronous-messaging
  kind: end_check
  stage: apply
  dimension: application
  format: sort
  prompt: A customer places an order in an online shop. Which steps need a direct call with an answer, and which can
    go into a queue?
  groups:
    Call and wait:
    - Check whether the card payment is accepted
    - Show the current price before the click on "Buy"
    Send a message:
    - Send the confirmation by email
    - Tell the warehouse to pack the parcel
    - Add the sale to the monthly statistics
  replies:
  - piece: Check whether the card payment is accepted
    note: What should the page show if this is not known yet?
  - piece: Show the current price before the click on "Buy"
    note: The customer is looking at the page and needs the number now.
  - piece: Send the confirmation by email
    note: It does not matter if the mail comes 20 seconds later.
  - piece: Tell the warehouse to pack the parcel
    note: Packing takes hours. Nobody waits in front of the page for this.
  - piece: Add the sale to the monthly statistics
    note: The customer does not care about it at all.
  reference_answer: Ask what the customer needs to know before the page can go on. All the rest can happen later,
    and then a mail server that is down stops no order.
  difficulty: 2
- key: asynchronous-messaging-solve-3
  concept: asynchronous-messaging
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: A photo app puts a message into a queue for each photo that has to be made smaller. A worker makes the photo
    smaller, saves it and then sends an ack. Photo 88 is saved, and the worker crashes before the ack. Type the missing
    parts.
  typed: true
  accept:
  - - queue
    - Queue
    - QUEUE
    - message broker
    - Message broker
    - MESSAGE BROKER
    - the broker
    - The broker
    - THE BROKER
    - the queue
    - The queue
    - THE QUEUE
    - server
    - Server
    - SERVER
  - - two
    - Two
    - TWO
    - twice
    - Twice
    - TWICE
  - - zero
    - Zero
    - ZERO
    - 'no'
    - 'No'
    - 'NO'
    - never
    - Never
    - NEVER
  text: |-
    The message for photo 88 is still with the {{broker}}.
    Another worker gets it. In total, photo 88 is made smaller {{2}} times.
    If the worker had sent the ack before the work and then crashed, photo 88 would have been made smaller {{0}} times.
  decoys:
  - worker
  - '1'
  - '3'
  replies:
  - piece: worker
    gap: 1
    note: It has crashed, and its memory is gone.
  - piece: '1'
    gap: 2
    note: The first worker had finished the photo before it crashed.
  - piece: '3'
    gap: 2
    note: Two workers have had this message.
  reference_answer: 'Ack after the work: repeats are possible, but nothing is lost. Ack before the work: no repeats,
    but work may be lost. Here a repeat does no harm, since the same small photo is saved again.'
  difficulty: 3
- key: asynchronous-messaging-solve-4
  concept: asynchronous-messaging
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: One message contains a broken address. Each worker that takes it crashes. The broker delivers it again,
    and the next worker crashes. Behind it, 9,000 good messages are waiting. What is the usual remedy?
  options:
  - text: Send the ack before the work, so that the message disappears
    note: Then every crash loses a message, the good ones included.
  - text: Add more workers, so that some are left for the good messages
    note: The broken message comes back again and again and stops them one after another.
  - text: After some failed attempts, move it to a separate queue
    correct: true
  reference_answer: This separate place is often called a dead letter queue. The good messages go on, and a person
    can look at the broken one. Somebody has to watch this queue, or it becomes a place where orders disappear quietly.
  difficulty: 3
- key: asynchronous-messaging-solve-5
  concept: asynchronous-messaging
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: When an order is paid, the warehouse, the accounts and the customer service each need to know. Next year
    there may be more. Today the checkout calls all three, one after another. What do you suggest?
  options:
  - text: One queue from which all three read
    note: Then each order reaches only one of the three.
  - text: One event "order paid" on a topic, to which each of them subscribes
    correct: true
  - text: One call to the warehouse, which then calls the accounts, and so on
    note: If the warehouse is down, the accounts hear nothing either.
  reference_answer: The checkout reports what has happened and does not know who listens. A new team subscribes, and
    the checkout stays as it is. The drawback is that nobody sees at a glance what happens after an order, so the
    subscribers have to be written down somewhere.
  difficulty: 3
- key: remote-call-pitfalls-connect-2
  concept: remote-call-pitfalls
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: A checkout calls the mail service and waits for it. Usually this takes 50 ms, but today it takes 20 seconds.
    Soon the checkout does not react at all, although its own code is fine. What connects the two?
  options:
  - text: The mail service sends its errors on to the database of the checkout
    note: The two have no database in common here. What does the checkout do during the 20 seconds?
  - text: The checkout has too little memory for long emails
    note: The emails have not become longer. The waiting has.
  - text: Waiting requests hold all workers of the checkout, and new ones queue up
    correct: true
  reference_answer: If a worker is held for 20 seconds in place of 50 ms, the same number of workers can serve only
    a small part of the requests. A short time limit helps. Better still, the mail goes into a queue.
  difficulty: 4
- key: asynchronous-messaging-connect-1
  concept: asynchronous-messaging
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: A team updates its warehouse software. The new version expects messages with a field `priority`. At the
    moment of the switch, 2,000 messages from the old shop software are waiting in the queue. What has to be right?
  options:
  - text: The new version must cope with messages that have no `priority`
    correct: true
  - text: The shop software must be updated at exactly the same second
    note: Even then, the 2,000 messages in the queue stay as they were written.
  - text: Nothing, because messages in a queue are always delivered in the newest form
    note: The broker passes on the bytes that it was given. It does not convert them.
  reference_answer: A queue keeps data between two versions of the code, as a database does. New code reads old data,
    so the change must be backward compatible.
  difficulty: 4
- key: dataflow-through-databases-distinguish-1
  concept: dataflow-through-databases
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: choice
  prompt: In which case is new code most likely to read data written by code that no longer runs anywhere?
  options:
  - text: A booking row that was saved three years ago
    correct: true
  - text: A reply from a service that was updated today
    note: The writer is running right now, in its new version.
  - text: A request sent during a ten minute rolling update
    note: Both versions involved are still running at that moment.
  reference_answer: A database keeps what old versions wrote long after they are gone. A request between running services
    was written by code that is running now.
  difficulty: 3
- key: dataflow-through-databases-transfer-1
  concept: dataflow-through-databases
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: fix
  prompt: Old code renames a user. The table has since gained a column `theme`, which this code does not know and must
    not lose. One line is wrong. Find it and fix it.
  code: true
  lines:
  - 'def rename(db, user):'
  - '    sql = ''REPLACE INTO users (id, name) VALUES (:id, :name)'''
  - '    db.execute(sql, user)'
  - '    db.commit()'
  wrong: 1
  fix: '    sql = ''UPDATE users SET name = :name WHERE id = :id'''
  decoys:
  - '    sql = ''UPDATE users SET name = :name'''
  - '    sql = ''INSERT INTO users (id, name) VALUES (:id, :name)'''
  replies:
  - piece: '    sql = ''UPDATE users SET name = :name'''
    note: Without a condition, every user gets this name.
  - piece: '    sql = ''INSERT INTO users (id, name) VALUES (:id, :name)'''
    note: The user's `id` is already there, so the database refuses the row with an error.
  reference_answer: Replacing a row writes a new row from only the named columns, so the others fall back to their defaults.
    An update changes just the column that it names.
  difficulty: 3
- key: remote-call-pitfalls-distinguish-1
  concept: remote-call-pitfalls
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: A shop asks a payment service to charge a card. The service either charges, or declines and does nothing. What
    does the shop know in each case?
  groups:
    Charged:
    - The reply says `ok`
    Not charged:
    - The reply says `declined, card expired`
    - Connection refused before anything was sent
    Unknown:
    - No reply within 5 seconds
    - The line drops after the request was sent
  replies:
  - piece: The reply says `ok`
    note: The service did the work and said so.
  - piece: The reply says `declined, card expired`
    note: A decline means that nothing was done.
  - piece: Connection refused before anything was sent
    note: The service never got the request.
  - piece: No reply within 5 seconds
    note: The request may be lost, waiting or already done.
  - piece: The line drops after the request was sent
    note: The charge may have been made just before.
  reference_answer: A reply settles what happened. So does a request that never left. When the request may have arrived
    and no reply came, the shop cannot know.
  difficulty: 3
- key: remote-call-pitfalls-transfer-1
  concept: remote-call-pitfalls
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: A drone uploads a photo. Each attempt is given up after 2 s. After a failure it waits 1 s, then 2 s, then 4
    s, doubling each time, and it makes 5 attempts in all. All fail. How many seconds pass until it gives up?
  answer: 25
  tolerance: 0
  unit: seconds
  reference_answer: 'Five attempts take 10 s. There are four waits between them: 1 + 2 + 4 + 8 = 15 s. In all 25 s.'
  difficulty: 3
- key: asynchronous-messaging-distinguish-1
  concept: asynchronous-messaging
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: order
  prompt: Ben orders while the mail server is down, and it returns an hour later. The shop sends mail through a queue,
    not by calling the server. Put what happens in order. One step is wrong. Leave it out.
  items:
  - The shop saves the order and queues a mail job
  - Ben sees the thank you page
  - The mail server comes back
  - A worker sends the mail
  - The worker acknowledges the job
  decoys:
  - The shop waits for the mail server, then thanks Ben
  replies:
  - piece: The shop waits for the mail server, then thanks Ben
    note: That is the direct call. The queue is there so that nobody waits.
  - piece: Ben sees the thank you page
    before: The shop saves the order and queues a mail job
    note: Ben would be thanked for an order that is not saved yet.
  - piece: The mail server comes back
    before: Ben sees the thank you page
    note: The page does not wait an hour for the mail server.
  - piece: A worker sends the mail
    before: The mail server comes back
    note: No mail can go out while the server is down.
  - piece: The worker acknowledges the job
    before: A worker sends the mail
    note: An early acknowledgement deletes the job, and a crash would lose the mail.
  reference_answer: A queued message lets the order finish without the mail server. The job waits, and a worker does it
    and acknowledges it once the server is back.
  difficulty: 3
- key: asynchronous-messaging-transfer-1
  concept: asynchronous-messaging
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: A queue holds 3,600 photos to shrink, and 12 more arrive each second. One worker shrinks 2 per second. What
    is the smallest number of workers that empties the queue within 10 minutes?
  answer: 9
  tolerance: 0
  unit: workers
  reference_answer: Besides the 12 new ones, 3,600 ÷ 600 = 6 old ones must go each second. 18 per second need 9 workers.
  difficulty: 3
---

## A note in the drawer {#dataflow-through-databases}
<!-- locator: Idea 1 -->
<!-- concept: dataflow-through-databases -->
<!-- level: beginner -->

You move out of a flat and leave a note in the kitchen drawer: "The heating needs water in October." Next year somebody reads it.

You will never talk to this person. They cannot ask you anything. They have only the note.

A database works like this drawer. One program writes something. Another one reads it, perhaps years later. It may be the same program in a newer version.

Two things follow:

- The reader must understand notes from many years. Not all were written in the same way.
- If you take out an old note to correct one line, put everything back. Do not throw away the lines that you do not understand.

So a database is not only a store. It carries messages from the past to the future.

<!-- level: intermediate -->

The note in the drawer waits for a reader whom the writer never meets. For a database this has a consequence: **data outlives code**. A new version of a program is running within minutes. The rows that the old version wrote are still there years later, in their old form.

**Reading old rows.** Add a column `note` to `orders`. PostgreSQL does not rewrite the old rows. When they are read, it shows NULL. So new code must expect NULL.

**Writing with old code.** During a rolling upgrade, old code meets new records:

1. The new code stores ticker ALD, price 2200, currency USD.
2. The old code loads the record. Its object has only ticker and price.
3. It sets the price to 2400 and saves the object.
4. The record is now ticker ALD, price 2400. The currency is gone, and there was no error.

Two remedies: keep the fields that you do not know, or let the database change only the one field, with `UPDATE prices SET price = 2400 WHERE ticker = 'ALD'`.

<!-- level: advanced -->

**Rewrite or not?** You can convert all old records at once (a migration), or convert each one when it is next saved. The first costs a large job, which should run in small portions. The second leaves old forms in the database for years, and every reader has to know them. In PostgreSQL, adding a column with a constant default is quick too: the value is kept in the description of the table. Changing the type of a column usually rewrites the whole table.

**Unknown fields.** The Protocol Buffers library keeps them when a record is read and written again. They are lost if the program copies field by field into a new message, or goes through JSON. So the danger is less in the format than in the layers above it, such as an object mapper.

**One database for several services** turns each table into a public interface. Nobody can change a column without asking everybody else. That is why many teams let one service own the data.

A dump for a warehouse or an archive is a good moment to clean up: write everything in the newest form.


## When the line goes dead {#remote-call-pitfalls}
<!-- locator: Idea 2 -->
<!-- concept: remote-call-pitfalls -->
<!-- level: beginner -->

Your colleague sits at the next desk. You ask: "Can you pack a lamp for me?" They say yes or no. Either way, you know.

Now the colleague is in another town, and you call them. You say: "Pack a lamp for me." The line goes dead.

Did they hear you? Perhaps they are packing already. Perhaps they heard nothing. You cannot know.

You call again and say the same thing. Now there may be two lamps.

A program that calls another program over a network is in the same place:

- It can take long.
- It can stay without an answer.
- No answer does not mean "no".

So a call over a network is more than a slow version of a question at the next desk. It has a third result: you do not know.

<!-- level: intermediate -->

The dead line has a precise form in software. The checkout asks the stock service to take one lamp off a stock of 10, and waits 2 seconds. Four things can happen:

1. All goes well. Stock 9, answer "ok".
2. The request is lost. Stock 10, no answer.
3. The request arrives, but the answer is lost. Stock 9, no answer.
4. The service is slow. Stock 9 after 5 seconds, but the checkout has given up.

In 2, 3 and 4 the checkout sees the same: **a timeout**. If it tries again in case 3, the stock falls to 8 for one sale.

So for each call you have to decide:

- **How long do I wait?** Without a limit, perhaps for ever.
- **May I repeat it?** Yes, if the request is **idempotent**: "set the stock to 9" has the same effect once or twice. "Subtract 1" has not.
- **What do I do without an answer?** Show the page without this part, or say honestly that the state is unknown.

This style of call is a **remote procedure call** (RPC).

<!-- level: advanced -->

Tools for RPC make a call look like a function. That hides the differences. gRPC shows more of them, with deadlines and error codes, but by default no deadline is set.

**Retries can make a fault larger.** If three layers each make up to 3 attempts, one click becomes up to 27 requests to the last service. Usual limits: retry in one layer only, wait longer after each attempt, add some chance to the wait so that not all clients come back at the same moment, and stop when a budget is used up.

**Needing everybody is expensive.** A page that needs four services with 99.5% each works 98% of the time, if they fail independently.

HTTP describes which methods are meant to be idempotent: GET, PUT and DELETE, among others. The server has to keep this promise. And the *answer* to a second DELETE may differ, for example 404. Only the effect is the same.

**Where the picture breaks down:** on the phone you hear that the line is dead. A program hears nothing. It sees only that time passes.


## Put it into the letterbox {#asynchronous-messaging}
<!-- locator: Idea 3 -->
<!-- concept: asynchronous-messaging -->
<!-- level: beginner -->

You want to tell somebody something. You have two ways.

**A call.** The other person must be there. You get an answer at once. If nobody picks up, you are stuck.

**A letter.** You put it into the box and go on. The other person reads it when they have time. If they are away for a week, the letter waits.

A letter has drawbacks too. You do not know when it is read. And you get no answer, unless they write back.

Programs can send letters as well. The letterbox is a server called a **broker**. One program puts a **message** in, and another takes it out later.

A shop needs both ways. "Is the card accepted?" is a call, because the customer is waiting. "Please pack this parcel" is a letter.

<!-- level: intermediate -->

The letterbox is a **broker**, and the row of letters in it is a **queue**. Follow order 501:

1. The shop sends "pack 501". The broker stores it and confirms. The shop tells the customer "thank you" and is done.
2. A worker takes the message and packs the parcel.
3. The worker sends an **ack**: done. The broker deletes the message.

If the worker crashes before step 3, no ack comes. The broker gives the message to another worker. So nothing is lost, but the work may be done twice. This is called **at-least-once delivery**.

If the warehouse is down for an hour, the messages wait. If 50 orders come per second and only 40 are handled, the queue grows by 10 per second and is worked off later.

Two patterns:

- **Queue:** several workers share the work. Each message goes to one of them.
- **Topic:** several subscribers want the news. Each of them gets every message.

What you give up is the answer. The shop knows that the order is in the queue, not that it is packed.

<!-- level: advanced -->

A queue moves a problem, and it does not remove it. If the workers are too slow for good, the queue only grows. So watch the age of the oldest message. A checkout with quick answers can hide a warehouse that is a day behind.

**Repeats.** A broker with at-least-once delivery can deliver a message twice, and the worker must be ready for that. "Exactly once" holds only inside certain limits.

**Order.** With several workers, message 2 may be finished before message 1. If a message comes back after a crash, it may even be handled after message 5. If the order matters, all messages about one thing must go to one worker.

**Messages that always fail** go to a dead letter queue after some attempts. Somebody has to look there.

**Work in several steps** (payment, stock, shipping) needs a record of where each order stands, and steps that undo earlier ones, such as a refund.

A broker can also be a log that keeps its messages after they are read. Then new readers can start from the beginning.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- Designing Data-Intensive Applications: the part on dataflow between processes.
- [Consumer acknowledgements](https://www.rabbitmq.com/docs/confirms) in RabbitMQ: when a message is deleted and when it is sent again.
- [Timeouts, retries and backoff with jitter](https://aws.amazon.com/builders-library/timeouts-retries-and-backoff-with-jitter/): why repeats can overload a service.
- [Deadlines](https://grpc.io/docs/guides/deadlines/) in gRPC: how a time limit travels with a call.
