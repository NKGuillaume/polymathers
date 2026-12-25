---
slug: asking-and-answering
title: Asking and answering
objectives:
- Choose the right method for a request
- Read a status code and say whose fault it is
concepts:
- http-requests
- http-responses
exercises:
- key: http-requests-recall-1
  concept: http-requests
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Which method should be used just to read a page?
  options:
  - text: '`GET`'
    correct: true
  - text: '`POST`'
    note: This hands something in, and may change things.
  - text: '`PUT`'
    note: This puts a new version in place of the old one.
  reference_answer: '`GET` only asks to see something.'
  difficulty: 1
- key: http-requests-recall-2
  concept: http-requests
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does "idempotent" mean?
  options:
  - text: Doing it twice has the same effect as doing it once
    correct: true
  - text: Doing it changes nothing at all on the server
    note: That is "safe". A `DELETE` changes something, but twice is the same as once.
  - text: Doing it is only allowed for users who log in
    note: Permission is another matter.
  reference_answer: After one `DELETE` or two, the thing is gone.
  difficulty: 1
- key: http-requests-apply-1
  concept: http-requests
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A page has a link `GET /unsubscribe-all`. One night, all the users are unsubscribed. What is the likely
    cause?
  options:
  - text: A robot followed the link
    correct: true
  - text: The server was too slow for `GET`
    note: Speed does not unsubscribe anybody.
  - text: '`GET` cannot be used with a link'
    note: Links always use `GET`. That is just the danger.
  reference_answer: Whatever changes data must not be a `GET`. Use a form with `POST`.
  difficulty: 2
- key: http-responses-recall-1
  concept: http-responses
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does a status code that starts with 5 mean?
  options:
  - text: Something went wrong on the server
    correct: true
  - text: The request itself contained a mistake
    note: That is the 4 family.
  - text: The page has moved to another place
    note: That is the 3 family.
  reference_answer: 4 points to the request, 5 to the server.
  difficulty: 1
- key: http-responses-recall-2
  concept: http-responses
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does the `Content-Type` header tell the browser?
  options:
  - text: What kind of data the body holds
    correct: true
  - text: How many bytes the body holds
    note: That is `Content-Length`.
  - text: How long the body may be kept
    note: That is `Cache-Control`.
  reference_answer: With `text/html` the browser shows a page, and with `image/png` a picture.
  difficulty: 1
- key: http-responses-apply-1
  concept: http-responses
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: You are logged in, and open a page that only administrators may see. Which code fits best?
  options:
  - text: '`403`'
    correct: true
  - text: '`401`'
    note: This asks who you are, and the server knows that already.
  - text: '`500`'
    note: Nothing is broken. The server refuses on purpose.
  reference_answer: The server knows you, and says no.
  difficulty: 2
- key: http-responses-connect-1
  concept: http-responses
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: A program sends `POST /payments` and gets no answer. It sends the same again. Then two answers come, both
    with `201`. What happened?
  options:
  - text: Two payments were created
    correct: true
  - text: One payment was created and then confirmed
    note: '`201` means that something was created, both times.'
  - text: No payment was created, because of the delay
    note: '`201` says the opposite.'
  reference_answer: '`POST` is not idempotent, so a blind repeat can act twice. Services use a key to recognise
    repeats.'
  difficulty: 3
- key: http-requests-do-1
  concept: http-requests
  kind: check
  dimension: application
  format: sort
  prompt: Which method fits best?
  groups:
    GET:
    - Show the list of books
    - Show book 7
    POST:
    - Hand in a new order
    DELETE:
    - Remove a photo
  reference_answer: '`GET` only reads. The others change something.'
  difficulty: 2
- key: http-requests-do-2
  concept: http-requests
  kind: check
  dimension: application
  format: blanks
  prompt: A program hands in a new order as JSON. Fill the gaps in the request.
  code: true
  text: |-
    {{POST}} {{/orders}} HTTP/1.1
    {{Host}}: shop.example
    Content-Type: {{application/json}}
  decoys:
  - GET
  - text/html
  - Accept
  reference_answer: Method, path, the host, and the kind of data in the body.
  difficulty: 2
- key: http-requests-solve-3
  concept: http-requests
  kind: end_check
  stage: apply
  dimension: application
  format: sort
  prompt: The connection broke before the answer came. Which requests can be sent again with no thought?
  groups:
    Safe to repeat:
    - GET /books
    - PUT /books/7 with the full new text
    - DELETE /books/7
    Can act twice:
    - POST /payments
    - POST /books with a new book
  reference_answer: Reading, replacing and removing give the same end result when repeated. A `POST` may create
    a second one.
  difficulty: 2
