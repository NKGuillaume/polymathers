---
slug: net-web-apis
title: Web APIs
objectives:
- Choose a method and an address for an action
- Decide whether a request may safely be sent again
concepts:
- net-api
exercises:
- key: send-it-twice
  concept: net-api
  kind: check
  dimension: application
  format: sort
  groups:
    Send it again:
    - '`GET /books/7`'
    - '`DELETE /books/7`'
    - '`PUT /books/7` with the full book'
    Careful:
    - '`POST /orders`'
    - '`POST /payments`'
  replies:
  - piece: '`DELETE /books/7`'
    note: The second time, book 7 is already gone. Nothing else is deleted.
  - piece: '`PUT /books/7` with the full book'
    note: It writes the same book over itself.
  - piece: '`POST /orders`'
    note: Two orders, and two parcels.
  prompt: The connection broke before the answer came. You don’t know whether the request arrived. Which ones can
    you simply send again?
  reference_answer: Reading, deleting and replacing end in the same state, once or twice. Creating happens twice.
  difficulty: 2
- key: send-it-twice-2
  concept: net-api
  kind: check
  dimension: application
  format: sort
  groups:
    Send it again:
    - '`GET /weather`'
    - '`PUT /profile` with the full profile'
    - '`DELETE /photos/12`'
    Careful:
    - '`POST /messages`'
    - '`POST /votes`'
  replies:
  - piece: '`PUT /profile` with the full profile'
    note: The same profile is written twice. Nobody notices.
  - piece: '`DELETE /photos/12`'
    note: After the first time there’s nothing left to delete.
  - piece: '`POST /messages`'
    note: Your friend gets the message twice.
  prompt: A phone lost its signal before the answer came. Which requests can it simply send again?
  reference_answer: Ask what the world looks like after one, and after two. If it’s the same, go ahead.
  difficulty: 2
  case_of: send-it-twice
- key: plan-the-calls
  concept: net-api
  kind: check
  dimension: application
  format: steps
  solved:
  - The address names a thing. The method says what to do with it.
  - 'All plants: `/plants`. One plant: `/plants/4`.'
  - 'Smaller case: reading one song is `GET /songs/3`.'
  parts:
  - kind: choice
    ask: The app shows the list of plants.
    right:
    - '`GET /plants`'
    wrong:
    - t: '`POST /plants`'
      note: POST creates something. This only reads.
    - t: '`GET /plants/4`'
      note: That’s a single plant.
    - t: '`GET /showPlants`'
      note: The method already says “show me”. The address only names the thing.
    reply: Read, and all plants.
  - kind: choice
    ask: Somebody adds a fern. It has no number yet.
    right:
    - '`POST /plants`'
    wrong:
    - t: '`POST /plants/4`'
      note: Number 4 is another plant.
    - t: '`GET /plants?add=fern`'
      note: GET promises that nothing changes.
    reply: The server creates it and answers with its new number.
  - kind: choice
    ask: Somebody throws plant 4 away.
    right:
    - '`DELETE /plants/4`'
    wrong:
    - t: '`DELETE /plants`'
      note: That would be all of them!
    - t: '`GET /plants/4/delete`'
      note: A robot that follows links would delete the plant.
    reply: One plant, and it goes.
  prompt: You plan the web API for a plant app. One plant has the number 4.
  reference_answer: The address is the thing, the method is the action.
  difficulty: 2
- key: plan-the-calls-2
  concept: net-api
  kind: check
  dimension: application
  format: steps
  solved:
  - The address names a thing. The method says what to do with it.
  - 'All plants: `/plants`. One plant: `/plants/4`.'
  - 'Smaller case: reading one song is `GET /songs/3`.'
  parts:
  - kind: choice
    ask: The app shows booking 31.
    right:
    - '`GET /bookings/31`'
    wrong:
    - t: '`GET /bookings`'
      note: That’s all of them, including other people’s.
    - t: '`POST /bookings/31`'
      note: POST creates something. This only reads.
    reply: Read, and only this one.
  - kind: choice
    ask: Somebody books two seats.
    right:
    - '`POST /bookings`'
    wrong:
    - t: '`PUT /bookings/31`'
      note: That would overwrite somebody’s booking.
    - t: '`GET /bookings?seats=2`'
      note: GET promises that nothing changes.
    reply: The server creates it and answers with its new number.
  - kind: choice
    ask: Somebody cancels booking 31.
    right:
    - '`DELETE /bookings/31`'
    wrong:
    - t: '`DELETE /bookings`'
      note: An empty cinema tonight.
    - t: '`GET /cancel/31`'
      note: A robot that follows links would cancel it.
    reply: One booking, and it goes.
  prompt: You plan the web API for a cinema. One booking has the number 31.
  reference_answer: The address is the thing, the method is the action.
  difficulty: 2
  case_of: plan-the-calls
- key: will-old-apps-break
  concept: net-api
  kind: check
  dimension: application
  format: sort
  groups:
    Old apps keep working:
    - A new field `language` is added
    - A new address `/authors` is added
    Old apps break:
    - '`title` is renamed to `name`'
    - '`pages` is sent as text'
    - '`/books` moves to `/library`'
  replies:
  - piece: A new field `language` is added
    note: The old app never asks for it.
  - piece: '`pages` is sent as text'
    note: The name is the same, but adding pages now glues digits together.
  prompt: Thousands of phones run an old version of your app. It reads `title` and `pages` of a book. Which changes
    on the server break it?
  reference_answer: Old apps ignore what they don’t know. They miss what they relied on.
  difficulty: 2
