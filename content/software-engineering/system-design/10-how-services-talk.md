---
slug: how-services-talk
title: How services talk
objectives:
- Choose between TCP and UDP, and count the round trips of a new connection
- Choose between RPC and REST for an interface
concepts:
- tcp-and-udp
- rpc-and-rest
exercises:
- key: tcp-and-udp-recall-1
  concept: tcp-and-udp
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does TCP do that UDP does not?
  options:
  - text: It sends lost data again and keeps the order
    correct: true
  - text: It encrypts all the data on its way
    note: That is the job of TLS.
  - text: It makes the network cable itself faster
    note: TCP even adds some waiting.
  reference_answer: It also slows down when the network is full.
  difficulty: 1
- key: tcp-and-udp-recall-2
  concept: tcp-and-udp
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does HTTP/3 run on?
  options:
  - text: QUIC, on top of UDP
    correct: true
  - text: TCP, just as HTTP/2 does
    note: This is the main difference between the two.
  - text: UDP alone, with nothing added
    note: Then pages could arrive with holes.
  reference_answer: QUIC adds order, repeats and encryption to UDP.
  difficulty: 1
- key: tcp-and-udp-apply-1
  concept: tcp-and-udp
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: In a live call, a packet with 20 ms of sound is lost. What should the program do?
  options:
  - text: Go on with the next packet
    correct: true
  - text: Stop until the packet is sent again
    note: The talk would halt, and then run late.
  - text: Open a new connection for the call
    note: One lost packet is normal. A new connection takes far longer.
  reference_answer: Late sound is of no use, so a tiny gap is better. That is why calls mostly use UDP.
  difficulty: 2
- key: rpc-and-rest-recall-1
  concept: rpc-and-rest
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does a path name in a REST API?
  options:
  - text: A thing, such as `/orders/17`
    correct: true
  - text: An action, such as `/createOrder`
    note: That is the style of RPC.
  - text: A server, such as `/machine-4`
    note: Callers should not know which server answers.
  reference_answer: The action is in the method, such as `GET` or `DELETE`.
  difficulty: 1
- key: rpc-and-rest-recall-2
  concept: rpc-and-rest
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What happens in gRPC if you set no deadline?
  options:
  - text: The call may wait for ever
    correct: true
  - text: The call fails after one second
    note: There is no such limit unless you set it.
  - text: The call is sent a second time
    note: A missing deadline does not cause a repeat.
  reference_answer: So set one for each call, and pass on what is left of it.
  difficulty: 1
- key: rpc-and-rest-apply-1
  concept: rpc-and-rest
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: You open your product list to thousands of unknown developers. They mostly read, and the answers can be
    cached for minutes. Which style fits best?
  options:
  - text: REST with JSON over HTTP
    correct: true
  - text: RPC with a binary format
    note: Each developer would need your files and tools, and common caches could not help.
  - text: Plain UDP packets
    note: They would have to build everything that HTTP already gives them.
  reference_answer: Everybody can use it at once, and a CDN can answer most of the reads.
  difficulty: 2
- key: tcp-and-udp-connect-1
  concept: tcp-and-udp
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: A service in Europe calls one in America, 100 ms there and back. It opens a new connection with TCP and
    TLS 1.3 for each call, and gets its answer after about 300 ms. What helps most?
  options:
  - text: Keep the connection open for the next calls
    correct: true
  - text: Change the calls from REST to gRPC and nothing else
    note: The messages get smaller, but a new connection would still cost its round trips.
  - text: Set the deadline of each call to 200 ms
    note: Then each call fails. A deadline limits waiting, it does not make anything quicker.
  reference_answer: Two of the three round trips only open the connection. Later calls need just one, about 100
    ms.
  difficulty: 3
- key: tcp-and-udp-do-1
  concept: tcp-and-udp
  kind: check
  dimension: application
  format: sort
  prompt: Which suits the job better?
  groups:
    TCP:
    - Copy a file
    - Send a query to a database
    UDP:
    - Send a player's position 30 times a second
    - Carry the voices in a live call
  reference_answer: Is a late piece still useful? For files and queries, yes. For a position that has changed, no.
  difficulty: 2
- key: tcp-and-udp-do-2
  concept: tcp-and-udp
  kind: check
  dimension: application
  format: order
  prompt: A browser opens an HTTPS page over TCP for the first time. Put the steps in order.
  items:
  - Look up the IP address of the name
  - Open the TCP connection
  - Agree on the keys with TLS
  - Send the HTTP request
  - Receive the page
  reference_answer: Each step needs the one before it. An open connection saves the first three the next time.
  difficulty: 2