- key: http-responses-do-1
  concept: http-responses
  kind: check
  dimension: application
  format: sort
  prompt: Whose side does the code point to?
  groups:
    It worked:
    - '200'
    - '201'
    The request:
    - '400'
    - '404'
    The server:
    - '500'
    - '503'
  reference_answer: 'The first digit is enough: 2, 4 or 5.'
  difficulty: 2
- key: http-responses-do-2
  concept: http-responses
  kind: check
  dimension: application
  format: blanks
  prompt: Complete the sentences.
  text: 'Nobody is logged in: the server answers {{401}}. Somebody is logged in, but may not see the page: {{403}}.
    The page does not exist: {{404}}.'
  decoys:
  - '200'
  - '500'
  - '301'
  reference_answer: '"Who are you?", "Not you", and "No such thing".'
  difficulty: 2
- key: http-responses-solve-3
  concept: http-responses
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: The body is `<h1>Hello</h1>`, and the browser shows it as plain text, tags and all. Find the line of the
    response to fix.
  code: true
  lines:
  - HTTP/1.1 200 OK
  - 'Content-Type: text/plain'
  - 'Cache-Control: max-age=60'
  - 'Content-Length: 14'
  wrong: 1
  fix: 'Content-Type: text/html'
  decoys:
  - 'Content-Type: image/png'
  - 'Content-Type: application/json'
  reference_answer: The browser goes by the `Content-Type`, not by what the text looks like.
  difficulty: 3
- key: http-requests-distinguish-1
  concept: http-requests
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: "Sort each request by what HTTP promises about it. Safe: it changes nothing. Idempotent: twice has the same
    effect as once."
  groups:
    Safe:
    - "`GET /rooms`"
    - "`GET /rooms/2`"
    Idempotent, not safe:
    - "`DELETE /bookings/4`"
    - "`PUT /rooms/2` with a full room"
    Neither:
    - "`POST /bookings`"
  replies:
  - piece: "`GET /rooms`"
    note: Reading a list changes nothing.
  - piece: "`GET /rooms/2`"
    note: Reading one room changes nothing.
  - piece: "`DELETE /bookings/4`"
    note: It does change something, but after two tries the booking is just as gone.
  - piece: "`PUT /rooms/2` with a full room"
    note: It changes the room, and sending the same version again leaves it the same.
  - piece: "`POST /bookings`"
    note: Each one may create another booking.
  reference_answer: Every safe method is also idempotent, but not every idempotent method is safe.
  difficulty: 3
- key: http-requests-transfer-1
  concept: http-requests
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: choice
  prompt: A phone app switches a heater on over a weak connection, and sends the request again if no answer comes.
    Which request switches it on, is safe to repeat and keeps the promises of HTTP?
  options:
  - text: '`PUT /heater` with `{"on": true}`'
    correct: true
  - text: '`POST /heater` with `{"flip": true}`'
    note: A repeat flips it back. If the first one did arrive, the heater ends up off.
  - text: "`GET /heater?switch=on`"
    note: "`GET` should change nothing. A browser or a robot may follow such a link on its own."
  - text: '`DELETE /heater` with `{"on": true}`'
    note: "`DELETE` means remove. This would ask to get rid of the heater."
  reference_answer: Say which state you want, with `PUT`. Sending it twice still means "on".
  difficulty: 3
- key: http-responses-distinguish-1
  concept: http-responses
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: blanks
  prompt: A shop answers four requests. Give each one its status code.
  text: |-
    The page has a new address for good: {{301}}
    Your saved copy of the logo is still fresh: {{304}}
    One visitor sent 500 requests in a minute: {{429}}
    The shop is closed for an hour of repairs: {{503}}
  decoys:
  - "302"
  - "403"
  - "500"
  replies:
  - piece: "302"
    note: A `302` is a redirect for the time being, not for good.
  - piece: "403"
    note: A `403` says that you may not see this. It says nothing about how often you ask.
  - piece: "500"
    note: A `500` means an unexpected error. `503` says that the service is not available just now.
  reference_answer: 3 means look elsewhere, 4 points to the request, and 5 to the server.
  difficulty: 3
