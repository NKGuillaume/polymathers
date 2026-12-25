---
slug: the-ledger-and-the-balance
title: The ledger and the balance
objectives:
- Say what is kept and what is computed in event sourcing
- Build a read model from events, step by step
- Replay events without doing harm
concepts:
- event-sourcing
- read-models
- event-replay-pitfalls
exercises:
- key: event-sourcing-do-1
  concept: event-sourcing
  kind: check
  dimension: comprehension
  format: choice
  prompt: 'At the door of a museum, one helper keeps a single number: "40 people are inside now." Another helper writes
    a line with the time for each person who comes in or goes out. Which question can only the second helper answer?'
  options:
  - text: How many people are inside now?
    note: Both can. The first helper reads the 40, and the second adds up the lines.
  - text: At what time was the museum fullest?
    correct: true
  - text: How old is the youngest visitor of the day?
    note: Neither can. The lines say when somebody came or went, not how old they are.
  reference_answer: The lines let you work out the number for any moment. The single number has replaced all the earlier
    ones.
  difficulty: 1
- key: event-sourcing-do-2
  concept: event-sourcing
  kind: check
  dimension: application
  format: blanks
  prompt: 'An account is stored as a list of entries: 1: +100, 2: -30, 3: +50. Then the bank notices that entry 3
    should have been +5. Entries are never changed. Finish the trace.'
  text: |-
    After entry 2 the balance is {{70}}.
    After entry 3 it is {{120}}.
    The bank corrects the mistake by adding entry 4: {{-45}}.
    Now the balance is {{75}}, and the list still shows what happened.
  decoys:
  - '+5'
  - '80'
  replies:
  - piece: '+5'
    gap: 3
    note: That adds 5 to the wrong 50, so the account gets 55 for entry 3.
  - piece: '80'
    gap: 2
    note: Entry 3 adds 50 to the balance after entry 2, and that is not 30.
  reference_answer: 100 - 30 + 50 - 45 = 75, the same as 100 - 30 + 5. A mistake is corrected by a new entry, not
    with an eraser.
  difficulty: 2
- key: event-sourcing-do-3
  concept: event-sourcing
  kind: check
  dimension: application
  format: blanks
  prompt: |-
    Each entry of an account is a pair: its number and the change. Return the balance as it was after entry `until`.

    Example: `balance([(1, 100), (2, -30), (3, 50)], 2)` returns `70`.

    Three pieces in the bank are mistakes.
  code: true
  text: |-
    def balance(entries, until):
        total = 0
        for number, change in entries:
            if {{number <= until}}:
                {{total += change}}
        return total
  decoys:
  - number < until
  - number == until
  - total = change
  replies:
  - piece: number < until
    gap: 1
    note: The entry you ask for is left out. `balance([(1, 100), (2, -30), (3, 50)], 2)` returns `100`.
  - piece: number == until
    gap: 1
    note: That takes one single entry and forgets the ones before it. `balance([(1, 100), (2, -30), (3, 50)], 2)`
      returns `-30`.
  - piece: total = change
    gap: 2
    note: Each entry then replaces the sum. `balance([(1, 100), (2, -30), (3, 50)], 2)` returns `-30`.
  reference_answer: Because all entries are kept, you can compute the balance for any moment in the past. A stored
    balance alone cannot do that.
  difficulty: 3
- key: event-sourcing-do-4
  concept: event-sourcing
  kind: check
  dimension: comprehension
  format: choice
  prompt: 'A small app stores the settings of its users: language, colours, font size. A developer suggests storing
    every change as an event and computing the settings from them. What do you think?'
  options:
  - text: Good, because events are always better than a stored state
    note: 'They cost something: more code, replays, and old event shapes that must stay readable.'
  - text: 'Too much: nobody asks how the settings came about'
    correct: true
  - text: Impossible, because settings are not money
    note: Any change can be written as an event. The question is whether it pays.
  reference_answer: A row that is overwritten does the job. Events pay off where the history itself has value, as
    with orders, payments or bookings.
  difficulty: 3
- key: read-models-do-1
  concept: read-models
  kind: check
  dimension: comprehension
  format: choice
  prompt: 'Beside its ledger, a bank keeps a summary: "Paid out this month: 320 dollars." Then somebody notices that
    the program behind the summary leaves out card payments. The ledger is complete. What should the bank do?'
  options:
  - text: Add lines to the ledger until the summary is right
    note: The ledger is right already. New lines would record payments that never took place.
  - text: Correct the 320 by hand and leave the program as it is
    note: After the next card payment, the summary is wrong again.
  - text: Repair the program and make the summary again
    correct: true
  reference_answer: The ledger holds the truth, so a wrong summary does no lasting harm. The repaired program reads
    the ledger and writes a new one.
  difficulty: 1
