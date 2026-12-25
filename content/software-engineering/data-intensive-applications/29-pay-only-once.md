---
slug: pay-only-once
title: Pay only once
objectives:
- Say what a client knows when an answer is missing
- Use a key for each request so that a repeat has no second effect
- Design a payment in which no layer can charge twice
concepts:
- ambiguous-retries
- deduplication-keys
- end-to-end-deduplication
exercises:
- key: ambiguous-retries-do-1
  concept: ambiguous-retries
  kind: check
  dimension: comprehension
  format: choice
  prompt: 'Ana sends a new address to the bank on a form: "My address is now Mill Lane 4." No answer comes, so Ana
    sends the same form again. The bank has received both. What harm does this do?'
  options:
  - text: Ana now has two different addresses in the files of the bank
    note: Both forms name the same address, and the second one replaces it with itself.
  - text: None, since the address is the same after one form or two
    correct: true
  - text: The second form undoes the change that the first one made
    note: It says the same as the first and not the opposite.
  reference_answer: It depends on what the form asks for. "Set the address to X" can be done twice. "Pay 50 dollars"
    cannot.
  difficulty: 1
- key: ambiguous-retries-do-2
  concept: ambiguous-retries
  kind: check
  dimension: application
  format: blanks
  prompt: Ana has 300 dollars and pays 50. The program sends "charge 50" to the bank. The bank charges the account,
    but its answer gets lost. The program sees a timeout and sends "charge 50" again.
  text: 'After the first request, Ana has {{250}} dollars.

    The program does not know this. It knows only that {{no answer came}}.

    After the second request, Ana has {{200}} dollars.

    In all, Ana has paid {{100}} dollars.'
  decoys:
  - '300'
  - '50'
  - the charge failed
  replies:
  - piece: '300'
    gap: 1
    note: The bank did receive the first request and carried it out.
  - piece: '50'
    gap: 4
    note: That was the plan. How many times did the bank charge the account?
  - piece: the charge failed
    gap: 2
    note: It did not fail. What exactly has the program noticed?
  - piece: '250'
    gap: 3
    note: The bank sees a new request and carries it out as well.
  reference_answer: Each part did its job. The bank carried out what it was asked to do, and the program tried again
    after a timeout. Only the two together charged twice.
  difficulty: 2
- key: ambiguous-retries-do-3
  concept: ambiguous-retries
  kind: check
  dimension: application
  format: sort
  prompt: A program got no answer and sends the same request again without a second thought. For which requests is
    this safe?
  groups:
    Safe to repeat:
    - Read the balance of an account
    - Set the address to Mill Lane 4
    - Delete the draft with the number 88
    Not safe to repeat:
    - Take 50 dollars off the balance
    - Create a new order for a lamp
    - Send an email to the customer
  replies:
  - piece: Read the balance of an account
    note: Reading changes nothing.
  - piece: Set the address to Mill Lane 4
    note: After the second time, the address is the same as after the first.
  - piece: Delete the draft with the number 88
    note: After the second time, the draft is still gone. The answer may differ, but not the state.
  - piece: Take 50 dollars off the balance
    note: Each time, another 50 dollars disappear.
  - piece: Create a new order for a lamp
    note: Two orders, two lamps, two bills.
  - piece: Send an email to the customer
    note: The customer gets it twice.
  reference_answer: A request that has the same effect once or many times is called *idempotent*. The others need
    some help before you may repeat them.
  difficulty: 2
- key: ambiguous-retries-do-4
  concept: ambiguous-retries
  kind: check
  dimension: comprehension
  format: choice
  prompt: To avoid double charges, a developer decides never to repeat a payment request. After a timeout, the customer
    sees "Something went wrong". What is the drawback?
  options:
  - text: Nobody knows whether the payment went through
    correct: true
  - text: None, since without an answer nothing was charged
    note: The answer may have been lost after the charge.
  - text: The bank will repeat the request by itself later on
    note: The bank has answered and thinks that all is done.
  reference_answer: The customer will probably click again, and then the repeat happens anyway. It is better to make
    repeats safe than to forbid them.
  difficulty: 2
- key: deduplication-keys-do-1
  concept: deduplication-keys
  kind: check
  dimension: comprehension
  format: choice
  prompt: 'A bank prints a number on each payment form. Copies of a form keep their number. A clerk finds three forms
    by Ana on the desk: number 71 for 50 dollars, number 72 for 50 dollars, and once more number 71 for 50 dollars.
    How much should be charged?'
  options:
  - text: 100 dollars
    correct: true
  - text: 50 dollars
    note: All three look alike. But number 72 is a payment of its own.
  - text: 150 dollars
    note: Two of the forms carry the same number, so one is a copy of the other.
  reference_answer: The amount and the name are not enough to tell a copy from a second payment. The number is.
  difficulty: 1
