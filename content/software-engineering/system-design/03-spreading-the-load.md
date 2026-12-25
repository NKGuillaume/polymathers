---
slug: spreading-the-load
title: Spreading the load
objectives:
- Explain how a load balancer picks a server
- Move state out of the servers
concepts:
- load-balancing
- stateless-servers
exercises:
- key: load-balancing-recall-1
  concept: load-balancing
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does a load balancer do?
  options:
  - text: It hands each request to one of several servers
    correct: true
  - text: It makes each server run faster than before
    note: The servers stay as fast as they were. There are more of them.
  - text: It keeps a copy of all data on each server
    note: That would be replication.
  reference_answer: Many servers behind one address.
  difficulty: 1
- key: load-balancing-recall-2
  concept: load-balancing
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What is a health check for?
  options:
  - text: To stop sending traffic to a broken server
    correct: true
  - text: To repair a server that has stopped
    note: The check only notices it. Repair is another job.
  - text: To count how many users are online
    note: It asks the server, not the users.
  reference_answer: A server that does not answer is left out until it recovers.
  difficulty: 1
- key: load-balancing-apply-1
  concept: load-balancing
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: Most requests take 10 ms, but some reports take 30 seconds. With round robin, some servers are stuck while
    others idle. Which rule is better?
  options:
  - text: Least connections
    correct: true
  - text: A fixed server for each user
    note: A user with many reports would then block one server.
  - text: Round robin in reverse order
    note: The order is not the problem. The rule does not see who is busy.
  reference_answer: It looks at how busy each server is at this moment.
  difficulty: 2
- key: stateless-servers-recall-1
  concept: stateless-servers
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What is a stateless server?
  options:
  - text: One that keeps no user data between requests
    correct: true
  - text: One that is not connected to any database
    note: It may well use one. That is where the state goes.
  - text: One that is not running at the moment
    note: '"State" here means remembered data.'
  reference_answer: Whatever has to be remembered is in a shared place.
  difficulty: 1
- key: stateless-servers-recall-2
  concept: stateless-servers
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does "scaling out" mean?
  options:
  - text: Adding more machines of the same kind
    correct: true
  - text: Moving to one machine that is larger
    note: That is scaling up.
  - text: Moving machines to another country
    note: The place does not matter for the word.
  reference_answer: More tills, and not one faster till.
  difficulty: 1
- key: stateless-servers-apply-1
  concept: stateless-servers
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: Users upload a photo, and on the next page it is missing about half of the time. There are two servers.
    What is the likely cause?
  options:
  - text: The photo is on the disk of one server only
    correct: true
  - text: The photo is too large for the page
    note: Then it would fail each time, not half the time.
  - text: The photo is deleted after each request
    note: Then nobody would ever see it.
  reference_answer: Every other request reaches the server without it. Put uploads into shared storage.
  difficulty: 2
- key: stateless-servers-connect-1
  concept: stateless-servers
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: You add a third server behind the load balancer at noon. Users are logged out at random. What was missing?
  options:
  - text: The sessions were kept in each server's memory
    correct: true
  - text: The new server was slower than the older ones
    note: Slowness delays an answer. It does not log you out.
  - text: The load balancer had no health check in place
    note: All the servers were healthy. They just did not share the sessions.
  reference_answer: Once sessions are in a shared store, any server can take any request.
  difficulty: 3
- key: load-balancing-do-1
  concept: load-balancing
  kind: check
  dimension: application
  format: sort
  prompt: Which rule fits the case?
  groups:
    Round robin:
    - All requests cost about the same
    Least connections:
    - Some requests take a thousand times longer than others
    Hash of the user:
    - The same user should always reach the same server
  reference_answer: Look at what differs between the requests, and at what has to stay together.
  difficulty: 2
- key: load-balancing-do-2
  concept: load-balancing
  kind: check
  dimension: application
  format: blanks
  prompt: Fill the gaps for a round robin over three servers. The program should print A B C A.
  code: true
  text: |-
    servers = ["A", "B", "C"]
    for i in range({{4}}):
        print(servers[i {{%}} {{len(servers)}}], end=" ")
  decoys:
  - '2'
  - //
  - i
  reference_answer: The remainder goes 0, 1, 2, and then starts at 0 again.
  difficulty: 2