- key: read-models-do-2
  concept: read-models
  kind: check
  dimension: application
  format: blanks
  prompt: 'The view "orders of Ana" holds one row for each order. It is built from these events: 1: order 501 placed,
    180 dollars. 2: order 501 paid. 3: order 502 placed, 30 dollars. 4: order 501 shipped. 5: order 502 cancelled.'
  text: |-
    After event 2 the view has {{1 row}}.
    After event 3 it has {{2 rows}}.
    After event 5, order 501 is {{shipped}}, and order 502 is {{cancelled}}.
    If the view is deleted, it can be built again from events {{1 to 5}}.
  decoys:
  - paid
  - 4 to 5
  replies:
  - piece: paid
    gap: 3
    note: Event 2 said that. A later event about order 501 came after it.
  - piece: 4 to 5
    gap: 5
    note: These two events do not contain the amounts. Where do 180 and 30 come from?
  reference_answer: Each event changes one row of the view. Only two of the five events add a row.
  difficulty: 2
- key: read-models-do-3
  concept: read-models
  kind: check
  dimension: application
  format: blanks
  prompt: The table `events (id, order_id, customer, what)` holds one row for each event, in the order of `id`. The
    last event of an order is its current status. Return the current status of each order of Ana. Three pieces in
    the bank are mistakes.
  code: true
  text: |-
    SELECT order_id, {{what}}
    FROM events
    WHERE customer = 'Ana'
      AND id IN (
        SELECT {{MAX(id)}}
        FROM events
        GROUP BY {{order_id}}
      );
  decoys:
  - MIN(id)
  - customer
  - COUNT(*)
  replies:
  - piece: MIN(id)
    gap: 2
    note: That takes the first event of each order, so every order would be "placed" for ever.
  - piece: customer
    gap: 3
    note: That keeps one event for each customer. If Ana has two orders, one of them is missing.
  - piece: COUNT(*)
    gap: 2
    note: That is a number of events, not the id of one. It picks rows that have nothing to do with it.
  reference_answer: Group the events by order and keep the newest of each. A stored read model does this once for
    each event, and not again for each question.
  difficulty: 4
- key: read-models-do-4
  concept: read-models
  kind: check
  dimension: comprehension
  format: choice
  prompt: A customer pays, and the page "My orders" still says "placed". Two seconds later it says "paid". The event
    was saved at once. What has happened?
  options:
  - text: The view is updated a little later than the log
    correct: true
  - text: The payment was saved twice
    note: Then a second event would be in the log. The view would still say "paid" only once.
  - text: The event log has lost the payment for two seconds
    note: The event was there. The page does not read the log.
  reference_answer: If the view follows in the background, it is behind for a moment. You can update it in the same
    transaction, or show the customer "payment received" from the answer itself.
  difficulty: 3
- key: event-replay-pitfalls-do-1
  concept: event-replay-pitfalls
  kind: check
  dimension: comprehension
  format: choice
  prompt: 'A program reads all old orders again to count the lamps that were sold. For each order, its code does three
    things: add the lamps to the count, send a thank-you mail, and note the number of the order. What must be switched
    off during this run?'
  options:
  - text: Adding the lamps to the count
    note: This is the reason for the run. Without it the count stays at 0.
  - text: Sending the thank-you mail
    correct: true
  - text: Noting the number of the order
    note: If the program stops halfway, this number tells it where to go on.
  reference_answer: The customers got their mail when they ordered. Reading history again should only compute, and
    not act a second time.
  difficulty: 1
- key: event-replay-pitfalls-do-2
  concept: event-replay-pitfalls
  kind: check
  dimension: application
  format: blanks
  prompt: 'A view holds a balance and the number of the last event that it has used. The events are 1: +100, 2: -30,
    3: +50. The view is at balance 70 after event 2. The program saves the balance and the number in two separate
    steps. Finish the trace.'
  text: |-
    Event 3 comes. The program saves the balance {{120}}.
    Then it crashes, before it saves the number. The saved number is still {{2}}.
    After the restart it reads event {{3}} again.
    Now the balance is {{170}}, and that is wrong.
    The cure is to save the balance and the number {{in one transaction}}.
  decoys:
  - '1'
  - in the other order
  replies:
  - piece: '1'
    gap: 2
    note: The view had finished event 2 before all this started.
  - piece: in the other order
    gap: 5
    note: Then a crash between the two steps would skip event 3, and the 50 would be missing.
  reference_answer: Either both are saved or neither is. After a crash, the program then goes on from exactly the
    right place.
  difficulty: 3