- key: deduplication-keys-do-2
  concept: deduplication-keys
  kind: check
  dimension: application
  format: blanks
  prompt: Ana has 200 dollars and pays 30. The program makes the key `k-88` for this payment. The server keeps a table
    of keys with the answers it gave. The first request arrives, but the answer gets lost.
  text: 'The server does not know the key yet. It charges the account, which now holds {{170}} dollars, and saves
    the key together with the answer.

    The program sends the request again, with {{the same key}}.

    The server finds the key and sends back {{the saved answer}}.

    In all, the account was charged {{1}} time.'
  decoys:
  - '140'
  - a new key
  - '2'
  - an error
  replies:
  - piece: '140'
    gap: 1
    note: That would be the balance after two charges.
  - piece: a new key
    gap: 2
    note: Then the server would take the request for another payment.
  - piece: '2'
    gap: 4
    note: The second request found the key. What did the server do then?
  - piece: an error
    gap: 3
    note: The payment went well. An error would make Ana believe the opposite.
  reference_answer: The repeat has no second effect, and it still gets a useful answer. The key belongs to the payment
    and not to the attempt.
  difficulty: 2
- key: deduplication-keys-do-3
  concept: deduplication-keys
  kind: check
  dimension: application
  format: blanks
  prompt: 'A payment is saved with the key of its request. If a request comes twice, the second one must change nothing
    and cause no error. Then the program can read the saved row.


    Two pieces in the bank are mistakes.'
  text: "CREATE TABLE payments (\n  request_key TEXT {{PRIMARY KEY}},\n  customer TEXT,\n  amount INTEGER\n);\n\n\
    INSERT INTO payments VALUES ('k-71', 'Ana', 50)\nON CONFLICT (request_key) DO {{NOTHING}};"
  decoys:
  - NOT NULL
  - UPDATE SET amount = payments.amount + 50
  code: true
  replies:
  - piece: NOT NULL
    gap: 1
    note: This only forbids an empty key. The same key could be saved twice, and the database refuses the ON CONFLICT
      line because no rule makes the key unique.
  - piece: UPDATE SET amount = payments.amount + 50
    gap: 2
    note: The second request then turns 50 dollars into 100. This is the double charge.
  reference_answer: The uniqueness rule does the real work. Even if two copies of a request arrive at the same moment,
    only one row can be inserted.
  difficulty: 3
- key: deduplication-keys-do-4
  concept: deduplication-keys
  kind: check
  dimension: comprehension
  format: choice
  prompt: A server has saved the key `k-71` with a charge of 50 dollars. Now a request comes with the same key and
    an amount of 80 dollars. What should the server do?
  options:
  - text: Charge 80 dollars, since this is the newer request
    note: Then the key no longer protects anything. And the 50 dollars have been charged already.
  - text: Refuse it with an error, since the two do not match
    correct: true
  - text: Send back the saved answer, since the key is known
    note: The client would believe that 80 dollars were paid.
  reference_answer: The key was used for two different payments, and that is a mistake in the client. A loud error
    helps to find it. Some payment services compare the contents for this reason.
  difficulty: 3
- key: end-to-end-deduplication-do-1
  concept: end-to-end-deduplication
  kind: check
  dimension: comprehension
  format: choice
  prompt: A firm puts a number on each letter as it arrives at the reception. Dana is not sure whether a payment form
    has arrived, and so sends a second copy. Can these numbers show that the second letter is a repeat?
  options:
  - text: Yes, since each letter has a number now
    note: What matters is whether the two copies get the *same* number.
  - text: Yes, if the reception numbers them without a gap
    note: Then they are perhaps 311 and 312. Nothing says that they belong together.
  - text: No, the two letters get two different numbers
    correct: true
  reference_answer: A number that is given on arrival counts letters. It says nothing about the wish behind them.
    That number must come from the sender.
  difficulty: 1
- key: end-to-end-deduplication-do-2
  concept: end-to-end-deduplication
  kind: check
  dimension: application
  format: blanks
  prompt: Ana clicks "Pay". The browser sends the request over a TCP connection. TCP sends lost pieces of data again
    and removes duplicates within one connection. No request key is used.
  text: 'A piece of the request gets lost. TCP sends it again, and the server gets the request {{once}}.

    The server charges the account. Then the connection breaks before the answer arrives.

    The page tries again over a new connection. For TCP, this is {{new data}}.

    The database sees two transactions, and {{both commit}}.'
  decoys:
  - a duplicate
  - twice
  - one is refused
  replies:
  - piece: a duplicate
    gap: 2
    note: TCP compares only what belongs to one and the same connection.
  - piece: twice
    gap: 1
    note: TCP removes duplicates within the connection. That worked here.
  - piece: one is refused
    gap: 3
    note: Is there anything that tells the database that they belong together?
  - piece: a duplicate
    gap: 1
    note: Nothing was duplicated here. The lost piece was sent again.
  reference_answer: TCP did all that it promises. The repeat came from a higher level, and only something at that
    level can recognise it.
  difficulty: 3
