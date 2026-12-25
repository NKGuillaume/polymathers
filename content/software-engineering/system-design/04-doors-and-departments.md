---
slug: doors-and-departments
title: Doors and departments
objectives:
- Choose between balancing at layer 4 and at layer 7
- Decide when to split a program into services, and let them find each other
concepts:
- reverse-proxy-layers
- service-discovery
exercises:
- key: reverse-proxy-layers-recall-1
  concept: reverse-proxy-layers
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What can a layer 7 balancer do that a layer 4 balancer cannot?
  options:
  - text: Send `/video` and `/pay` to different servers
    correct: true
  - text: Give each new connection to the next server in turn
    note: Layer 4 can do this. It needs only the connection.
  - text: Stop sending traffic to a server that is down
    note: Both kinds can check the health of a server.
  reference_answer: The path is inside the HTTP request, and only layer 7 reads that.
  difficulty: 1
- key: reverse-proxy-layers-recall-2
  concept: reverse-proxy-layers
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Why put a reverse proxy in front of a single server?
  options:
  - text: It can handle HTTPS and serve fixed files
    correct: true
  - text: It lets the server run without a processor
    note: The server still does its own work.
  - text: It keeps the site up when that server fails
    note: With one server behind it, most of the site is down too.
  reference_answer: The program behind it can then concentrate on its own job.
  difficulty: 1
- key: reverse-proxy-layers-apply-1
  concept: reverse-proxy-layers
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A game sends its own protocol over UDP. All its servers do the same job. Which balancer fits?
  options:
  - text: Layer 4, as it needs only addresses and ports
    correct: true
  - text: Layer 7, as it can read the path of each request
    note: The game sends no HTTP, so there is no path.
  - text: None, as UDP cannot be shared among servers
    note: It can. Addresses and ports are enough for that.
  reference_answer: There is nothing in the content to choose by, so the simpler kind is enough.
  difficulty: 2
- key: service-discovery-recall-1
  concept: service-discovery
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does a service registry hold?
  options:
  - text: The addresses of the live instances of each service
    correct: true
  - text: The source code of each service in all its versions
    note: That is a code repository.
  - text: The log-in names of all the people using a service
    note: Users are not services. The registry is for programs.
  reference_answer: A caller asks for a name and gets addresses that work now.
  difficulty: 1
- key: service-discovery-recall-2
  concept: service-discovery
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What is a good reason to split a service off?
  options:
  - text: Two teams keep blocking each other's releases
    correct: true
  - text: The program has just got its first hundred users
    note: One program can serve far more than that.
  - text: The program has more than one file of code
    note: Modules inside one program solve this at no cost.
  reference_answer: Splitting costs a lot, so it should solve a problem that you have.
  difficulty: 1
- key: service-discovery-apply-1
  concept: service-discovery
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: An instance loses its power, without a word. How does the registry find out?
  options:
  - text: Its heartbeats stop arriving
    correct: true
  - text: It sends a message before it stops
    note: It had no time for that.
  - text: The next release removes it
    note: Until then, callers would get a dead address.
  reference_answer: Silence is the signal. That is why living instances must report regularly.
  difficulty: 2
- key: service-discovery-connect-1
  concept: service-discovery
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: The video pool grows from 3 to 30 servers each evening. The proxy reads its servers from a file that a
    person edits. What do you change?
  options:
  - text: Let the proxy take its list from the registry
    correct: true
  - text: Keep all 30 servers running, day and night
    note: This works, but you pay for 27 idle servers during the day. A crashed one would still be in the file.
  - text: Replace the proxy with one that uses layer 4
    note: It would need a list of servers just the same.
  reference_answer: Whoever shares out the load needs a list that is right at this moment.
  difficulty: 3
- key: reverse-proxy-layers-do-1
  concept: reverse-proxy-layers
  kind: check
  dimension: application
  format: sort
  prompt: Which layer do you need at least?
  groups:
    Layer 4 is enough:
    - Give each new connection to the next server
    - Pass on everything that arrives at port 5432
    Layer 7 is needed:
    - Send paths under `/api` to another pool
    - Send users with a test cookie to the new version
  reference_answer: Ports belong to the connection. Paths and cookies are inside the HTTP request.
  difficulty: 2
- key: reverse-proxy-layers-do-2
  concept: reverse-proxy-layers
  kind: check
  dimension: application
  format: order
  prompt: A request passes a layer 7 proxy. Put the steps in order.
  items:
  - The proxy accepts the connection
  - It decrypts the request
  - It reads the path
  - It picks a server from the pool for this path
  - It passes the request to that server
  reference_answer: Without decrypting, it cannot read the path. Without the path, it cannot pick the pool.
  difficulty: 2