- key: event-replay-pitfalls-do-3
  concept: event-replay-pitfalls
  kind: check
  dimension: application
  format: blanks
  prompt: |-
    A view is a pair: the balance, and the number of the last event that it has used. An event is a pair: its number and the change. Events come in order, but one may be delivered twice. `apply` returns the new view.

    Example: `apply((70, 2), (3, 50))` returns `(120, 3)`.

    Three pieces in the bank are mistakes.
  code: true
  text: |-
    def apply(view, event):
        balance, last = view
        number, change = event
        if {{number <= last}}:
            return view
        return ({{balance + change}}, {{number}})
  decoys:
  - number < last
  - change
  - last
  replies:
  - piece: number < last
    gap: 1
    note: The newest event is counted again if it comes twice. `apply((120, 3), (3, 50))` returns `(170, 3)`.
  - piece: change
    gap: 2
    note: The old balance is forgotten. `apply((70, 2), (3, 50))` returns `(50, 3)`.
  - piece: last
    gap: 3
    note: The view does not remember that it has used the event. `apply((70, 2), (3, 50))` returns `(120, 2)`, so
      a repeat would count again.
  reference_answer: An event that the view has already used changes nothing. So it does no harm if it is delivered
    twice.
  difficulty: 4
- key: event-replay-pitfalls-do-4
  concept: event-replay-pitfalls
  kind: check
  dimension: comprehension
  format: choice
  prompt: A program turns prices from euros into dollars while it builds a view. For each event it asks a service
    for the exchange rate of today. Why is this a problem when the view is built again next year?
  options:
  - text: The events will be in another order
    note: The order in the log is fixed. Something else differs next year.
  - text: The service will be asked too many times
    note: It may be slow, but that is not what makes the result wrong.
  - text: The same events will give other amounts
    correct: true
  reference_answer: A replay must depend on the events alone. Store the rate in the event when it happens, or look
    up the rate for the date of the event.
  difficulty: 3
- key: event-sourcing-recall-1
  concept: event-sourcing
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What is the system of record in event sourcing?
  options:
  - text: The log of events, in order
    correct: true
  - text: The table with the current state
    note: That table is computed from something. If it is lost, it can be built again.
  - text: The newest event for each customer
    note: One event tells one change. The state needs all of them.
  reference_answer: The current state is derived by applying the events one after another.
  difficulty: 1
- key: event-sourcing-recall-2
  concept: event-sourcing
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: How is a mistake corrected in an event log?
  options:
  - text: The wrong event is changed
    note: Then the log no longer shows what people saw and did at the time.
  - text: The wrong event is deleted, and the numbers move up
    note: Every reader that has remembered a position would point to another event.
  - text: A new event is added that puts it right
    correct: true
  reference_answer: 'Like in a ledger: the mistake and its correction both stay visible.'
  difficulty: 1
- key: event-sourcing-solve-1
  concept: event-sourcing
  kind: end_check
  stage: apply
  dimension: application
  format: sort
  prompt: Events state something that has happened. Commands ask for something and can be refused. Sort these.
  groups:
    Event:
    - OrderPlaced
    - PaymentReceived
    - SeatReleased
    Command:
    - PlaceOrder
    - CancelBooking
  replies:
  - piece: OrderPlaced
    note: It says that the order exists. Nobody can refuse it any more.
  - piece: PaymentReceived
    note: The money has arrived. That is a fact from the past.
  - piece: SeatReleased
    note: The seat is free now. It reports, it does not ask.
  - piece: PlaceOrder
    note: The product may be sold out, so this wish can still be turned down.
  - piece: CancelBooking
    note: It may be too late to cancel. Whether it happens is still open.
  reference_answer: Check a command first. Only if it is accepted, write the event. What stands in the log is a fact.
  difficulty: 2
- key: event-sourcing-solve-2
  concept: event-sourcing
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: 'A warehouse records each change of stock for a lamp as an event: +20 delivered, -3 sold, -2 sold, +1 returned,
    -4 sold. Type the numbers.'
  typed: true
  accept:
  - - sixteen
    - Sixteen
    - SIXTEEN
  - - twelve
    - Twelve
    - TWELVE
  - - nine
    - Nine
    - NINE
  text: |-
    After the return, the stock is {{16}}.
    After the last event, it is {{12}}.
    In total, {{9}} lamps were sold, not counting the return.
  decoys:
  - '14'
  - '8'
  replies:
  - piece: '14'
    gap: 1
    note: The return adds a lamp. After the two sales there were 15.
  - piece: '8'
    gap: 3
    note: That takes the return away. The line asks for the sales alone.
  reference_answer: 20 - 3 - 2 + 1 = 16, and 16 - 4 = 12. The sales are 3 + 2 + 4 = 9. A stored stock of 12 could
    not tell you that.
  difficulty: 2