- key: end-to-end-deduplication-do-3
  concept: end-to-end-deduplication
  kind: check
  dimension: application
  format: order
  prompt: A payment is made safe from end to end, from the click to the row in the database. The answer to the first
    attempt gets lost. Put the events in order.
  items:
  - Ana clicks "Pay", and the page makes the key k-71
  - The page sends the payment with k-71
  - The server saves the key and the charge in one transaction
  - The answer gets lost, and the page sends k-71 again
  - The server finds k-71 and sends back the first answer
  decoys:
  - The server makes a new key for each request that arrives
  replies:
  - piece: The server makes a new key for each request that arrives
    note: Then the first attempt and the repeat have two different keys.
  - piece: The page sends the payment with k-71
    before: Ana clicks "Pay", and the page makes the key k-71
    note: There is no key yet that could be sent.
  - piece: The server finds k-71 and sends back the first answer
    before: The server saves the key and the charge in one transaction
    note: It can only find what has been saved.
  reference_answer: One key goes with the payment through all layers. Each layer may lose something or repeat it,
    and the end result is still one charge.
  difficulty: 2
- key: end-to-end-deduplication-do-4
  concept: end-to-end-deduplication
  kind: check
  dimension: comprehension
  format: choice
  prompt: A server deletes request keys after 24 hours. A phone app stores payments while it is offline and sends
    them later. It sends one payment, gets no answer, and then the phone is off for three days. What is the danger
    when it is switched on again?
  options:
  - text: The server takes the repeat for a new payment
    correct: true
  - text: The server refuses all payments from this phone
    note: An unknown key is not refused. It looks like the first attempt of a new payment.
  - text: The app has forgotten the key of this payment
    note: It has saved the payment with its key. The other side has forgotten it.
  reference_answer: Keys must be kept for longer than any client may go on trying. If this is not possible, the app
    must ask about the state of an old payment before it sends it again.
  difficulty: 3
- key: ambiguous-retries-recall-1
  concept: ambiguous-retries
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: A client sent a request and got no answer in time. What may have happened on the server?
  options:
  - text: Nothing, since a finished request always sends an answer
    note: The answer can get lost on its way back.
  - text: Everything, since a request that was sent has arrived
    note: The request can get lost on its way there.
  - text: Everything, nothing, or the work is still going on
    correct: true
  reference_answer: From the outside, a lost request, a lost answer and a slow server look the same.
  difficulty: 1
- key: ambiguous-retries-recall-2
  concept: ambiguous-retries
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does it mean that a request is idempotent?
  options:
  - text: Repeating it gives exactly the same answer each time
    note: The answer may differ. A second delete may say "not found". What counts is the state.
  - text: Repeating it has the same effect as doing it once
    correct: true
  - text: Repeating it is refused by the server with an error
    note: It may be accepted. The second time simply changes nothing more.
  reference_answer: In HTTP, GET, PUT and DELETE are defined in this way. POST is not.
  difficulty: 1
- key: ambiguous-retries-solve-1
  concept: ambiguous-retries
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: A stock service has 10 lamps. A client sends "take 1 lamp off" and gets no answer. The client then sends
    the request once more, and this time all goes well.
  typed: true
  accept:
  - - nine
    - Nine
    - NINE
  - - eight
    - Eight
    - EIGHT
  - - none
    - None
    - NONE
    - neither
    - Neither
    - NEITHER
    - no case
    - No case
    - NO CASE
    - neither of them
    - Neither of them
    - NEITHER OF THEM
    - zero
    - Zero
    - ZERO
  text: 'If the first request was lost, the stock is now {{9}}.

    If only the first answer was lost, the stock is now {{8}}.

    After the timeout, how many of these two cases could the client rule out? {{0}}.'
  decoys:
  - '10'
  - '1'
  - '2'
  replies:
  - piece: '10'
    gap: 1
    note: The second request was carried out.
  - piece: '10'
    gap: 2
    note: Both requests were carried out in this case.
  - piece: '1'
    gap: 3
    note: What the client saw was the same in both cases.
  - piece: '2'
    gap: 3
    note: What the client saw was the same in both cases.
  - piece: '9'
    gap: 2
    note: In this case the service has carried out the first request too.
  reference_answer: The client cannot tell the cases apart. So the server must be able to recognise the repeat.
  difficulty: 2
- key: ambiguous-retries-solve-2
  concept: ambiguous-retries
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: 'A developer says: "The charge runs in a database transaction. Transactions are all or nothing, so a retry
    cannot charge twice." What is wrong?'
  options:
  - text: A transaction can be half done if the answer gets lost
    note: The transaction is complete. Only the news of it is missing.
  - text: A transaction is not allowed to change the balance of an account
    note: That is one of its most common uses.
  - text: Each request is a transaction of its own, and both commit
    correct: true
  reference_answer: Atomicity holds within one transaction. The database does not know that the second one was meant
    to be the same payment.
  difficulty: 3
- key: ambiguous-retries-solve-3
  concept: ambiguous-retries
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A shop sends 10,000 payment requests a day. 2% of them time out. In half of these cases, the charge had
    already gone through. The program repeats each timed-out request once, without any protection, and the repeats
    all succeed. How many customers are charged twice each day?
  answer: 100
  tolerance: 0
  unit: customers
  reference_answer: 2% of 10,000 is 200, and half of them is 100. A rare error becomes daily work for the customer
    service.
  difficulty: 2