- key: reverse-proxy-layers-solve-3
  concept: reverse-proxy-layers
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: The first rule that fits wins. The program should print payments, but prints web. Find the line to fix.
  code: true
  lines:
  - rules = [("/", "web"), ("/pay", "payments")]
  - 'for start, pool in rules:'
  - '    if "/pay/17".startswith(start):'
  - '        print(pool)'
  - '        break'
  wrong: 0
  fix: rules = [("/pay", "payments"), ("/", "web")]
  decoys:
  - rules = [("/pay", "web"), ("/", "payments")]
  - rules = [("/", "web"), ("/payments", "pay")]
  reference_answer: Every path starts with "/", so this rule must come last.
  difficulty: 3
- key: service-discovery-do-1
  concept: service-discovery
  kind: check
  dimension: application
  format: sort
  prompt: What speaks for one program, and what for several services?
  groups:
    One program:
    - Three people build the first version
    - An order and its payment must be saved in one transaction
    Several services:
    - Twelve teams wait for each other's releases
    - Only the image part needs costly graphics cards
  reference_answer: Split where teams or machines differ. Keep together what must change together.
  difficulty: 2
- key: service-discovery-do-2
  concept: service-discovery
  kind: check
  dimension: application
  format: blanks
  prompt: An instance is alive if its last heartbeat is less than 30 seconds old. Fill the gaps so that the program
    prints ['a'].
  code: true
  text: |-
    now = 100
    last_seen = {"a": 95, "b": 40}
    live = [s for s in last_seen if {{now}} {{-}} last_seen[s] < {{30}}]
    print(live)
  decoys:
  - live
  - +
  - '3'
  reference_answer: 'The age is now minus the last beat: 5 seconds for a, and 60 for b.'
  difficulty: 2
- key: service-discovery-solve-3
  concept: service-discovery
  kind: end_check
  stage: apply
  dimension: application
  format: order
  prompt: The life of one instance. Put the steps in order.
  items:
  - The instance starts and loads its settings
  - It registers its name and address
  - Callers find it and send requests
  - It takes its address out of the registry
  - It finishes the open requests and stops
  reference_answer: It leaves the registry before it stops, so that nobody is sent to a dead address.
  difficulty: 2
- key: reverse-proxy-layers-distinguish-1
  concept: reverse-proxy-layers
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: blanks
  prompt: Two servers stand behind a proxy. One client opens a single HTTP/2 connection and sends 1,000 requests
    over it. How many does the busier server get?
  text: |-
    Layer 4, connections in turn: {{1,000}}
    Layer 7, requests in turn: {{500}}
  decoys:
  - 2,000
  - '1'
  - '250'
  replies:
  - piece: 2,000
    note: No request is copied. Each goes to one server.
  - piece: '1'
    note: There is one connection, but the question counts requests.
  - piece: '250'
    note: There are two servers, so each gets half, not a quarter.
  reference_answer: Layer 4 picks a server once, for the connection. Layer 7 picks one for each request.
  difficulty: 3
- key: reverse-proxy-layers-transfer-1
  concept: reverse-proxy-layers
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: fix
  prompt: A hospital portal uses HTTPS on port 443 for every page. Paths under `/scans` must go to the X-ray servers.
    One line of the plan cannot work. Fix it.
  lines:
  - Patients reach one public address.
  - A proxy there stands in front of all servers.
  - It passes TCP on unread, and picks by path.
  - The X-ray servers return the scans.
  wrong: 2
  fix: It decrypts each request, and picks by path.
  decoys:
  - It passes TCP on unread, and picks by port.
  - It reads each path without decrypting.
  replies:
  - piece: It passes TCP on unread, and picks by port.
    note: Every page uses port 443, so the port cannot tell the scans apart.
  - piece: It reads each path without decrypting.
    note: With HTTPS, the path is encrypted on the way.
  reference_answer: The path is inside the encrypted HTTP request. The proxy must decrypt it and read it, which
    is layer 7 work.
  difficulty: 3
- key: service-discovery-distinguish-1
  concept: service-discovery
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: '`orders` calls `payments`, which has several copies. Whose job is each of these?'
  groups:
    Service registry:
    - Keep the addresses of the live copies
    - Drop a copy whose heartbeats stopped
    Load balancer:
    - Send request 1 to A and request 2 to B
    - Give a request to the least busy copy
  replies:
  - piece: Keep the addresses of the live copies
    note: This is the list that callers ask for.
  - piece: Drop a copy whose heartbeats stopped
    note: Heartbeats are how the registry knows who is alive.
  - piece: Send request 1 to A and request 2 to B
    note: This shares out the requests.
  - piece: Give a request to the least busy copy
    note: This chooses a server for one request.
  reference_answer: The registry knows which copies are alive. The load balancer chooses one of them for each request.
  difficulty: 3