- key: event-sourcing-solve-3
  concept: event-sourcing
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: 'A shop table has a column `status` that is overwritten: placed, paid, shipped. The shop now wants to know
    how many days pass on average between paid and shipped, also for last year. What is possible?'
  options:
  - text: It can be computed from `status`, since all orders are there
    note: For last year's orders the column says "shipped". When was each one paid? That was overwritten.
  - text: 'It is lost for last year: the old values are gone'
    correct: true
  - text: It can be computed if the table gets an index on `status`
    note: An index finds stored values quickly. The old values are not stored any more.
  reference_answer: You cannot replay what you did not keep. With an event for each change, the question could be
    answered for all past orders.
  difficulty: 3
- key: event-sourcing-solve-4
  concept: event-sourcing
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: A developer describes a system with event sourcing. One line is wrong. Find it and fix it.
  lines:
  - Each accepted change is added to the end of the event log.
  - The state of an order is computed from its events.
  - When an order is cancelled, its events are deleted.
  - A new kind of report can be built from old events.
  wrong: 2
  fix: When an order is cancelled, an event OrderCancelled is added.
  decoys:
  - When an order is cancelled, its last event is overwritten.
  - When an order is cancelled, nothing is written.
  replies:
  - piece: When an order is cancelled, its last event is overwritten.
    note: Then the log no longer says what happened before the cancellation.
  - piece: When an order is cancelled, nothing is written.
    note: The computed state would still say that the order is open.
  reference_answer: The cancellation is something that happened, so it is an event too. The earlier events stay true.
  difficulty: 3
- key: read-models-recall-1
  concept: read-models
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What is a read model?
  options:
  - text: The rules that say who may read the events
    note: Access rights are a different matter. This is about the shape of the data.
  - text: A view of the events for one kind of question
    correct: true
  - text: A copy of the event log on a second machine
    note: A copy has the same shape as the log. A read model has the shape of a question.
  reference_answer: It is derived data. There can be several, and each can be thrown away and built again.
  difficulty: 1
- key: read-models-recall-2
  concept: read-models
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Why does a system with an event log usually have read models too?
  options:
  - text: Because the log may not be read by programs
    note: It may. Read models are built by programs that read it.
  - text: Because the log keeps only the newest events
    note: It keeps all of them. That is the reason why it can feed any view.
  - text: Because the state is spread over many events
    correct: true
  reference_answer: The log is good at taking in facts and at telling the history. A list or a sum is quicker to read
    from a prepared view.
  difficulty: 1
- key: read-models-solve-1
  concept: read-models
  kind: end_check
  stage: apply
  dimension: application
  format: sort
  prompt: A hotel keeps an event log and a read model "free rooms tonight". Which questions need the log, and which
    can the read model answer?
  groups:
    Event log:
    - How often was room 12 rebooked in March?
    - What did we believe about room 12 last Monday?
    Read model:
    - Is room 12 free tonight?
    - How many rooms are free tonight?
  replies:
  - piece: How often was room 12 rebooked in March?
    note: The view shows tonight. Every earlier change has been replaced in it.
  - piece: What did we believe about room 12 last Monday?
    note: The view knows only the current state. For an older one you need the events up to Monday.
  - piece: Is room 12 free tonight?
    note: One look at the view is enough. The log would give the same answer with far more work.
  - piece: How many rooms are free tonight?
    note: The view lists exactly these rooms. Count them.
  reference_answer: The view answers the question it was made for. The log can answer questions that nobody had thought
    of.
  difficulty: 3
- key: read-models-solve-2
  concept: read-models
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: 'A library builds the view "books on loan now" from events: Dana borrows Atlas. Ben borrows Poems. Dana
    returns Atlas. Chidi borrows Atlas. Type the missing parts.'
  typed: true
  accept:
  - - two
    - Two
    - TWO
    - 2 rows
    - 2 ROWS
  - - chidi
    - CHIDI
  - - Event log
    - EVENT LOG
    - log
    - Log
    - LOG
    - events
    - Events
    - EVENTS
    - ledger
    - Ledger
    - LEDGER
    - event store
    - Event store
    - EVENT STORE
    - list of events
    - List of events
    - LIST OF EVENTS
    - event history
    - Event history
    - EVENT HISTORY
    - the log
    - The log
    - THE LOG
    - the events
    - The events
    - THE EVENTS
    - history
    - History
    - HISTORY
  text: |-
    At the end, the view has {{2}} rows.
    Atlas is on loan to {{Chidi}}.
    The fact that Dana once had Atlas can be found only in the {{event log}}.
  decoys:
  - '3'
  - Dana
  replies:
  - piece: '3'
    gap: 1
    note: Three times a book was borrowed. But one came back.
  - piece: Dana
    gap: 2
    note: Dana has returned it. Look at the last event.
  reference_answer: The view keeps what is true now. The log keeps how it came about.
  difficulty: 2
