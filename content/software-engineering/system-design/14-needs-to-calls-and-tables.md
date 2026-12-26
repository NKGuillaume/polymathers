---
slug: needs-to-calls-and-tables
title: From needs to calls and tables
objectives:
- Turn user actions into calls, with what goes in and what comes back
- Choose the keys of a table by how the data is read
concepts:
- calls-from-user-actions
- keys-from-reads
exercises:
- key: calls-from-user-actions-do-1
  concept: calls-from-user-actions
  kind: check
  dimension: application
  format: sort
  prompt: Nia cancels her booking. Where does each piece belong?
  groups:
    Goes in:
    - The booking number
    Comes back:
    - '"Cancelled", or why not'
    Not sent at all:
    - Nia's name, typed by the app
    - The list of all rooms
  replies:
  - piece: The booking number
    note: It says which booking is meant.
  - piece: '"Cancelled", or why not'
    note: Nia has to learn if it worked.
  - piece: Nia's name, typed by the app
    note: The server knows it from the login. A typed name could be a lie.
  - piece: The list of all rooms
    note: Nobody needs it in order to cancel.
  reference_answer: One number is enough. Everything else about the booking is already on the server.
  difficulty: 1
- key: calls-from-user-actions-do-2
  concept: calls-from-user-actions
  kind: check
  dimension: application
  format: fix
  prompt: Nia books room 4. The library asks 2 euros for a late booking. Find the line that a dishonest caller could
    misuse, and fix it.
  lines:
  - 'In: the room, the day and the hour'
  - 'In: the fee, as shown in the app'
  - 'Back: the booking number'
  - 'Back, if it fails: the reason'
  wrong: 1
  fix: The server works out the fee itself
  decoys:
  - 'In: the fee, but encrypted'
  - 'In: the fee, sent twice'
  replies:
  - piece: 'In: the fee, but encrypted'
    note: A caller could encrypt a wrong fee just as well.
  - piece: 'In: the fee, sent twice'
    note: Then a wrong fee simply arrives twice.
  reference_answer: What the server can work out does not go in. A changed app could send a fee of 0.
  difficulty: 2
- key: keys-from-reads-do-1
  concept: keys-from-reads
  kind: check
  dimension: application
  format: blanks
  prompt: 'Give each read of the bookings its key. Read A: room 4 today, by hour. Read B: my bookings, by day.'
  text: 'Key for A: ({{room}}, day, hour)


    Key for B: ({{user}}, day, hour)'
  decoys:
  - hour
  replies:
  - piece: user
    gap: 1
    note: The screen at the door does not know whose bookings it will find. What does it know?
  - piece: room
    gap: 2
    note: Nia may have booked several rooms. What do all her bookings share?
  - piece: hour
    gap: 1
    note: The hour is the order inside the day. What does the screen ask for?
  - piece: hour
    gap: 2
    note: The hour is only the order inside the day. Whose bookings are they?
  reference_answer: The key starts with what the read already knows, and ends with the order it wants.
  difficulty: 1
- key: keys-from-reads-do-2
  concept: keys-from-reads
  kind: check
  dimension: application
  format: blanks
  prompt: Build the second list, sorted by user. The program should print [4, 2], the rooms that Nia has booked.
  code: true
  text: "bookings = [\n    (4, 10, \"nia\"),\n    (4, 11, \"mo\"),\n    (2, 9, \"nia\"),\n]\nby_user = {}\nfor room,\
    \ hour, user in bookings:\n    mine = by_user.setdefault({{user}}, [])\n    mine.append({{room}})\nprint(by_user[\"\
    nia\"])"
  decoys:
  - hour
  replies:
  - piece: room
    gap: 1
    note: Then the list is sorted by room, and there is no entry for "nia".
  - piece: hour
    gap: 1
    note: Then you could look up an hour, but not a person.
  - piece: user
    gap: 2
    note: Then the list repeats the name. Which rooms did Nia book?
  - piece: hour
    gap: 2
    note: This prints [10, 9], the hours. The task asks for the rooms.
  reference_answer: 'The index is a second way in to the same facts: from the user to the rooms.'
  difficulty: 2
- key: calls-from-user-actions-recall-1
  concept: calls-from-user-actions
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: Type the two missing words.
  typed: true
  text: For each user action, write down what goes {{in}} and what must come {{back}}.
  decoys:
  - first
  - later
  accept:
  - - In
    - IN
    - into it
    - Into it
    - into the call
    - Into the call
    - inside
    - Inside
    - INSIDE
  - - Back
    - BACK
    - out
    - Out
    - OUT
    - back out
    - Back out
  replies:
  - piece: first
    gap: 1
    note: Think of the two directions of a call.
  - piece: later
    gap: 2
    note: The question is not when, but in which direction.
  reference_answer: These two notes are enough to give the call a name and a shape.
  difficulty: 1