- key: deduplication-keys-recall-1
  concept: deduplication-keys
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Who should make the key for a payment, and when?
  options:
  - text: The client, before its first attempt
    correct: true
  - text: The client, before each new attempt
    note: Each attempt would have another key, and the server could not connect them.
  - text: The server, when a request arrives
    note: The server cannot know whether it has seen the same wish before.
  reference_answer: All attempts must carry the same key. So it must exist before the first one.
  difficulty: 2
- key: deduplication-keys-recall-2
  concept: deduplication-keys
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Why are the key and the charge saved in the same transaction?
  options:
  - text: Two transactions would use two different keys
    note: The key comes from the client and stays the same.
  - text: The database can search for the key more quickly
    note: The speed of the search depends on the index.
  - text: A crash must not leave one without the other
    correct: true
  reference_answer: With a charge and no key, the retry charges again. With a key and no charge, the retry is told
    "done", and nothing was paid.
  difficulty: 2
- key: deduplication-keys-solve-1
  concept: deduplication-keys
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: 'Requests arrive as pairs of a key and an amount. Repeated requests have the same key. Return how much money
    is charged in all.


    Example: `charged([(''a'', 50), (''a'', 50), (''b'', 50)])` returns `100`.


    Three pieces in the bank are mistakes.'
  text: "def charged(requests):\n    done = {}\n    total = 0\n    for key, amount in requests:\n        if {{key\
    \ not in done}}:\n            total += amount\n            done[{{key}}] = 'paid'\n    return {{total}}"
  decoys:
  - amount not in done
  - amount
  - len(done)
  code: true
  replies:
  - piece: amount not in done
    gap: 1
    note: The keys are stored, and the amounts are looked up. No amount is ever found. `charged([('a', 50), ('a',
      50), ('b', 50)])` returns `150`.
  - piece: amount
    gap: 2
    note: Now the amounts are stored, and the keys are never found. `charged([('a', 50), ('a', 50), ('b', 50)])` returns
      `150`.
  - piece: len(done)
    gap: 3
    note: This is the number of payments and not the money. `charged([('a', 50), ('a', 50), ('b', 50)])` returns `2`.
  reference_answer: Two payments of 50 dollars with different keys are two payments. The amount plays no part in recognising
    a repeat.
  difficulty: 3
- key: deduplication-keys-solve-2
  concept: deduplication-keys
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: A developer writes the client of a payment service that recognises keys. Customers are still charged twice
    now and then. Find the wrong line and fix it.
  lines:
  - Ana clicks "Pay"
  - Make a key for this payment and save it
  - Send the payment with the key
  - If no answer comes, make a new key and send again
  - When an answer comes, show it to Ana
  wrong: 3
  fix: If no answer comes, send again with the saved key
  decoys:
  - If no answer comes, send again without any key
  - If no answer comes, send the time as the key
  replies:
  - piece: If no answer comes, send again without any key
    note: The server cannot recognise the repeat at all.
  - piece: If no answer comes, send the time as the key
    note: The time is different for each attempt, so it is a new key as well.
  reference_answer: For the server, a new key means a new payment. The key must stay the same until the payment is
    settled.
  difficulty: 2
- key: deduplication-keys-solve-3
  concept: deduplication-keys
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A server first saves the key of a payment in one transaction. Then it charges the account in a second one.
    It crashes between the two. The client sends the request again with the same key. What happens?
  options:
  - text: The account is charged twice in all
    note: The first attempt never came to the charge.
  - text: The client hears "done", and nothing was charged
    correct: true
  - text: The account is charged once, as it should be
    note: The server finds the key. What does it conclude from that?
  reference_answer: The key says that the work is done, and that is not true. Save both in one transaction, or save
    the state "started" and check it at a retry.
  difficulty: 3
- key: deduplication-keys-solve-4
  concept: deduplication-keys
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: Two copies of one payment request reach a server at the same moment. The program first searches for the
    key. If it is not there, it inserts the payment.
  typed: true
  accept:
  - - 'no'
    - 'No'
    - 'NO'
    - none
    - None
    - NONE
    - zero
    - Zero
    - ZERO
  - - both
    - Both
    - BOTH
    - two
    - Two
    - TWO
  - - Unique
    - UNIQUE
    - a primary key
    - A primary key
    - A PRIMARY KEY
    - primary key
    - Primary key
    - PRIMARY KEY
    - the primary key
    - The primary key
    - THE PRIMARY KEY
    - declared unique
    - Declared unique
    - DECLARED UNIQUE
    - uniqueness
    - Uniqueness
    - UNIQUENESS
  text: 'Both copies search before either has inserted anything, so both find {{0}} rows.

    If the table has no rule for the key, {{2}} payments are saved.

    To let the database refuse the second one, the key column must be {{unique}}.'
  decoys:
  - '1'
  - '3'
  - sorted
  replies:
  - piece: '1'
    gap: 1
    note: Nothing has been inserted yet.
  - piece: '1'
    gap: 2
    note: Each copy goes on to its insert. What would stop the second one?
  - piece: '3'
    gap: 2
    note: There are only two copies.
  - piece: sorted
    gap: 3
    note: Sorting helps to find a key quickly. It does not forbid a second one.
  reference_answer: Checking first and writing later leaves a gap. A rule in the database has no such gap.
  difficulty: 3