- key: read-models-solve-3
  concept: read-models
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A team has an event log of all sales. Now marketing wants a list "best customers per city", which nobody
    has planned for. What is the usual way?
  options:
  - text: Write a new view and fill it from the first event on
    correct: true
  - text: Add the city to all old events
    note: Events are not rewritten. If the city is in another event, such as the registration, the view can use that.
  - text: Change the existing view of orders so that it fits both
    note: Then one view serves two questions badly, and a mistake hits both.
  reference_answer: The old events are enough to fill a view that starts today. Several views from one log is the
    point of the design.
  difficulty: 3
- key: event-replay-pitfalls-recall-1
  concept: event-replay-pitfalls
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does it mean to replay events?
  options:
  - text: To compute the state again from old events
    correct: true
  - text: To send the old events to the customers again
    note: This is one of the accidents that can happen during a replay, not its purpose.
  - text: To undo the newest events one after another
    note: That would go backwards. A replay goes forwards, from an earlier point.
  reference_answer: It is used to build a new view, to repair a broken one, or to see an old state.
  difficulty: 1
- key: event-replay-pitfalls-recall-2
  concept: event-replay-pitfalls
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Why should the code that builds a view not send emails?
  options:
  - text: Because emails are too slow for an event log
    note: Slowness is a nuisance. Think of what happens when the view is built a second time.
  - text: Because each replay would send them again
    correct: true
  - text: Because emails cannot be stored as events
    note: '"Email sent" can very well be an event. The sending is the problem.'
  reference_answer: 'Keep the two apart: one part computes views and can be repeated, another acts on the world and
    remembers what it has done.'
  difficulty: 1
- key: event-replay-pitfalls-solve-1
  concept: event-replay-pitfalls
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: A shop builds its view of orders from events. These are the steps of the program that builds the view again
    from the start. One step does harm. Find it and fix it.
  lines:
  - Create an empty view.
  - Read the events in order, starting with number 1.
  - For each OrderShipped, set the status and send the customer a message.
  - When the view has caught up, let the readers use it.
  wrong: 2
  fix: For each OrderShipped, set the status.
  decoys:
  - For each OrderShipped, send the customer a message.
  - For each OrderShipped, add the event to the log again.
  replies:
  - piece: For each OrderShipped, send the customer a message.
    note: Now the messages go out again, and the status is not even set.
  - piece: For each OrderShipped, add the event to the log again.
    note: The log would grow with every replay, and each order would be shipped twice in it.
  reference_answer: Building a view must have no effect outside the view. Thousands of customers would hear about
    parcels from last year.
  difficulty: 3
- key: event-replay-pitfalls-solve-2
  concept: event-replay-pitfalls
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A log has 40 million events, and computing the state of one account from its events takes too long, because
    some accounts have 200,000 of them. What is a usual cure that keeps all the events?
  options:
  - text: Delete all events that are older than one year
    note: Then the balance can no longer be computed or checked from the log.
  - text: Add up only the newest 1,000 events
    note: The sum of the last 1,000 changes is not a balance. The start is missing.
  - text: Save the state now and then, and go on from there
    correct: true
  reference_answer: 'The snapshot says: "balance 5,210 after event 199,000". Then only the last 1,000 events are read.
    A snapshot is derived data and can be thrown away.'
  difficulty: 4
- key: event-replay-pitfalls-solve-3
  concept: event-replay-pitfalls
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A view with a running total has used all events up to number 6 and shows 90. Event 7 is +25. Because of
    a network error, event 7 is delivered three times, and the view does not check the numbers. Which total does it
    show at the end?
  answer: 165
  tolerance: 0
  reference_answer: 90 + 3 × 25 = 165. The right total is 115. A view that remembers the number of its last event
    would ignore the second and the third delivery.
  difficulty: 2
- key: event-replay-pitfalls-solve-4
  concept: event-replay-pitfalls
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: A view counts visitors of a museum. It remembers the number of the last event that it has used. It stands
    at 340 visitors after event 58. Now it receives event 58 (+4), event 59 (+10) and event 59 again. Type the numbers.
  typed: true
  accept:
  - - zero
    - Zero
    - ZERO
    - nothing
    - Nothing
    - NOTHING
    - none
    - None
    - NONE
  - - 350 visitors
    - 350 VISITORS
  - - event 59
    - Event 59
    - EVENT 59
  text: |-
    Event 58 changes the count by {{0}}, because it was used before.
    After all three deliveries the count is {{350}}.
    The view remembers event number {{59}}.
  decoys:
  - '4'
  - '360'
  replies:
  - piece: '4'
    gap: 1
    note: The view has already counted event 58. Its number is not higher than the last one.
  - piece: '360'
    gap: 2
    note: Event 59 came twice, but its number tells the view that it is a repeat.
  reference_answer: 'Only a number higher than 58 is new. So event 59 counts once: 340 + 10 = 350.'
  difficulty: 3