- key: tcp-and-udp-solve-3
  concept: tcp-and-udp
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: The packets arrive in the wrong order. The program should print hello, but prints llohe. Find the line
    to fix.
  code: true
  lines:
  - packets = [(2, "ll"), (3, "o"), (1, "he")]
  - ready = list(packets)
  - print("".join(text for number, text in ready))
  wrong: 1
  fix: ready = sorted(packets)
  decoys:
  - ready = sorted(packets, reverse=True)
  - ready = packets[::-1]
  reference_answer: Each packet carries a number, so the receiver can sort them. TCP does this for you.
  difficulty: 3
- key: rpc-and-rest-do-1
  concept: rpc-and-rest
  kind: check
  dimension: application
  format: sort
  prompt: RPC style or REST style?
  groups:
    RPC style:
    - '`POST /createOrder`'
    - '`POST /cancelOrder?id=17`'
    REST style:
    - '`POST /orders`'
    - '`DELETE /orders/17`'
  reference_answer: In RPC style the path is an action. In REST style it is a thing, and the method is the action.
  difficulty: 2
- key: rpc-and-rest-do-2
  concept: rpc-and-rest
  kind: check
  dimension: application
  format: blanks
  prompt: A REST API for orders. Fill the gaps with the methods.
  text: To read order 17, send {{GET}} to its path. To remove it, send {{DELETE}}. To add a new order whose number
    the server chooses, send {{POST}} to `/orders`.
  decoys:
  - SEND
  - OPEN
  - NEW
  reference_answer: A few methods are enough for every kind of thing, so callers can guess how a new path works.
  difficulty: 2
- key: rpc-and-rest-solve-3
  concept: rpc-and-rest
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: A caller waits 500 ms at most, and 320 ms are used up. The next call needs 200 ms. The program should
    print "give up", but prints "call". Find the line to fix.
  code: true
  lines:
  - deadline, used, needed = 500, 320, 200
  - left = deadline
  - print("call" if left >= needed else "give up")
  wrong: 1
  fix: left = deadline - used
  decoys:
  - left = deadline + used
  - left = used
  reference_answer: Only 180 ms are left. A call that takes 200 ms would finish when nobody is waiting any more.
  difficulty: 3
- key: tcp-and-udp-distinguish-1
  concept: tcp-and-udp
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Which of these does TCP do by itself?
  groups:
    TCP does this:
    - Send lost bytes again
    - Deliver bytes in the order sent
    - Slow down when the network is full
    TCP does not:
    - Hide the bytes from eavesdroppers
    - Say that the order was saved
  replies:
  - piece: Send lost bytes again
    note: TCP notices the gap and repeats them.
  - piece: Deliver bytes in the order sent
    note: TCP numbers the bytes.
  - piece: Slow down when the network is full
    note: This is congestion control.
  - piece: Hide the bytes from eavesdroppers
    note: That is encryption, which TLS adds.
  - piece: Say that the order was saved
    note: Received bytes are not finished work. The program must answer.
  reference_answer: TCP brings bytes across, in order. Secrecy comes from TLS, and only the program can say that
    the work is done.
  difficulty: 3
- key: tcp-and-udp-transfer-1
  concept: tcp-and-udp
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: A parking meter sends 5 requests, one after another, over one new TCP and TLS 1.3 connection that stays
    open. A round trip takes 200 ms, and the server's own time is ignored. How long until the last answer arrives?
  answer: 1400
  tolerance: 0
  unit: ms
  reference_answer: 'TCP takes one round trip and TLS one more, once. Then each request takes one: (2 + 5) x 200
    ms = 1,400 ms.'
  difficulty: 3
- key: rpc-and-rest-distinguish-1
  concept: rpc-and-rest
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: fix
  prompt: A library wants a REST API. One line is in RPC style. Fix it.
  lines:
  - '`GET /books/9` reads book 9.'
  - '`POST /loans` adds a loan.'
  - '`GET /deleteReview?id=3` removes it.'
  - '`GET /members/5` reads member 5.'
  wrong: 2
  fix: '`DELETE /reviews/3` removes it.'
  decoys:
  - '`POST /deleteReview/3` removes it.'
  - '`GET /reviews/3/delete` removes it.'
  replies:
  - piece: '`POST /deleteReview/3` removes it.'
    note: The path still names an action.
  - piece: '`GET /reviews/3/delete` removes it.'
    note: The action is still in the path, and a GET should not remove anything.
  reference_answer: In REST the path names a thing, and the method says what to do with it.
  difficulty: 3