- key: end-to-end-deduplication-recall-1
  concept: end-to-end-deduplication
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Why can the network alone not guarantee that a payment is made only once?
  options:
  - text: Networks are too slow to compare all messages with each other
    note: Speed is not the point. What would show that two messages mean the same payment?
  - text: A repeat by the user or program looks like a new message
    correct: true
  - text: Networks always deliver each message at least two times
    note: Most messages arrive once.
  reference_answer: This is an example of the end-to-end argument. Only the ends know what a message is meant to do,
    so the final check belongs there.
  difficulty: 2
- key: end-to-end-deduplication-recall-2
  concept: end-to-end-deduplication
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What is a common, honest meaning of "exactly once" for payments?
  options:
  - text: It may arrive several times and takes effect once
    correct: true
  - text: It is sent once and is sure to arrive that one time
    note: No network can promise that. If an answer is missing, you must send again or live with the doubt.
  - text: It is sent once and may get lost on its way
    note: That is called at most once.
  reference_answer: At-least-once delivery and a check for duplicates together give one effect.
  difficulty: 2
- key: end-to-end-deduplication-solve-1
  concept: end-to-end-deduplication
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A shop lets customers pay in an app. Its server calls a payment service that accepts request keys. Which
    design is safest against double charges?
  options:
  - text: The server makes a key when a request arrives
    note: If the app repeats its request, the server makes a second key, and the service charges twice.
  - text: The server skips equal amounts within a minute
    note: A customer who buys two tickets one after the other pays for only one of them.
  - text: The app makes a key, and the server passes it on
    correct: true
  reference_answer: The key has to be made where the wish is born, and it has to reach the place where the money moves.
    Any layer in between may then repeat the request.
  difficulty: 3
- key: end-to-end-deduplication-solve-2
  concept: end-to-end-deduplication
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: A server asks a payment service to charge 50 dollars and sends the key `k-9`. The service charges the card.
    The server crashes before it has saved the result. After its restart, it finds the payment marked as "started".
  typed: true
  accept:
  - - K-9
    - k9
    - K9
    - k 9
    - K 9
    - the same key
    - The same key
    - THE SAME KEY
    - same key
    - Same key
    - SAME KEY
  - - once
    - Once
    - ONCE
    - one
    - One
    - ONE
  - - twice
    - Twice
    - TWICE
    - two
    - Two
    - TWO
  text: 'The server does not know whether the card was charged.

    It sends the request again, with the key {{k-9}}.

    The payment service recognises the key, and the number of charges stays at {{1}}.

    If the server had used a new key, the number of charges would be {{2}}.'
  decoys:
  - k-10
  - '0'
  - '3'
  replies:
  - piece: k-10
    gap: 1
    note: What would the service think of a key that it has never seen?
  - piece: '0'
    gap: 2
    note: The card was charged before the crash.
  - piece: '3'
    gap: 3
    note: There was one charge before the crash and one after it.
  - piece: '2'
    gap: 2
    note: What does the service do with a key that it knows?
  reference_answer: The server must save "started" and the key *before* it calls the service. Otherwise it would not
    know after the crash that there is something to ask about.
  difficulty: 3
- key: end-to-end-deduplication-solve-3
  concept: end-to-end-deduplication
  kind: end_check
  stage: apply
  dimension: application
  format: sort
  prompt: A payment request can be doubled at different places. The key is made once, when the customer opens the
    payment page. Who can remove the double?
  groups:
    TCP removes it:
    - A lost packet is sent again in the same connection
    - A packet arrives twice in the same connection
    Only the request key shows it:
    - The page sends the request again after a timeout
    - The customer taps "Pay" twice on the same page
    - A worker reads the same message from a queue again
  replies:
  - piece: A lost packet is sent again in the same connection
    note: Packets in a connection are numbered.
  - piece: A packet arrives twice in the same connection
    note: Both carry the same number within the connection.
  - piece: The page sends the request again after a timeout
    note: For the network, this is a new request.
  - piece: The customer taps "Pay" twice on the same page
    note: These are two complete requests. The network has no reason to drop one.
  - piece: A worker reads the same message from a queue again
    note: The first delivery and the second one are both complete.
  reference_answer: Low layers remove the doubles that they make themselves. The doubles made above them need a key
    that comes from above.
  difficulty: 2