- key: read-models-connect-1
  concept: read-models
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: In a shop, a table of orders is updated in place, and a second table notes each change for the auditors.
    In another shop, the events are written first, and the table of orders is computed from them. The order table
    and the list of changes disagree. Which shop knows what to trust?
  options:
  - text: 'The first: the table is where the changes are made'
    note: Often it is right. But the note may be missing because of a bug, or the table was changed by hand. No rule
      says which.
  - text: 'The second: its table is derived from the events'
    correct: true
  - text: 'Both: a list of changes is always right'
    note: In the first shop the list is written on the side. A program can forget to write it.
  reference_answer: A list of changes is not yet event sourcing. The question is what is computed from what. In the
    second shop, the table can simply be built again.
  difficulty: 4
- key: event-replay-pitfalls-connect-2
  concept: event-replay-pitfalls
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: A customer asks a shop to delete their personal data. The shop uses event sourcing, and the name and address
    stand in events that are never changed. Which design makes this request easiest?
  options:
  - text: The events hold an id, and a table holds the person
    correct: true
  - text: The read models leave out the name and the address
    note: They can be built again without them. But the original still holds both.
  - text: The events are kept on a second machine as well
    note: Then there is one more place that holds the data.
  reference_answer: 'Delete the row in the table, and the events point to nobody. It is the idea of the address book
    again: one place for the fact, and ids elsewhere.'
  difficulty: 4
- key: event-sourcing-distinguish-1
  concept: event-sourcing
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: A hotel system writes many kinds of records. Which are events of event sourcing, and which are only notes of
    the database engine about its own storage?
  groups:
    Business event:
    - 'GuestMovedRoom: guest 8, from 12 to 14'
    - 'BookingCancelledByGuest: booking 51'
    - 'LateCheckoutGranted: room 14, until 14:00'
    Storage note:
    - 'Page 81: bytes 40 to 47 now hold 14'
    - Index page 7 was split into pages 7 and 9
    - 'Record 902: set row 51, column 3 to ''x'''
  replies:
  - piece: 'GuestMovedRoom: guest 8, from 12 to 14'
    note: It names something that happened to a guest.
  - piece: 'BookingCancelledByGuest: booking 51'
    note: It says what happened and who did it.
  - piece: 'LateCheckoutGranted: room 14, until 14:00'
    note: It records a decision of the hotel.
  - piece: 'Page 81: bytes 40 to 47 now hold 14'
    note: Pages and bytes belong to the engine, not to the hotel.
  - piece: Index page 7 was split into pages 7 and 9
    note: Nothing happened to any guest or booking.
  - piece: 'Record 902: set row 51, column 3 to ''x'''
    note: It gives the new value of a cell and no reason for it.
  reference_answer: An event says what happened in the hotel, in its own words. A storage note says which bytes or rows
    changed, and only makes sense to the engine.
  difficulty: 3
