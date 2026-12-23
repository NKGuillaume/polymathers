---
slug: protect-the-system
title: Protect the system
objectives:
- Set a limit for a queue from the time that callers will wait
- Name the basic protections of a service, and check rights on each request
concepts:
- back-pressure
- service-security-basics
exercises:
- key: back-pressure-recall-1
  concept: back-pressure
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Why should a queue have a limit?
  options:
  - text: So that nobody waits for longer than makes sense
    correct: true
  - text: So that each worker does its jobs faster
    note: The workers' speed does not depend on it.
  - text: So that fewer jobs arrive in the first place
    note: The same number arrive. Some are refused early.
  reference_answer: Beyond some length, the callers have gone before their turn comes.
  difficulty: 1
- key: back-pressure-recall-2
  concept: back-pressure
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: The whole service is too busy at the moment. Which status code fits?
  options:
  - text: '`503`'
    correct: true
  - text: '`404`'
    note: This means that the thing does not exist.
  - text: '`429`'
    note: This tells one caller that they send too much.
  reference_answer: It means "Service Unavailable", and `Retry-After` can say when to come back.
  difficulty: 1
- key: back-pressure-apply-1
  concept: back-pressure
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: The workers finish 40 jobs a second. Callers wait for 10 seconds at most. What is the longest queue that
    makes sense?
  answer: 400
  tolerance: 0
  unit: jobs
  reference_answer: Job number 401 would be finished after its caller has gone.
  difficulty: 2
- key: service-security-basics-recall-1
  concept: service-security-basics
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does authorisation decide?
  options:
  - text: What a known user may do
    correct: true
  - text: Who the user is
    note: That is authentication, and it comes first.
  - text: How the data is encrypted
    note: That is a matter for TLS and the disks.
  reference_answer: First the passport, then the card.
  difficulty: 1
- key: service-security-basics-recall-2
  concept: service-security-basics
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does "least privilege" mean?
  options:
  - text: Each part gets only the rights it needs
    correct: true
  - text: Only the owner of the company has any rights
    note: Then nothing else could work.
  - text: All services share one account with few rights
    note: One of them needs more, and then all of them have it.
  reference_answer: If one part is broken into, the damage stays small.
  difficulty: 1
- key: service-security-basics-apply-1
  concept: service-security-basics
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A logged-in user changes `/orders/17` to `/orders/18` in the address bar, and sees a stranger's order.
    What is missing?
  options:
  - text: A check that the order belongs to the user
    correct: true
  - text: An HTTPS connection to the server
    note: Encryption hides data on its way. It does not decide who may see it.
  - text: A rule that passwords must be longer
    note: The user is logged in correctly. They only have no right to this order.
  reference_answer: Being logged in is not enough. Check the right to each thing, each time.
  difficulty: 2
- key: back-pressure-connect-1
  concept: back-pressure
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: Checking a password takes 100 ms of processor time, because the hash is slow on purpose. An attacker sends
    1,000 log-ins a second, and all other pages become slow. What helps, and keeps the passwords safe?
  options:
  - text: Give log-ins a short queue and a few workers of their own
    correct: true
  - text: Use a fast hash, so that each check costs nearly nothing
    note: A stolen list of hashes could then be guessed quickly.
  - text: Let all the log-ins wait in one long queue with other work
    note: Then the other pages wait behind the attacker's requests.
  reference_answer: The attack needs 100 seconds of processor time each second. With a limit, the log-in is slowed
    down or refuses, and the other pages go on. A rate limit per caller helps too.
  difficulty: 3
- key: back-pressure-do-1
  concept: back-pressure
  kind: check
  dimension: application
  format: sort
  prompt: Which status code fits?
  groups:
    '`429`':
    - One partner sends 50 times more than agreed
    - A single script asks in an endless loop
    '`503`':
    - The queue is full, whoever is asking
    - Half of the servers are down, and the rest are full
  reference_answer: '`429` is about one caller. `503` is about the state of the service.'
  difficulty: 2
- key: back-pressure-do-2
  concept: back-pressure
  kind: check
  dimension: application
  format: blanks
  prompt: The queue may hold two jobs. Fill the gaps so that the program prints 503 c.
  code: true
  text: |-
    queue, limit = [], 2
    for job in ["a", "b", "c"]:
        if len(queue) {{<}} {{limit}}:
            queue.append(job)
        else:
            print({{503}}, job)
  decoys:
  - '>'
  - '200'
  - job
  reference_answer: The first two jobs find room. The third is refused at once, and need not wait for nothing.
  difficulty: 2
- key: back-pressure-solve-3
  concept: back-pressure
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: A plan for a service under too much load. Find the line that makes it worse, and fix it.
  lines:
  - The queue holds at most 400 jobs.
  - When it is full, new requests get `503` at once.
  - Refused callers try again at once, until it works.
  - Jobs whose caller has given up are thrown away.
  wrong: 2
  fix: Refused callers wait, and longer after each refusal.
  decoys:
  - Refused callers send each request twice.
  - Refused callers open ten more connections.
  reference_answer: Repeats without a pause add load just when there is too much of it.
  difficulty: 3
- key: service-security-basics-do-1
  concept: service-security-basics
  kind: check
  dimension: application
  format: sort
  prompt: Authentication or authorisation?
  groups:
    Authentication:
    - Compare the password with the stored hash
    - Ask for the code from the user's phone
    Authorisation:
    - See if this order belongs to this user
    - Let only editors publish a page
  reference_answer: The first asks who it is. The second asks what they may do.
  difficulty: 2