- key: calls-from-user-actions-recall-2
  concept: calls-from-user-actions
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: A call books a room. Type the missing word.
  typed: true
  text: The app does not send the user's name, because the server knows it from the {{login}}.
  decoys:
  - screen
  accept:
  - - Login
    - LOGIN
    - log-in
    - Log-in
    - log in
    - Log in
    - session
    - Session
    - SESSION
    - sign-in
    - Sign-in
    - sign in
    - Sign in
    - signin
    - Signin
    - SIGNIN
    - login session
    - Login session
    - account
    - Account
    - ACCOUNT
    - authentication
    - Authentication
    - AUTHENTICATION
  replies:
  - piece: screen
    gap: 1
    note: The server does not see the screen. What did the user do before booking?
  reference_answer: What the server already knows is not asked for again, and cannot be faked.
  difficulty: 1
- key: calls-from-user-actions-apply-1
  concept: calls-from-user-actions
  kind: end_check
  stage: apply
  setting: design
  dimension: application
  format: blanks
  prompt: A hotel app lets guests rate a stay from 1 to 5. Plan the call "rate a stay". The guest is logged in.
  text: 'In: the number of the {{stay}} and the {{stars}}.


    The server checks by itself that the stay belongs to the {{guest}}.'
  decoys:
  - average
  replies:
  - piece: average
    gap: 1
    note: The average is worked out from all ratings. Which stay is meant?
  - piece: average
    gap: 2
    note: The server can work this out. What does the guest choose?
  - piece: average
    gap: 3
    note: Whose stay may be rated?
  - piece: guest
    gap: 1
    note: The login says who is asking. What is being rated?
  - piece: guest
    gap: 2
    note: The login says who is asking. What does the guest choose?
  - piece: stay
    gap: 2
    note: This says what is rated. Now, how good was it?
  - piece: stars
    gap: 1
    note: This says how good it was. First, what is being rated?
  reference_answer: Two things go in. Who is asking comes from the login, and the right to rate is checked on the
    server.
  difficulty: 2
- key: calls-from-user-actions-apply-2
  concept: calls-from-user-actions
  kind: end_check
  stage: apply
  setting: design
  dimension: application
  format: choice
  prompt: A home page lists 30 concerts with the seats that are left. The first draft makes one call for each concert,
    and the page is slow on phones. Which plan fits the page best?
  options:
  - text: One call that returns 30 concerts with seats left
    correct: true
  - text: One call that returns every seat of every concert
    note: The page needs 30 numbers. This sends many thousands of seats.
  - text: 30 calls, all sent by the phone at the same time
    note: The wait gets shorter, but 30 requests still travel over a weak connection.
  reference_answer: The action is "show the list", so one call brings the whole list, with exactly what the page
    shows.
  difficulty: 2
- key: calls-from-user-actions-distinguish-1
  concept: calls-from-user-actions
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: A cinema plans its system. Does each line need a call from the app?
  groups:
    A call from the app:
    - A visitor looks for a film
    - A guest gives a ticket back
    Starts inside the system:
    - Reminders go out at 8 each morning
    - Old bookings are deleted at night
  replies:
  - piece: A visitor looks for a film
    note: 'A user action: a word goes in, films come back.'
  - piece: A guest gives a ticket back
    note: 'A user action: the ticket number goes in.'
  - piece: Reminders go out at 8 each morning
    note: The clock starts this, not a user.
  - piece: Old bookings are deleted at night
    note: No screen shows it and nobody asks for it.
  reference_answer: Only user actions become calls of the app. Work that the clock starts needs a job, not a call.
  difficulty: 3
- key: calls-from-user-actions-transfer-1
  concept: calls-from-user-actions
  kind: end_check
  stage: transfer
  setting: design
  dimension: synthesis
  format: choice
  prompt: 'A clinic designs a paper form with one purpose: a known patient asks for a new date. Which field should
    be left out?'
  options:
  - text: The day of the old appointment
    note: Without it, the clinic does not know which appointment to move.
  - text: The days that suit the patient
    note: Only the patient knows them, so they have to go in.
  - text: The names of all the doctors
    correct: true
  reference_answer: The clinic knows its own doctors. A form, like a call, asks only for what the other side cannot
    know.
  difficulty: 2