- key: end-to-end-deduplication-solve-4
  concept: end-to-end-deduplication
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: A team writes down how it avoids double payments from end to end. One line leaves a gap. Find it and fix
    it.
  lines:
  - The page makes a key when it is opened
  - Each attempt sends this key
  - The server gives each attempt a new key for the bank
  - The bank refuses to charge one key twice
  wrong: 2
  fix: The server hands the key of the page on to the bank
  decoys:
  - The server hands only the amount on to the bank
  - The server waits for a minute before it calls the bank
  replies:
  - piece: The server hands only the amount on to the bank
    note: Then the bank cannot tell a repeat from a second payment of the same amount.
  - piece: The server waits for a minute before it calls the bank
    note: The repeat then arrives a minute later, and with another key.
  reference_answer: A chain is only as good as its weakest link. If one layer replaces the key, the layers after it
    can no longer recognise a repeat.
  difficulty: 3
- key: ambiguous-retries-connect-1
  concept: ambiguous-retries
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: Two programs could cause trouble in a shop. Program 1 reads the stock 10, works out 9 and writes 9. Program
    2 sends "take 1 off". Each request is repeated once after a lost answer, and nobody else changes the stock. Which
    repeat makes the stock wrong?
  options:
  - text: The repeat of program 1, which writes the number 9 once more
    note: The stock is 9 before and after this repeat.
  - text: The repeat of program 2, which takes off a second lamp
    correct: true
  - text: Both repeats, since each of the two requests arrives twice
    note: Compare the stock after one request and after two.
  reference_answer: '"Set it to 9" is safe to repeat, but it can overwrite the sale of somebody else. "Take 1 off"
    is safe against others, but not against repeats. With a key, "take 1 off" is safe against both.'
  difficulty: 4
- key: end-to-end-deduplication-connect-2
  concept: end-to-end-deduplication
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: A shop saves an order and an outbox row in one transaction. The relay sends each message at least once to
    a payment service that recognises request keys. Which key should the message carry?
  options:
  - text: A key made by the relay for each send
    note: If the relay repeats a message, the key is new, and the customer pays twice.
  - text: The time at which the relay sends it
    note: That is different for each attempt.
  - text: A key saved in the outbox row
    correct: true
  reference_answer: The outbox makes sure that no message is lost, and the key makes sure that no repeat has an effect.
    Together they give one charge for each order.
  difficulty: 3
- key: ambiguous-retries-distinguish-1
  concept: ambiguous-retries
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: blanks
  prompt: The stock is 10. Program P sends "set the stock to 9" and the answer is lost. Then another sale takes 2 lamps
    off. After that, P sends the same request again.
  text: Before the retry the stock is {{7}}. After the retry it is {{9}}. The other sale is {{undone}}.
  decoys:
  - '8'
  - '6'
  - kept
  replies:
  - piece: '8'
    gap: 1
    note: The first request took effect (9), and the sale took 2 more.
  - piece: '6'
    gap: 2
    note: The request sets a number. It does not subtract.
  - piece: kept
    gap: 3
    note: The count no longer shows the 2 lamps that were sold.
  reference_answer: Idempotent means that repeating changes nothing more when nothing happens in between. It does not
    protect what others did meanwhile.
  difficulty: 3
- key: ambiguous-retries-transfer-1
  concept: ambiguous-retries
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: fix
  prompt: A program must close a garage door, which is open. The command arrives, but the answer is lost, so it is sent
    again. With this code the door ends up open. Find the line and fix it.
  code: true
  lines:
  - 'for attempt in range(3):'
  - '    reply = send(''toggle'')'
  - '    if reply == ''ok'':'
  - '        break'
  wrong: 1
  fix: '    reply = send(''close'')'
  decoys:
  - '    reply = send(''open'')'
  - '    reply = send(''stop'')'
  replies:
  - piece: '    reply = send(''open'')'
    note: The door stays open however often this is sent.
  - piece: '    reply = send(''stop'')'
    note: The door is standing still already, so it stays open.
  reference_answer: Name the state that you want, not a change from the present one. Then a repeat does no harm.
  difficulty: 3
- key: deduplication-keys-distinguish-1
  concept: deduplication-keys
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: blanks
  prompt: 'A request key recognises the same request again. A version check recognises that a request worked from old
    data. Case 1: "add 5 points" is sent again after a timeout. Case 2: two editors opened a page at version 7, and both
    save.'
  text: In case 1, the two requests carry {{the same key}}, and the {{key check}} stops the second. In case 2, the saves
    carry {{two different keys}}, and the {{version check}} stops the second.
  decoys:
  - no key at all
  replies:
  - piece: two different keys
    gap: 1
    note: A retry is the same intention, so it keeps its key.
  - piece: the same key
    gap: 3
    note: Each editor's save is a request of its own.
  - piece: key check
    gap: 4
    note: The keys differ, so the server takes both as new.
  reference_answer: A key stops a repeat of one intention. Two different intentions need a check of what each was based
    on.
  difficulty: 3