- key: load-balancing-solve-3
  concept: load-balancing
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: Server B does not answer its health check, but it still gets requests. The program should print A C. Find
    the line to fix.
  code: true
  lines:
  - 'healthy = {"A": True, "B": False, "C": True}'
  - pool = list(healthy)
  - 'for i in range(2):'
  - '    print(pool[i % len(pool)], end=" ")'
  wrong: 1
  fix: pool = [s for s in healthy if healthy[s]]
  decoys:
  - pool = [s for s in healthy if not healthy[s]]
  - pool = sorted(healthy)
  reference_answer: Only servers that pass the check may be in the pool.
  difficulty: 3
- key: stateless-servers-do-1
  concept: stateless-servers
  kind: check
  dimension: application
  format: sort
  prompt: You may switch off any server at any time. Where may this data live?
  groups:
    In the server's own memory:
    - A copy that can be fetched again
    In a shared store:
    - Log-in sessions
    - Uploaded photos
    - The contents of a basket
  reference_answer: If losing it hurts a user, it must not live in just one server.
  difficulty: 2
- key: stateless-servers-do-2
  concept: stateless-servers
  kind: check
  dimension: application
  format: order
  prompt: You update four servers with no break in service. Put the steps for each server in order.
  items:
  - Take the server out of the load balancer
  - Wait until its open requests are finished
  - Install the new version and start it
  - Let the health check pass
  - Put it back into the load balancer
  reference_answer: This works only since the other servers can take over any user.
  difficulty: 2
- key: stateless-servers-solve-3
  concept: stateless-servers
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: A design with three servers behind a load balancer. Find the line that causes trouble, and fix it.
  lines:
  - The load balancer uses round robin.
  - Orders are stored in the database.
  - Each server keeps the log-ins in its own memory.
  - Photos are stored in shared storage.
  wrong: 2
  fix: The log-ins are kept in a store that all the servers share.
  decoys:
  - Each server keeps the log-ins on its own disk.
  - Each server keeps the log-ins of the other two in a file from yesterday.
  reference_answer: With round robin, the next request goes to a server that has never seen this log-in.
  difficulty: 2
- key: load-balancing-distinguish-1
  concept: load-balancing
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: blanks
  prompt: A balancer has servers A, B and C. They have 7, 2 and 4 open requests. Round robin goes A, B, C and then
    A again, and it sent the last request to B. Who gets the next request under each rule?
  text: |-
    Round robin: {{C}}
    Least connections: {{B}}
  decoys:
  - A
  replies:
  - piece: A
    note: A comes after C in the turn, and it has the most open requests.
  reference_answer: Round robin only follows the turn, so C is next. Least connections looks at the load, and B
    has the fewest.
  difficulty: 3
- key: load-balancing-transfer-1
  concept: load-balancing
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: A ticket site expects 1,100 requests a second at its peak. One server handles 300 a second. The balancer
    shares requests evenly. What is the smallest number of servers that still carries the peak when one of them
    fails?
  answer: 5
  tolerance: 0
  unit: servers
  reference_answer: 4 servers carry 1,200 a second. One more covers a failure, so 5. This is N + 1.
  difficulty: 3
- key: stateless-servers-distinguish-1
  concept: stateless-servers
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Several servers stand behind a balancer. After each change, can any server take a user's next request?
  groups:
    Any server can:
    - The basket is in a shared store
    - The browser sends a signed log-in token
    Only one server can:
    - Each user is sent back to the same server
    - Uploads stay on the server's own disk
  replies:
  - piece: The basket is in a shared store
    note: Every server can read it.
  - piece: The browser sends a signed log-in token
    note: Each server can check the token itself.
  - piece: Each user is sent back to the same server
    note: That is a sticky session. The data is still in one server.
  - piece: Uploads stay on the server's own disk
    note: The other servers cannot read that disk.
  reference_answer: A server is stateless when nothing that the next request needs is kept in that server alone.
  difficulty: 3