- key: keys-from-reads-recall-1
  concept: keys-from-reads
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: Type the missing word.
  typed: true
  text: To choose the keys of a table, first list how the data will be {{read}}.
  decoys:
  - written
  accept:
  - - Read
    - READ
    - searched
    - Searched
    - SEARCHED
    - queried
    - Queried
    - QUERIED
    - looked up
    - Looked up
    - found
    - Found
    - FOUND
    - used
    - Used
    - USED
    - asked for
    - Asked for
    - accessed
    - Accessed
    - ACCESSED
    - fetched
    - Fetched
    - FETCHED
    - retrieved
    - Retrieved
    - RETRIEVED
  replies:
  - piece: written
    gap: 1
    note: New rows can be added under any key. What has to be found quickly?
  reference_answer: The questions decide the keys, not the other way round.
  difficulty: 1
- key: keys-from-reads-recall-2
  concept: keys-from-reads
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: A table gets one more index. Type the missing word.
  typed: true
  text: Some reads become quicker, and every new row is {{slower}} to write.
  decoys:
  - quicker
  accept:
  - - Slower
    - SLOWER
    - harder
    - Harder
    - HARDER
    - more costly
    - More costly
    - costlier
    - Costlier
    - COSTLIER
    - more expensive
    - More expensive
    - dearer
    - Dearer
    - DEARER
    - more work
    - More work
    - less quick
    - Less quick
  replies:
  - piece: quicker
    gap: 1
    note: The new row has to go into one more list.
  reference_answer: Each extra list has to be kept up to date.
  difficulty: 1
- key: keys-from-reads-apply-1
  concept: keys-from-reads
  kind: end_check
  stage: apply
  setting: design
  dimension: application
  format: choice
  prompt: A parcel firm answers "Where is parcel 881?" 5,000 times a second. Once a month, the boss wants the number
    of parcels for each city. Which keys do you plan?
  options:
  - text: 'Parcel number only: the report may read all rows'
    correct: true
  - text: 'City only: the numbers of the report come first'
    note: Then each of the 5,000 questions a second has to search for its parcel.
  - text: 'No key: one table can answer both questions'
    note: It can, but it would read all parcels 5,000 times a second.
  reference_answer: The frequent read gets the key. A report once a month may take some minutes.
  difficulty: 2
- key: keys-from-reads-apply-2
  concept: keys-from-reads
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A table has its main key and 3 extra indexes. 40 new rows arrive each second. How many entries does the
    database write each second, counting the row itself?
  answer: 160
  tolerance: 0
  reference_answer: 'Each row is written once in the table and once in each of the 3 indexes: 4 x 40 = 160.'
  difficulty: 2
- key: keys-from-reads-distinguish-1
  concept: keys-from-reads
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: The bookings are sorted by (room, day, hour), and there is no other list. Does each question find its
    rows side by side?
  groups:
    Side by side:
    - Room 4 on Tuesday
    - All bookings of room 4
    Spread over the table:
    - Nia's bookings
    - Bookings at 10 o'clock in any room
  replies:
  - piece: Room 4 on Tuesday
    note: Room and day are the start of the key.
  - piece: All bookings of room 4
    note: The rows of one room lie together, sorted by day.
  - piece: Nia's bookings
    note: The user is not in the key at all.
  - piece: Bookings at 10 o'clock in any room
    note: The hour comes last, so each room and day has its own 10.
  reference_answer: A sorted table helps only questions that fix the first part of the key.
  difficulty: 3
- key: keys-from-reads-transfer-1
  concept: keys-from-reads
  kind: end_check
  stage: transfer
  setting: design
  dimension: synthesis
  format: choice
  prompt: A vet keeps one card for each animal, sorted by the name of the owner. Each morning, she needs the animals
    that are due for a vaccine that day. What helps most?
  options:
  - text: A calendar with the names of the animals
    correct: true
  - text: The same cards, sorted by animal name
    note: She does not know the names yet. She knows only the day.
  - text: A second box, sorted by owner as well
    note: It answers the same question as the first box.
  reference_answer: The new question searches by day, so it needs a list sorted by day. The calendar is an index
    on paper.
  difficulty: 3
- key: keys-from-reads-connect-1
  concept: keys-from-reads
  kind: end_check
  stage: connect
  setting: design
  dimension: synthesis
  format: choice
  prompt: A cinema app gets a new screen, "My tickets", with the next film first. The user is logged in. Which plan
    fits both the call and the table?
  options:
  - text: 'Nothing goes in. Key: film, then user'
    note: The server would have to look through all films to find the tickets of one user.
  - text: 'Nothing goes in. Key: user, then start time'
    correct: true
  - text: 'The user number goes in. Key: start time'
    note: The app could send the number of a stranger, and the key mixes the tickets of all users.
  reference_answer: The login says who is asking, so the call needs nothing else. The read fixes the user and sorts
    by time, and so does the key.
  difficulty: 4