- key: rpc-and-rest-transfer-1
  concept: rpc-and-rest
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: A voice assistant must answer within 900 ms. Service A uses 150 ms, then calls service B with the time
    that is left. B uses 400 ms, then calls service C. What deadline should B give C?
  answer: 350
  tolerance: 0
  unit: ms
  reference_answer: 900 - 150 - 400 = 350 ms. Each call passes on only what is left.
  difficulty: 3
---

## Numbered pages or quick postcards {#tcp-and-udp}
<!-- locator: Idea 1 -->
<!-- concept: tcp-and-udp -->
<!-- level: beginner -->

You send a long story to a friend, one page per letter. You number the pages. Your friend confirms each one, and you send lost pages again. In the end the story is complete and in order.

Now you watch a match, and send a postcard after each goal. One gets lost. Do you send it again next week? No. By then the news is old.

The first way is careful and slower. The second is quick, and accepts losses.

Computers send data in these two ways too. Ask whether a *late* piece is still worth something.

<!-- level: intermediate -->

**TCP** opens a connection, numbers the bytes, sends lost ones again and delivers them in order. It also slows down when the network is full. **UDP** sends single packets and does none of this.

- TCP: when every byte counts, as for pages, files and databases.
- UDP: when late is worse than lost, as for calls and games.

**HTTP/3** runs on QUIC, which adds order, repeats and encryption on top of UDP.

Opening a connection costs round trips. TCP needs one and TLS 1.3 one more, before the request can go. QUIC needs one for both:

```python
trip = 100  # ms
print(3 * trip, 2 * trip)  # 300 200
```

So keep connections open and share them in a **connection pool**.

<!-- level: advanced -->

With HTTP/2, many answers share one TCP connection. If one packet is lost, all of them wait, although only one is concerned. This is **head-of-line blocking**. In QUIC, only the stream that lost data waits. That helps most on poor mobile networks. Inside a data centre, few packets are lost, and TCP is still the usual choice.

The primer was written before HTTP/3, which became a standard in 2022. Some networks block UDP, so browsers can still fall back to HTTP/2.

Do not expect too much of TCP. It promises order, not arrival. If the connection breaks, you do not know how much was read. And "received" means that the other computer has the bytes, not that the program has done the work. For that you need an answer from the program itself.

If you use UDP directly, slowing down on a full network becomes *your* job.


## Buttons, or things with labels {#rpc-and-rest}
<!-- locator: Idea 2 -->
<!-- concept: rpc-and-rest -->
<!-- level: beginner -->

There are two ways to give orders to a robot in a store room.

One is a panel with many buttons: "Move box", "Count boxes", "Paint shelf". Each action has its own button. You must learn the panel, but each button does just what you want.

The other: each *thing* has a label, such as "shelf 4, box 17". And there are only a few commands, the same for all things: show, put, remove.

With labels, a stranger can guess how to use a new thing. With buttons, you can do special things in one push.

Programs that talk to each other use both ways.

<!-- level: intermediate -->

**RPC** (remote procedure call) names *actions*, and looks like calling a function. **gRPC** is a common form. A shared file describes the calls, tools make code from it, and small binary messages travel over HTTP/2.

**REST** names *things*, and uses the methods of HTTP on them.

- RPC: `CreateOrder(item, count)`
- REST: `POST /orders`

Between your own services, RPC is popular, since types are checked and messages are small. For a public API, REST is easier. Every language and browser speaks HTTP, and caches know that a `GET` can be stored.

Either way it is a network call. Give each one a **deadline**, and pass on what is left:

```python
deadline, used = 500, 320  # ms
print(deadline - used)  # 180
```

<!-- level: advanced -->

A call that looks like a function is a trap. A call within a program takes nanoseconds, and either works or raises an error. A call over the network takes a thousand times longer or more, and may give no answer at all. By default, gRPC sets no deadline, so a client can wait for ever.

Strict REST also asks that answers contain links to the next possible steps (HATEOAS). Few APIs that call themselves REST do this. Most mean "JSON over HTTP, with sensible paths".

Some actions fit badly into things and methods. "Cancel the order" can be `POST /orders/17/cancel`, and that is fine.

If a screen needs data from many places, REST may take many round trips. **GraphQL** lets the client ask for all of it at once. The price is that common HTTP caches help less, and that a client can send very costly questions.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Communication](https://github.com/donnemartin/system-design-primer#communication), in The System Design Primer by Donne Martin (CC BY 4.0), adapted.
- [RFC 9114, HTTP/3](https://www.rfc-editor.org/rfc/rfc9114.html), and gRPC's guide to [deadlines](https://grpc.io/docs/guides/deadlines/).