- key: deduplication-keys-transfer-1
  concept: deduplication-keys
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: fix
  prompt: A worker may get the same message twice. `SEEN` is `INSERT OR IGNORE INTO seen VALUES (?)` into a unique column.
    `add` adds points to an account in the same database. The points must be added once. Find the line and fix it.
  code: true
  lines:
  - 'def handle(db, msg, points):'
  - '    with db:'
  - '        new = db.execute(SEEN,'
  - '              [msg]).rowcount'
  - '        add(db, points)'
  wrong: 4
  fix: '        if new: add(db, points)'
  decoys:
  - '        if not new: add(db, points)'
  - '        if msg: add(db, points)'
  replies:
  - piece: '        if not new: add(db, points)'
    note: A new message adds nothing, and only its repeat does.
  - piece: '        if msg: add(db, points)'
    note: A repeat has the same `msg`, so it adds again.
  reference_answer: The insert tells whether the message is new, through the number of rows it added. The effect must
    depend on that, in the same transaction.
  difficulty: 3
- key: end-to-end-deduplication-distinguish-1
  concept: end-to-end-deduplication
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: choice
  prompt: A web server makes a new key for every request that reaches it, and uses that key for all its calls to the bank.
    Which of these can still charge Ana twice?
  options:
  - text: Ana taps "Pay" twice on the page
    correct: true
  - text: The server calls the bank again after a timeout
    note: Both calls belong to one request and carry its key.
  - text: The server's HTTP library resends one call
    note: The call is the same, with the same key.
  reference_answer: A key protects only the stretch that it travels. One made at the server cannot join two requests from
    the browser.
  difficulty: 3
- key: end-to-end-deduplication-transfer-1
  concept: end-to-end-deduplication
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: fix
  prompt: A booking form makes one key for each booking. The booking then passes through a queue to a partner hotel, and
    a worker may try several times. Find the line that allows double bookings, and fix it.
  lines:
  - The form makes a key for the booking.
  - The site puts booking and key in a queue.
  - A worker sends it with a new ID per try.
  - The partner books each ID only once.
  wrong: 2
  fix: A worker sends it with the form's key.
  decoys:
  - A worker sends it with the worker's ID.
  - A worker sends it with the time of sending.
  replies:
  - piece: A worker sends it with the worker's ID.
    note: All of a worker's bookings share one ID, so the partner books only the first.
  - piece: A worker sends it with the time of sending.
    note: Each try has another time, so each try books again.
  reference_answer: The key from the form stays the same on every try and differs between bookings. So it has to reach
    the partner.
  difficulty: 3
---

## No answer from the bank {#ambiguous-retries}
<!-- locator: Idea 1 -->
<!-- concept: ambiguous-retries -->
<!-- level: beginner -->

Ana sends a payment form to the bank. "Pay 50 dollars to the lamp shop." The bank usually sends a confirmation.

This time, nothing comes. There are two stories that fit:

- The form got lost. The bank knows nothing, and the shop has no money.
- The bank has paid, and the *confirmation* got lost.

Ana cannot tell the two apart. In both cases, the letter box is empty.

Now Ana must choose. If Ana sends the form again, the bank may pay twice. If Ana does nothing, the shop may never get its money.

Programs are in this position every day. They send a **request** over the network and wait. If no **response** comes in time, this is a **timeout**. The program does not know what happened on the other side.

Many programs then simply send the request again. This is called a **retry**. For a payment, a careless retry costs money.

<!-- level: intermediate -->

Ana's empty letter box, traced in a system. The balance is 300 dollars, and the request says "charge 50".

**Case 1: the request is lost.** The balance stays at 300. A retry makes it 250. That is right.

**Case 2: the response is lost.** The server has charged the account, and the balance is 250. A retry makes it 200. Ana has paid 100 dollars.

The client sees the same in both cases, a timeout. There is a third case too. The server is slow, and the first request is still being worked on while the retry arrives.

A transaction on the server does not help. Each attempt is a complete transaction, and both commit.

For some requests, a retry does no harm:

- "Read the balance" changes nothing.
- "Set the address to Mill Lane 4" leads to the same state each time.

Such requests are **idempotent**. "Charge 50" is not. The next idea shows how to make it so.

<!-- level: advanced -->

**What HTTP says.** The standard calls GET, HEAD, PUT and DELETE idempotent. If a connection breaks, a client may repeat them by itself. POST is not on this list, and payments are usually sent by POST. The word is about the effect that was intended, not about the answer. A second DELETE may return "not found".

**Two bad ways out.**

- *Never retry.* This is called **at most once**. Lost requests stay lost, and customers click again anyway.
- *Always retry.* This is called **at least once**. Nothing is lost, but some things happen twice.

**Idempotent does not mean safe from others.** "Set the stock to 9" can be repeated. But if somebody sold a lamp between the two attempts, the late repeat overwrites their change.

**Retries have a cost.** If a service is slow because it is overloaded, retries make it slower. Limit their number, wait longer each time, and add a random part to the wait, so that not all clients return at the same moment.


## A number on every form {#deduplication-keys}
<!-- locator: Idea 2 -->
<!-- concept: deduplication-keys -->
<!-- level: beginner -->

A bank clerk finds two forms by Ana on the desk. Both say "Pay 50 dollars to the lamp shop".