---

## One wish, one call {#calls-from-user-actions}
<!-- locator: Idea 1 -->
<!-- concept: calls-from-user-actions -->
<!-- level: beginner -->

Nia opens the app of her library. She looks for a free study room, books room 4 for ten o'clock, and cancels it an hour later.

So the app makes three calls. To book, it sends the room and the hour. The server knows her name from her login, and sends back a booking number. To cancel, the app sends that number.

**Each user action becomes one call: write down what goes in and what must come back.**

It is like an order slip in a restaurant. One slip holds one wish, with all that the kitchen needs to know.

The picture stops here: a cook can walk out and ask what you meant. A server cannot. If something is missing on the slip, it can only refuse.

<!-- level: intermediate -->

Nia looks for a free study room, books one and cancels it. Write one row for each action:

| Action | Goes in | Comes back |
|---|---|---|
| look | day | free rooms with hours |
| book | room, day, hour | booking number, or "taken" |
| cancel | booking number | "cancelled" |

**Each user action becomes one call: write down what goes in and what must come back.** The rows then get names, such as `POST /bookings`.

Notice what is *not* sent. The server knows Nia's name from her login. It also works out the fee for a late booking itself. A caller could change both.

It is like an order slip: one slip, one wish. But a cook can ask what you meant, and a server can only refuse.

<!-- level: advanced -->

**Several small calls or one?** Follow the screen. If a page needs a list with 20 names, one call brings the list *with* the names. If it asks again for each name, that is 21 trips.

**What can go wrong?** Give each row its refusals: room taken, hour in the past, not your booking. The app needs a different sentence for each.

**What if the user taps twice?** "Book" would run twice. Such a call needs a key of its own, see [safe repeats](concept:idempotent-operations).

**What is not a call?** Reminder emails and nightly clean-up. They start inside the system.

**Where the picture breaks down:** a slip is thrown away after dinner. A call stays, because old apps go on using it. See [API design](concept:api-contracts).


## Two lists for two questions {#keys-from-reads}
<!-- locator: Idea 2 -->
<!-- concept: keys-from-reads -->
<!-- level: beginner -->

The library keeps its bookings in one table. The door of room 4 has a small screen that asks: "Who has room 4 today, hour by hour?" Nia's phone asks something else: "Which bookings are mine?"

If the rows are sorted by room, the screen finds its rows side by side. But Nia's bookings are spread over the whole table. For her, the system keeps a second list, sorted by user.

**List the reads first: what each one searches by becomes a key.**

A cookbook works like this. The recipes are sorted by dish, and a list at the back is sorted by ingredient.

The picture stops here: a printed book never changes. Each new booking has to be written into *both* lists.

<!-- level: intermediate -->

Two calls read the bookings of a library. The screen at the door shows room 4 today, by hour. Nia's phone shows her bookings, by day.

**List the reads first: what each one searches by becomes a key.**

| Read | Key |
|---|---|
| the door | room, day, hour |
| the phone | user, day, hour |

The first is the main key of the table. The rows for the door lie side by side, and no slot can be booked twice. The other key is an extra list, an **index**.

A cookbook has recipes by dish, and a list by ingredient at the back. But a book never changes. Here, each new booking goes into both lists: every extra key makes some reads quicker and all new rows slower to write.

<!-- level: advanced -->

**In which order?** First what the read fixes (this room, this day), then what it sorts by (the hour). More on this in [column order in an index](concept:multicolumn-index-order).

**Does each read deserve a key?** No. A report that runs once a month may read the whole table. A read that comes 1,000 times a second may not.

**What does a key cost?** With two extra indexes, one new row means three entries to write.

**Another kind of store?** Many key-value stores search well only by the main key. A second question often means a second table with the same facts. So list the reads before you choose the [store](concept:sql-or-nosql).

**Where the picture breaks down:** a reader can leaf through a cookbook. Leafing through a billion rows takes minutes.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

[Designing Data-Intensive Applications](/pathways/data-intensive-applications) shows how an index is built, and what it costs.

- [AIP-131, standard methods](https://google.aip.dev/131), in Google's API Improvement Proposals: how "get one thing" becomes a call (CC BY 4.0).
- [Multicolumn indexes](https://www.postgresql.org/docs/current/indexes-multicolumn.html), in the PostgreSQL documentation: which questions a key with several columns helps.
- [NoSQL design](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/bp-general-nosql-design.html), in the DynamoDB guide: questions first, tables second.