- key: event-sourcing-transfer-1
  concept: event-sourcing
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: fix
  prompt: A text editor stores what the user did as events. For `[('type', 'cat'), ('delete', 1), ('type', 'r')]` the
    function `text` must return `'car'`. One line is wrong. Find it and fix it.
  code: true
  lines:
  - 'def text(events):'
  - '    out = '''''
  - '    for kind, value in events:'
  - '        if kind == ''type'':'
  - '            out += value'
  - '        else:'
  - '            out = out[:value]'
  - '    return out'
  wrong: 6
  fix: '            out = out[:-value]'
  decoys:
  - '            out = out[value:]'
  - '            out = out[-value:]'
  replies:
  - piece: '            out = out[value:]'
    note: This removes characters from the start. The example then gives `'atr'`.
  - piece: '            out = out[-value:]'
    note: This keeps only the last characters and drops the rest. The example then gives `'tr'`.
  reference_answer: Each delete removes the last characters of the text so far, so the slice has to count from the end.
    Then replaying the events in order gives the text.
  difficulty: 3
- key: read-models-distinguish-1
  concept: read-models
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: choice
  prompt: A shop shows its top sellers. Design A keeps a table that a program updates on each sale event. Design B computes
    the list when somebody asks, and then reuses it for 10 minutes. B computed it 2 minutes ago. A sale is now processed.
    What is true?
  options:
  - text: A includes the sale, B will not for about 8 more minutes
    correct: true
  - text: Both include the sale, since both are derived from sales
    note: Derived does not mean up to date. B returns the list that it computed before the sale.
  - text: B includes the sale, and A only after it is rebuilt
    note: A is updated on each sale event, so no rebuild is needed.
  reference_answer: A read model follows the events. A result that is reused for a fixed time only changes when that time
    is up, whatever has happened meanwhile.
  difficulty: 3
- key: read-models-transfer-1
  concept: read-models
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: blanks
  prompt: A parking company stores an event each time a car enters or leaves a garage. Fill the gaps so that `view` returns
    how many cars are in each garage.
  code: true
  text: |-
    def view(events):
        cars = {}
        for kind, garage in events:
            change = {{1 if kind == 'in' else -1}}
            cars[garage] = {{cars.get(garage, 0) + change}}
        return cars
  decoys:
  - 1 if kind else -1
  - change
  - cars[garage] + change
  replies:
  - piece: 1 if kind else -1
    gap: 1
    note: Both `'in'` and `'out'` are non-empty texts, so every event adds a car.
  - piece: change
    gap: 2
    note: Each event then replaces the count, which ends at 1 or -1.
  - piece: cars[garage] + change
    gap: 2
    note: The first event of a garage raises a `KeyError`.
  reference_answer: 'Each event changes one count of the view: up by 1 for a car that enters, down by 1 for one that leaves.'
  difficulty: 3
- key: event-replay-pitfalls-distinguish-1
  concept: event-replay-pitfalls
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: A broker may deliver an event twice in a row. Which lines of a view's code leave the view the same after the
    second delivery as after the first?
  code: true
  groups:
    Same after a repeat:
    - stock = event.new_stock
    - seen.add(event.ticket)
    - last = max(last, event.time)
    Changes again:
    - stock = stock + event.change
    - seen.append(event.ticket)
    - logins += 1
  replies:
  - piece: stock = event.new_stock
    note: It sets the same value a second time.
  - piece: seen.add(event.ticket)
    note: A set holds each ticket once.
  - piece: last = max(last, event.time)
    note: The maximum of the same two times stays the same.
  - piece: stock = stock + event.change
    note: The change is applied twice.
  - piece: seen.append(event.ticket)
    note: A list then holds the ticket twice.
  - piece: logins += 1
    note: One login is counted as two.
  reference_answer: Setting a value, adding to a set and taking a maximum give the same result when repeated. Adding a
    number or appending to a list counts the event again.
  difficulty: 3
- key: event-replay-pitfalls-transfer-1
  concept: event-replay-pitfalls
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: A view is built again from a log of 27 million events. The rebuild handles 5,000 events per second, and 500
    new events are added to the log each second meanwhile. After how many minutes has it caught up?
  answer: 100
  tolerance: 0.5
  unit: minutes
  reference_answer: The gap shrinks by 5,000 - 500 = 4,500 events per second. 27,000,000 ÷ 4,500 = 6,000 seconds, which
    is 100 minutes.
  difficulty: 3
---

## Write down what happened {#event-sourcing}
<!-- locator: Idea 1 -->
<!-- concept: event-sourcing -->
<!-- level: beginner -->

A bank does not just keep the number "75 dollars". It keeps a ledger, a list of everything that happened:

- +100 salary
- -30 withdrawn
- +50 deposit
- -45 correction

Add it all up, and you have the balance: 75.

The balance follows from the ledger. The ledger does not follow from the balance. "75" does not tell you that somebody withdrew 30.

And nobody rubs out a wrong line. The deposit should have been 5, so the bank adds a line: -45. The mistake and the correction both stay visible.

Storing data this way is called **event sourcing**. Each line is an **event**.

<!-- level: intermediate -->

The bank keeps the ledger and computes the balance. **Event sourcing** does this for any data. The log of events is the system of record. The current state is derived from it.

Order 501 in a shop:

1. `OrderPlaced`, 180 dollars
2. `PaymentReceived`, 180 dollars
3. `OrderShipped`
4. `ItemReturned`, refund of 30 dollars

A normal table would hold one row, `501, part returned, 150`, and overwrite it each time. The log can also say when it was paid, and what the order looked like before the return.

Three rules:

- Events are only added, never changed. A mistake is put right by a new event.
- An event has a name in the past tense. It is a fact.
- A **command**, such as `PlaceOrder`, is a wish. It is checked first and can be refused. Only when it is accepted does it become an event.

<!-- level: advanced -->

How do you check a rule, such as "never below zero", if two commands arrive at once? A common way: each account has its own stream, and a writer says "add this as event 8". If event 8 already exists, the write is refused, and the writer reads again. This is **optimistic concurrency control**.

Good events say what people meant. `AddressCorrected` and `CustomerMoved` may change the same field, but they mean different things for the parcel that is on its way. A change log of table rows loses this.

Costs, and they are real:

- Events live for years, so today's code must understand old shapes.
- A simple question such as "all open orders" needs a prepared view.
- Developers must learn a different way of working.

Use it where the history has value: money, orders, bookings. For a table of settings it is too much.

**Where the picture breaks down:** adding up a ledger works in any order. Most events do not: "shipped" before "placed" makes no sense. The order in the log matters.


## The balance beside the ledger {#read-models}
<!-- locator: Idea 2 -->
<!-- concept: read-models -->
<!-- level: beginner -->

You stand at the cash machine and want to see your balance. Does the bank add up every line since you opened the account? That would take long.

So beside the ledger, the bank keeps the current balance. With each new line, it is brought up to date.

The bank can keep other summaries from the same ledger, too: the payments of this month, or the ten largest ones. Each of them answers one question quickly.

If a summary gets lost, no harm is done. The bank reads the ledger and writes it again.

Such a summary is called a **read model**. The ledger is for the truth, and the read models are for quick answers.

<!-- level: intermediate -->

Like the balance beside the ledger, a **read model** is a view that is kept up to date from the events. For the page "My orders", the shop keeps one row for each order of Ana. Watch it grow:

1. 501 placed, 180 dollars: a new row, `501, placed, 180`.
2. 501 paid: the row becomes `501, paid, 180`.
3. 502 placed, 30 dollars: a second row, `502, placed, 30`.
4. 501 shipped: `501, shipped, 180`.
5. 502 cancelled: `502, cancelled, 30`.
6. Items for 30 dollars returned from 501: `501, part returned, 150`.

The page reads two finished rows, not six events.

From the same six events you can build other views: open orders for the warehouse, or income per day for the accountant. Each has the shape that its question needs. If you need a new one next year, fill it from event 1.

A read model is derived data. Nobody writes into it by hand.

<!-- level: advanced -->

Separating the model for writing from the models for reading is called **CQRS**, command query responsibility segregation. It does not need event sourcing, and Martin Fowler warns that for most systems it adds risky complexity. Use it for the part of a system that needs it.

There are two ways to keep a view up to date:

- **In the same transaction** as the event. The view is never behind, but each write does more work, and both must be in one database.
- **Later, in the background.** Writes stay quick, and views can live elsewhere, such as in a search index. Then readers may see an old state for a moment.

In the second case, plan the screen for it. After a payment, show the result from the answer to the payment, not from a view that may lag.

To change a view, do not repair it in place. Build a second one from the log, let it catch up, compare, and switch the readers. You know this from rebuilding derived data.


## Reading history twice {#event-replay-pitfalls}
<!-- locator: Idea 3 -->
<!-- concept: event-replay-pitfalls -->
<!-- level: beginner -->

Somebody copies an old ledger to check the sums. One line says: "Sent 200 dollars to Ben." The copier writes the line down. Of course they do *not* send another 200 dollars.

A person knows this. A program does not. If its code says "when you read this line, send the money", it sends the money each time it reads the line.

There is a second danger. The copier is called to the telephone. Back at the desk: was line 57 already added, or not? Adding it twice makes the sum wrong. So a careful copier puts a mark after each finished line.

Programs that read events again need both habits: only compute, and remember the place.

<!-- level: intermediate -->

The copier must not send money again, and must know the last finished line. The same goes for a program that **replays** events.

**Only compute.** Code that builds a view changes the view and nothing else. Emails and payments belong in a separate part that is not run in a replay.

**Remember the place.** The view stores the number of the last event it has used. Say it stands at balance 70 after event 2, and event 3 is +50.

- Balance and number are saved in two steps. The program saves 120 and crashes. The number is still 2. After the restart, event 3 is used again: 170. Wrong.
- Both are saved in one transaction. After a crash the view says either (70, 2) or (120, 3). Both are right.

With the number, the view can also ignore an event that is delivered twice.

**Use nothing from today.** If the code asks for today's exchange rate, a replay next year gives other amounts. Put the rate into the event.

<!-- level: advanced -->

More traps show up over the years:

- **Old shapes.** Events from 2021 must still be readable. Many teams convert old shapes to the newest one while reading, so that the rest of the code knows only one.
- **Long streams.** Save a **snapshot** of the state from time to time and replay from there. Treat it as a cache: when the code changes, throw it away.
- **A fixed bug changes history.** If you repair the code and replay, last year's report shows other numbers. Often that is what you want. If the report was sent to a tax office, keep the old one as well.
- **Personal data.** Events are never changed, but people can ask for deletion. Keep personal data outside the events, or encrypt it with one key for each person and delete the key. Whether deleting a key is enough in law is debated, so ask a lawyer.

**Where the picture breaks down:** a ledger has one reader at a time. Views are often built by several workers at once, and then the order of events is guaranteed only within one stream.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- Designing Data-Intensive Applications: the part on event sourcing and separate models for reading.
- [Event Sourcing](https://martinfowler.com/eaaDev/EventSourcing.html) by Martin Fowler: with a section on external systems during a replay.
- [Event Sourcing pattern](https://learn.microsoft.com/en-us/azure/architecture/patterns/event-sourcing) in the Azure Architecture Center: when to use it, and when not.
- [CQRS](https://martinfowler.com/bliki/CQRS.html) by Martin Fowler: a short text with a warning.