- key: service-discovery-transfer-1
  concept: service-discovery
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: A taxi app keeps a registry of drivers on duty. It drops a driver once 15 seconds pass without a heartbeat.
    A phone sends its last heartbeat at second 40 and dies at second 42. For how many seconds after it dies is the
    driver still listed?
  answer: 13
  tolerance: 0
  unit: seconds
  reference_answer: The 15 seconds run from the last heartbeat, so the driver is dropped at second 55. That is 13
    seconds after second 42.
  difficulty: 3
---

## Read the envelope, or open the letter {#reverse-proxy-layers}
<!-- locator: Idea 1 -->
<!-- concept: reverse-proxy-layers -->
<!-- level: beginner -->

A big office has one front desk. All the post arrives there.

The first clerk reads only the *envelope* and passes the letter on. That is quick, and works for every kind of post.

The second clerk *opens* the letter. "A bill? To the money team. A photo? To the design team." This takes a little longer, but each letter lands in the right room.

People outside know just one address. They never see the rooms, so the office can move them as it likes.

A server at the front door of a system can work like either clerk.

<!-- level: intermediate -->

A **reverse proxy** stands in front of your servers and answers in their name. It is useful even with one server. It handles HTTPS, compresses answers and serves fixed files. With several, it can also balance the load.

- **Layer 4** sees IP addresses and ports. It passes a connection on without reading it. It suits any protocol over TCP or UDP.
- **Layer 7** reads the HTTP request, so it can choose by path, host or cookie.

```python
rules = {"/video": "video pool", "/pay": "payment pool"}
def pick(path):
    for start, pool in rules.items():
        if path.startswith(start):
            return pool
    return "web pool"
print(pick("/pay/17"))  # payment pool
```

Programs such as nginx, HAProxy and Envoy can do both.

<!-- level: advanced -->

To read a request, a layer 7 proxy must end the encryption. It holds the certificate, sees everything in plain text, and should encrypt again on the way to the servers.

The layers also share out different things. Layer 4 shares out **connections**, layer 7 **requests**. With HTTP/2, one connection stays open and carries thousands of requests. Behind a layer 4 balancer, all of them reach the same server, while a new server sits idle. For such traffic, use layer 7, or let the client choose the server.

The proxy adds a step to each request, about 30 µs of its own work plus a trip on the network. It is also a single point of failure until you run at least two. Large sites often use both kinds: a few layer 4 balancers in front of a larger group of layer 7 proxies.


## The board by the kitchen door {#service-discovery}
<!-- locator: Idea 2 -->
<!-- concept: service-discovery -->
<!-- level: beginner -->

In a small kitchen, one cook makes everything. That works well.

The place grows. Now there is a bakery, a grill and a bar. Each can change its menu without asking the others. But now they must *call* each other, and people come and go all day.

So there is a board by the door: "Grill: ask Ana or Tom." Whoever starts a shift writes their name on it. Whoever leaves is wiped off.

Nobody learns the names by heart. They look at the board.

Programs that are split into many parts need such a board too.

<!-- level: intermediate -->

A **monolith** is one program that is deployed as a whole. **Microservices** are small programs, each with its own data and its own releases. Start with a monolith. Split off a part when teams block each other, or when one part needs very different machines.

Servers come and go, so an address must not stand in the code. A **service registry** knows which ones are alive. Each instance sends a **heartbeat**, and is dropped when the beats stop.

```python
last_seen = {"10.0.0.4": 98, "10.0.0.7": 62}
now = 100
live = [ip for ip in last_seen if now - last_seen[ip] < 15]
print(live)  # ['10.0.0.4']
```

Callers ask for a name such as `orders`. In Kubernetes, the built-in DNS answers.

<!-- level: advanced -->

Each split turns a function call into a network call. It can be slow, fail, or stay without an answer. Ten services in series with 99.9% each give 99%. A change that was one transaction now spans two databases, and one request leaves its traces in ten logs.

If two services share a database, or must always be released together, you pay this price and gain nothing. This is called a **distributed monolith**.

Martin Fowler observed in 2015 that nearly all the successful cases he knew had begun as a monolith that grew too large. On the same site, Stefan Tilkov argued the opposite, that clean borders are hard to cut later. A middle way is one program with strict modules inside.

The registry is needed by everybody, so it must not take everybody down. Run it on several machines, and let callers keep the last list they got. An old list with one dead address is better than none.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Reverse proxy](https://github.com/donnemartin/system-design-primer#reverse-proxy-web-server) and [Application layer](https://github.com/donnemartin/system-design-primer#application-layer), in The System Design Primer by Donne Martin (CC BY 4.0), adapted.
- [Monolith First](https://martinfowler.com/bliki/MonolithFirst.html) by Martin Fowler, on when to split.