- key: will-old-apps-break-2
  concept: net-api
  kind: check
  dimension: application
  format: sort
  groups:
    Their programs keep working:
    - A new field `isLate` is added
    - The server gets twice as fast
    Their programs break:
    - '`minutes` now means seconds'
    - '`line` is left out at night'
    - Every call now needs a key
  replies:
  - piece: '`minutes` now means seconds'
    note: Nothing crashes. Every display is just wrong by a factor of 60.
  - piece: '`line` is left out at night'
    note: A program that relies on it fails, but only at night.
  prompt: Other companies use your bus API. They read `line` and `minutes`. Which changes break their programs?
  reference_answer: The meaning is part of the agreement, too, and not only the names.
  difficulty: 2
  case_of: will-old-apps-break
- key: api-recall-1
  concept: net-api
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: Finish the rule.
  reference_answer: '`DELETE /books/7`: the thing is book 7, the action is delete.'
  difficulty: 1
  text: The address names the {{thing}}, and the method says what to {{do}} with it. `GET` promises that nothing
    {{changes}}.
  decoys:
  - colour
  - server
  - loads
- key: api-recall-2
  concept: net-api
  kind: end_check
  stage: recall
  dimension: recall
  format: numeric
  prompt: A shelf has 5 books. A program sends `POST /books` twice with the same book, and then `DELETE /books/2`
    twice. How many books are there now?
  reference_answer: Two are added, which makes 7. Book 2 is deleted once. The second time, it’s already gone.
  difficulty: 1
  answer: 6
  tolerance: 0
  unit: books
- key: api-apply-1
  concept: net-api
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A page has the link `GET /logout-everyone`. A browser loads linked pages in advance to be faster. What
    happens?
  reference_answer: Anything that changes something needs another method. Browsers, robots and caches send GET without
    asking.
  difficulty: 3
  options:
  - text: All users are logged out
    correct: true
  - text: Nothing, since nobody clicked
    note: The browser sent the request by itself, because GET is supposed to be harmless.
  - text: The browser asks the user first
    note: For a GET, it has no reason to.
- key: api-apply-2
  concept: net-api
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: These are the calls of a to-do app. One will cause trouble. Find it and repair it.
  reference_answer: A GET must not change anything.
  difficulty: 2
  code: true
  lines:
  - GET /tasks
  - GET /tasks/9
  - GET /tasks/9/delete
  - POST /tasks
  wrong: 2
  fix: DELETE /tasks/9
  decoys:
  - DELETE /tasks
  - POST /tasks/9
  replies:
  - piece: DELETE /tasks
    note: That removes every task.
  - piece: POST /tasks/9
    note: It doesn’t say that the task should go.
- key: api-distinguish-1
  concept: net-api
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: choice
  prompt: Your phone sends `POST /orders`, and the answer is lost. To be safe, each order carries a random number
    made by the phone. How does that help?
  reference_answer: The phone sends the same number again. The server has seen it, so it answers without a second
    order. Payment services do this.
  difficulty: 3
  options:
  - text: The server spots the repeat by its number
    correct: true
  - text: The order becomes a GET request, which is harmless
    note: It’s still a POST. Something else makes the repeat safe.
  - text: The number keeps the connection from breaking
    note: Connections break anyway. What happens on the second try?
- key: api-transfer-1
  concept: net-api
  kind: end_check
  stage: transfer
  dimension: application
  format: sort
  prompt: A restaurant kitchen takes slips from the waiters. A waiter isn’t sure whether a slip arrived and hands
    in a copy. Which slips do no harm twice?
  reference_answer: “Is now” describes the end state, so repeating it changes nothing. “One more” adds up.
  difficulty: 3
  groups:
    No harm:
    - “Table 4 is now closed”
    - “What is today’s soup?”
    Harm:
    - “One more pizza for table 4”
    - “Add 2 euros to the bill”
  replies:
  - piece: “Table 4 is now closed”
    note: Closed twice is still closed.
---

## Things and actions {#part-1}
<!-- locator: Idea 1 -->
<!-- concept: net-api -->
<!-- short -->

<!-- figure: 1 -->

### Watch the shelf
<!-- figure: 2 -->

### A promise
<!-- figure: 3 -->

<!-- task: plan-the-calls -->

## When something changes {#part-2}
<!-- locator: Idea 2 -->
<!-- concept: net-api -->
<!-- short -->

### Silence
<!-- figure: 4 -->

<!-- task: send-it-twice -->

<!-- task: will-old-apps-break -->

### Tell a friend
An API is a menu. The kitchen can rebuild itself every week, as long as the dishes on the menu stay what they were.

Next puzzle: the server answers “404, no such book”. Does your program notice?

## How a web API is laid out {#full-1}
<!-- locator: Full text -->

A web page is made for people. A web API is made for programs: it answers with data, mostly as JSON.

Many APIs follow one pattern. The address names a thing, or a group of things. The method says what to do.

| | |
|---|---|
| `GET /books` | all books |
| `GET /books/7` | one book |
| `POST /books` | create one |
| `PUT /books/7` | replace it |
| `DELETE /books/7` | remove it |

`GET` must not change anything, because browsers, robots and caches send it on their own. That is an agreement, and the server has to keep it. Nothing stops a careless programmer from deleting data in a `GET`.

## An API is a promise {#full-2}
<!-- locator: Full text -->

**Repeating.** If no answer comes, the program can’t know whether the request arrived. `GET`, `PUT` and `DELETE` may be sent again, since the result is the same. For `POST`, many services accept a number made by the sender, often called an idempotency key. The same number twice means the same order.

**Changing.** Programs you’ve never seen rely on the names, types and meaning of your fields. Adding a field rarely hurts. Renaming, removing or redefining one does. For such changes, offer the new form next to the old one for a while, for example under `/v2/books`.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [HTTP request methods](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Methods) on MDN: which methods are safe and which may be repeated.
- [GitHub REST API](https://docs.github.com/en/rest) is a large real one. Look at how its addresses are built.