- key: service-security-basics-do-2
  concept: service-security-basics
  kind: check
  dimension: application
  format: fix
  prompt: The rights of four services. Find the one that has too many, and fix it.
  lines:
  - The web server may read and write orders.
  - The mail service may read the addresses of customers.
  - The report service, which only adds up sales, may read and delete orders.
  - The backup service may read all the tables.
  wrong: 2
  fix: The report service, which only adds up sales, may read orders.
  decoys:
  - The report service, which only adds up sales, may write orders.
  - The report service, which only adds up sales, may do everything at night.
  reference_answer: 'Least privilege: adding up needs reading, and nothing else.'
  difficulty: 2
- key: service-security-basics-solve-3
  concept: service-security-basics
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: Ana is logged in and asks for Ben's order. The program should print not found. Find the line to fix.
  code: true
  lines:
  - 'owner = {17: "ana", 18: "ben"}'
  - 'def read(user, order):'
  - '    if user: return "order"'
  - '    return "not found"'
  - print(read("ana", 18))
  wrong: 2
  fix: '    if owner[order] == user: return "order"'
  decoys:
  - '    if owner[order]: return "order"'
  - '    if user in owner.values(): return "order"'
  reference_answer: The old line only asks if somebody is logged in. The new one asks if the order is theirs.
  difficulty: 3
---

## The full waiting room {#back-pressure}
<!-- locator: Idea 1 -->
<!-- concept: back-pressure -->
<!-- level: beginner -->

A doctor sees ten patients an hour. The waiting room has 20 chairs.

When all are taken, the desk says: "We are full. Please come back at four." That is not nice to hear. But those inside know that they will be seen within two hours.

What if the desk let everybody in? Soon 100 people would stand in the corridor. The last would wait ten hours, and most would leave before their turn.

A clear "not now" helps more than a queue without end.

A system under too much load should say the same, early and politely.

<!-- level: intermediate -->

**Back pressure** means that a busy part slows down those who send it work. The simplest form is a queue with a limit. If it is full, new work is refused with `503 Service Unavailable`, best with a `Retry-After` header.

How long may the queue be? Waiting time is jobs in the queue divided by jobs done per second:

```python
per_second = 50
for queued in (100, 3000):
    print(queued / per_second)  # 2.0, then 60.0
```

If callers give up after 5 seconds, every job beyond 5 × 50 = 250 is work for nobody. So put the limit there, or lower.

`429` says that *you* ask too often. `503` says that the *whole service* is too busy.

<!-- level: advanced -->

A queue without a limit hides the trouble. It grows, memory fills up, everything slows down, and the workers spend their time on requests whose callers have long gone. Throw away jobs that are past their deadline before you start them.

The refusal must be cheap. If saying "no" costs nearly as much as doing the work, it does not help. And callers must wait longer after each refusal, with a random part. If all repeat at once, the load doubles at the worst moment.

Back pressure works only if it is passed on. If A calls B and B calls C, a full C should slow down B, and then A. TCP does this between two computers, where the receiver tells the sender how much room it has left.

People cannot be slowed down like programs. At the outer edge, decide what to drop first: suggestions before search, and search before payment.


## The key card {#service-security-basics}
<!-- locator: Idea 2 -->
<!-- concept: service-security-basics -->
<!-- level: beginner -->

At a hotel, you show your passport. Now they know *who you are*.

Then you get a card. It opens your room and the front door, and no other room. That is *what you may do*.

The cleaner's card opens many rooms, but not the safe. If it gets lost, the damage is small, since it never opened everything.

And the door checks the card *every* time. Nobody says: "You were let in yesterday, so go on."

A service needs the same. Know who is asking, check each door, and give no card more rights than it needs.

<!-- level: intermediate -->

Four basics:

- **Authentication:** who are you? **Authorisation:** may you do this? Check the second on the server, for each request.
- **Encryption:** TLS for data on its way, also between your own services. Encrypt disks and backups too.
- **Input:** check type, length and range. Use placeholders in SQL, and escape text in pages.
- **Least privilege:** each part gets only the rights it needs. A report service reads, and never deletes.

```python
owner = {17: "ana", 18: "ben"}
def read(user, order):
    return 200 if owner.get(order) == user else 404
print(read("ana", 17), read("ana", 18))  # 200 404
```

Ana is logged in, but order 18 belongs to Ben.

Never store passwords. Store a slow, salted hash, made with Argon2id for example.

<!-- level: advanced -->

The OWASP Top 10 of 2025 lists the most serious risks for web applications. "Broken access control" is in first place. A missing check like the one above belongs to it.

Why a *slow* hash? A general hash such as SHA-256 takes about 100 ns, so one processor core can try ten million guesses a second against a stolen list. Argon2id is built to need much time and memory for each guess. A salt, different for each user, makes sure that equal passwords do not look equal.

Older advice, the primer's too, says to "sanitise" all input. Today's advice is more exact. Check input against what you expect, and protect it where it is *used*: placeholders for SQL, escaping for HTML. The same text can be harmless in one place and dangerous in another.

Keep secrets out of the code, install updates, and know which outside packages you use. Do not invent your own encryption.

These are the basics, not a full defence. Ask an expert before you handle payments or health data.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Back pressure](https://github.com/donnemartin/system-design-primer#back-pressure) and [Security](https://github.com/donnemartin/system-design-primer#security), in The System Design Primer by Donne Martin (CC BY 4.0), adapted.
- [Handling Overload](https://sre.google/sre-book/handling-overload/), in Google's Site Reliability Engineering, and the [OWASP Top 10](https://top10.owasp.org/2025/).