- key: http-responses-transfer-1
  concept: http-responses
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: sort
  prompt: A script fetches exchange rates every night. What should it do after each answer?
  groups:
    Wait, then retry:
    - "`503`"
    - "`429`"
    Change the request:
    - "`400`"
    - "`401`"
    Go to a new address:
    - "`301`"
    - "`302`"
  replies:
  - piece: "`503`"
    note: The service is not available just now. Later the same request may work.
  - piece: "`429`"
    note: There were too many requests. After a pause the same one may be accepted.
  - piece: "`400`"
    note: The request is faulty, so sending it unchanged fails again.
  - piece: "`401`"
    note: The server does not know who is asking. The script has to send a log-in or a key.
  - piece: "`301`"
    note: The data has moved for good.
  - piece: "`302`"
    note: The data is elsewhere for the time being.
  reference_answer: The first digit tells the script whether to move, to change the request or to be patient.
  difficulty: 3
---

## Order at the counter {#http-requests}
<!-- locator: Idea 1 -->
<!-- concept: http-requests -->
<!-- level: beginner -->

At a counter, you say what you want: "*Show me* the menu." Or: "*Take* this order."

Looking at the menu changes nothing. You can look ten times. But if you hand in the same order ten times, you get ten meals.

A browser talks to a server in this way. The first word of its message is the **method**. `GET` means "show me". `POST` means "take this".

The message is called a **request**. The server never starts the talk. It waits, and answers.

<!-- level: intermediate -->

A request has a method, a path, **headers**, and sometimes a **body**:

```http
POST /orders HTTP/1.1
Host: shop.example
Content-Type: application/json

{"item": "lamp", "quantity": 2}
```

- `GET` reads.
- `POST` hands something in, often to create it.
- `PUT` puts this version in place of the old one.
- `PATCH` changes a part.
- `DELETE` removes.

`GET` is **safe**: it should change nothing. `GET`, `PUT` and `DELETE` are **idempotent**: doing them twice has the same effect as once. `POST` is not.

<!-- level: advanced -->

These are promises, and others rely on them. A browser may load links in advance, and a crawler follows every `GET` link. If `GET /delete?id=5` really deletes, a harmless robot can empty your database.

Idempotence decides who may *repeat*. If the connection breaks before the answer comes, the client cannot know whether the request was carried out. A `PUT` can simply be sent again. For a payment by `POST`, services use an extra key, so that a repeat is recognised.

The meaning is the same in all versions. HTTP/2 packs many requests into one connection, and HTTP/3 replaces TCP with QUIC, but methods, headers and status codes stay.


## The first digit tells the story {#http-responses}
<!-- locator: Idea 2 -->
<!-- concept: http-responses -->
<!-- level: beginner -->

The waiter comes back. "Here you are." Or: "It is at the other counter." Or: "We do not have that." Or: "The kitchen is on fire."

A server answers with a number, the **status code**. The first digit tells you the main thing:

- **2**: it worked.
- **3**: look somewhere else.
- **4**: *you* asked for something wrong.
- **5**: *we* have a problem.

You surely know 404: the page was not found. It starts with 4, since the address you asked for does not exist here.

<!-- level: intermediate -->

A response has a status line, headers and mostly a body:

```http
HTTP/1.1 200 OK
Content-Type: text/html
Cache-Control: max-age=3600

<h1>Hello</h1>
```

Codes that you will meet often:

- `200` OK, `201` created
- `301` moved for good, `304` your copy is still fresh
- `400` bad request, `401` please log in, `403` not allowed, `404` not found, `429` too many requests
- `500` error in the server, `503` not available just now

`Content-Type` says what the body is. `Cache-Control: max-age=3600` allows a copy to be used for an hour.

<!-- level: advanced -->

The class matters to machines. A client may repeat a `503` after a pause, but repeating a `400` without changes is pointless. If an API answers "200 OK" with an error text in the body, then monitoring, caches and retry logic are all misled.

`401` is badly named "Unauthorized". It means "I do not know who you are". `403` means "I know, and you may not". To avoid giving hints, some services answer `404` where `403` would reveal that a thing exists.

Caching can go wrong for a long time: a wrong `301` may be remembered by browsers with no fixed end. Try a temporary redirect (`302` or `307`) first.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Overview of HTTP](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Overview), on MDN.
- [RFC 9110: HTTP Semantics](https://www.rfc-editor.org/rfc/rfc9110.html), the standard itself.