- key: stateless-servers-transfer-1
  concept: stateless-servers
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: fix
  prompt: A museum counts visits to show returning guests a badge. Each `{}` below stands for the own memory of
    a different server. Kim's second visit should count as 2, so it should print 1 2. Fix the line.
  code: true
  lines:
  - shared = {}
  - 'def visit(local, guest):'
  - '    seen = local'
  - '    seen[guest] = seen.get(guest, 0) + 1'
  - '    return seen[guest]'
  - print(visit({}, "kim"), visit({}, "kim"))
  wrong: 2
  fix: '    seen = shared'
  decoys:
  - '    seen = dict(local)'
  - '    seen = {}'
  replies:
  - piece: '    seen = dict(local)'
    note: This copies one server's own memory. The other server still starts from nothing.
  - piece: '    seen = {}'
    note: This starts from nothing at each visit.
  reference_answer: The count must live where both servers can read it, in the shared store.
  difficulty: 3
---

## One line, many tills {#load-balancing}
<!-- locator: Idea 1 -->
<!-- concept: load-balancing -->
<!-- level: beginner -->

A shop with one till has a long line. So it opens four tills. At the entrance, somebody points: "You to till 2, please. You to till 3."

Now four customers are served at the same time. If till 3 breaks, the helper sends nobody there. The shop stays open.

That helper is a **load balancer**. It stands in front of several servers, takes each request, and hands it to one of them. The user sees only one address.

<!-- level: intermediate -->

Common rules for choosing a server:

- **Round robin:** each in turn. Good if all requests cost about the same.
- **Least connections:** the server with the fewest open requests. Better if some take much longer.
- **Hash:** the same user or key always goes to the same server.

```python
servers = ["A", "B", "C"]
picks = [servers[i % len(servers)] for i in range(5)]
print(picks)  # ['A', 'B', 'C', 'A', 'B']
```

The load balancer also sends **health checks**, such as a request to `/health` every few seconds. A server that does not answer gets no more traffic until it recovers.

Plan so that the others can carry the load when one is gone: **N + 1**.

<!-- level: advanced -->

The load balancer must not become the single point of failure itself. So it runs in pairs, or is offered as a managed service, or DNS and network routing spread traffic over several of them.

Health checks can do harm. If each check also tests the shared database, a short hiccup there makes *all* the servers look ill at the same moment, and the whole service vanishes. Many balancers therefore keep sending traffic when too many servers fail at once.

"Least connections" has a trap too: a broken server that returns errors at once has few open requests, and attracts everybody. A cheap and strong rule is to pick two servers at random and take the less busy one.


## Any till will do {#stateless-servers}
<!-- locator: Idea 2 -->
<!-- concept: stateless-servers -->
<!-- level: beginner -->

You put your shopping on till 2. Then you remember the milk. When you come back, till 2 is closed, and your things are gone!

Now imagine that your things stay in *your basket*. Then you can go to any till.

A server that remembers you is like the first shop. If it stops, your data is lost. If the server keeps nothing, any server can help you next time.

The data is not gone. It lives in one shared place that all the servers can ask.

<!-- level: intermediate -->

A server is **stateless** if it keeps nothing between requests that a later request needs. What must be remembered goes elsewhere:

- log-in sessions: a shared store or a signed token
- uploaded files: object storage, not the local disk
- everything else: the database

What you gain:

- Any server can answer any request.
- You can add servers at a peak and remove them at night (**scaling out**).
- You can update them one by one, with no break.

**Example.** A shop runs on servers A and B. You put a book in your basket, and server A handles the click.

- A keeps the basket in its own memory: your next click goes to B, and the basket is empty.
- A writes the basket to a shared store under your session number: B looks up the same number and finds the book. If A crashes now, you do not even notice.

The opposite is **scaling up**: one larger machine. It is simpler and often enough, but it has an upper limit, and is still a single machine.

<!-- level: advanced -->

"Stateless" does not remove state. It *moves* it, mostly to the database, which then becomes the next limit. That is why the usual order is: stateless servers first, then a cache, then read copies, and only then splitting the data.

**Sticky sessions**, where the balancer always sends you to the same server, are a halfway house. They make moving easier for old programs, but a server that dies takes its sessions along, and load is spread less evenly.

A local cache in each server is fine, as long as losing it only costs time. The test is: may I switch off any server at any moment, without warning? If a user would notice, some state is still hiding there.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Load Balancing in the Datacenter](https://sre.google/sre-book/load-balancing-datacenter/), in Google's Site Reliability Engineering.
- [Using nginx as HTTP load balancer](https://nginx.org/en/docs/http/load_balancing.html), in the nginx documentation.