The clerk cannot tell what Ana wants. Perhaps Ana bought two lamps. Perhaps Ana sent the form again because no answer came.

So the bank prints a **number** on each form. If Ana sends a copy of a form, the copy has the same number. For a second lamp, Ana takes a new form with a new number.

The clerk keeps a list of all numbers that have been paid.

- A new number: pay, and write the number on the list.
- A number that is on the list: do not pay again. Send Ana the confirmation once more.

Now Ana can send a form as often as needed.

In a program, this number is called an **idempotency key** or request key. The client makes it, and the server keeps the list.

<!-- level: intermediate -->

The number on the form becomes a column. Ana has 300 dollars and pays 50 with the key `k-71`.

1. The client makes `k-71` **before** the first attempt and saves it.
2. The server gets the request. In **one transaction**, it inserts the row `k-71` and charges the account. The balance is 250.
3. The answer gets lost.
4. The client sends the request again, with `k-71`.
5. The server tries to insert `k-71`. The column is **unique**, so this fails. Nothing is charged, and the server sends back the saved answer.

Three details carry the whole idea:

- **The same key for each attempt.** A new key would be a new payment.
- **One transaction for key and effect.** A crash between the two would leave a charge without a key, or a key without a charge.
- **A uniqueness rule.** "Search first, then insert" has a gap, in which two copies can both find nothing.

<!-- level: advanced -->

**Two copies at once.** The retry may arrive while the first attempt is still running. With a unique column in PostgreSQL, the second insert waits until the first transaction ends. If that one commits, the second finds a conflict. If it aborts, the second goes ahead.

**What the answer should be.** Save the result with the key and send the same one again. Stripe describes this for its payment interface. It also compares the contents. If a known key comes with other contents, it returns an error.

**How long to keep keys.** The list grows. Stripe says that, for version 1 of its interface, it removes keys once they are at least 24 hours old. After that, the same key counts as a new request. A client must stop trying before that.

**Do not guess from the contents.** A server could treat two equal payments within a minute as one. Then a customer who really buys two tickets pays for one.

**No agreed standard yet.** An `Idempotency-Key` header for HTTP is a draft at the IETF. Look up how your service expects the key.


## The post office cannot help {#end-to-end-deduplication}
<!-- locator: Idea 3 -->
<!-- concept: end-to-end-deduplication -->
<!-- level: beginner -->

The post office improves its service. It now promises that each letter is delivered exactly once.

That is good, but it does not solve the problem. Ana gets no answer and posts a *second* letter with the same form. For the post office, these are two letters. It delivers both, exactly once each.

Only Ana knows that both letters mean the same payment. So the hint must come from Ana. It is the number on the form. And only the bank can act on it, because it moves the money.

The number has to travel the whole way, from the person who wants to pay to the place where the money moves.

A payment on the web passes through many hands. There is a page, a network, a server, perhaps a queue, and a bank. Each of them can repeat something. One key that goes through all of them protects against all of these repeats. This is called an **end-to-end** solution.

<!-- level: intermediate -->

The post office stands for the layers in between. Follow one payment through them. Each layer removes only the doubles that it knows of:

- **TCP** numbers the data within one connection. A packet that is sent again is recognised. A retry over a new connection is not.
- **The database transaction** makes one attempt all or nothing. It does not know that a second attempt means the same.
- **A message queue** may deliver a message again if a worker crashes before it confirms.

So the key goes along the whole path:

1. The page makes `k-71` when Ana opens the payment form.
2. The server saves `k-71` with the state "started".
3. The server asks the payment service and sends `k-71` along.
4. The service charges once for this key.
5. The server saves the answer.

If the server crashes after step 3, it does not know the result. It asks again with `k-71`. If the card was charged, it gets the first answer. If not, the charge is made now.

<!-- level: advanced -->

**An old principle.** In 1984, Saltzer, Reed and Clark described the *end-to-end argument*. A function such as removing duplicates can be done fully only with the knowledge of the ends. Lower layers may still do a part of it, to save work. TCP is useful, but it is not enough.

**"Exactly once" needs a second look.** No system can make sure that a message is *sent* only once and also never lost. What is meant is one **effect**. The message comes at least once, and repeats change nothing. Ask how far this reaches. It often ends at the edge of the product that promises it.

**What remains.** Some receivers accept no key, for example a mail server or an old bank interface. Then you can only save "started", ask for the state afterwards, or let a person decide. Compare your records with those of the bank every day.

**Where the picture breaks down:** a clerk at the bank might notice two equal forms and call Ana. A server does not wonder. Without a key, it carries out both, with full confidence.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- Designing Data-Intensive Applications: the parts on duplicates and on end-to-end correctness.
- [Idempotent requests](https://docs.stripe.com/api/idempotent_requests) at Stripe: how a payment service handles keys.
- [Making retries safe with idempotent APIs](https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/): experience from Amazon, with late requests and changed contents.
- [End-to-end arguments in system design](https://web.mit.edu/Saltzer/www/publications/endtoend/endtoend.pdf): the paper of 1984, with duplicates as one of its examples.
