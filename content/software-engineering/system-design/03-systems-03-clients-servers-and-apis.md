---
slug: systems-03-clients-servers-and-apis
title: Clients, servers and APIs
objectives:
- A browser receives a missing-link response. What succeeded?
- An app must create a new alias. Which call states that intent?
concepts:
- rpc-and-rest
exercises:
- key: trace
  concept: rpc-and-rest
  kind: check
  dimension: application
  format: order
  prompt: Order the steps to trace this case. Send GET for code sun.
  items:
  - Send GET for code sun
  - Look up sun in storage
  - Return its destination
  reference_answer: Send GET for code sun → Look up sun in storage → Return its destination
  difficulty: 2
- key: measure
  concept: rpc-and-rest
  kind: check
  dimension: application
  format: numeric
  prompt: One page makes a request for metadata then one per thumbnail for 6 thumbnails. Total requests?
  answer: 7
  tolerance: 0
  reference_answer: The initial call also counts.
  difficulty: 2
- key: repair
  concept: rpc-and-rest
  kind: check
  dimension: application
  prompt: Which claim fails? Select it and choose the correction. Check what happens under load or failure.
  reference_answer: A missing link also produces a response.
  difficulty: 2
  format: fix
  lines:
  - Treat every HTTP response as proof the link exists
  - The client sends a request and the server responds under an API contract
  - A 404 reports absence while a 500 reports a server error
  wrong: 0
  fix: Check the status before using the body
  decoys:
  - Use the response size to infer success
  replies:
  - piece: Use the response size to infer success
    note: A missing link also produces a response. An error page and a valid page can have identical byte
      counts. Check the status and the response contract.
- key: decision
  concept: rpc-and-rest
  kind: check
  dimension: application
  prompt: An app must create a new alias. Which call states that intent?
  reference_answer: Fetching a resource should not create an alias.
  difficulty: 2
  format: blanks
  text: My decision is {{POST to the links collection}}.
  decoys:
  - GET a public redirect
  replies:
  - piece: GET a public redirect
    note: Fetching a resource should not create an alias.
- key: new-case
  concept: rpc-and-rest
  kind: check
  dimension: application
  prompt: Four clients each send three independent lookups. Count server requests.
  reference_answer: Multiply callers by calls per caller.
  difficulty: 2
  format: numeric
  answer: 12
  tolerance: 0
- key: another-trace
  concept: rpc-and-rest
  kind: check
  dimension: application
  prompt: A browser receives a missing-link response. What succeeded?
  reference_answer: A response can report an application failure.
  difficulty: 2
  format: choice
  options:
  - text: The connection never reached a responder
    note: A response can report an application failure.
  - text: The server answered a request
    correct: true
  case_of: trace
- key: another-measure
  concept: rpc-and-rest
  kind: check
  dimension: application
  prompt: Each of 21 browsers calls two endpoints once. Count requests.
  reference_answer: Every browser makes two calls.
  difficulty: 2
  format: numeric
  answer: 42
  tolerance: 0
  case_of: measure
- key: another-repair
  kind: check
  case_of: repair
  format: numeric
  concept: rpc-and-rest
  prompt: A client made 12 calls. Two timed out without a reply and three returned 404. All others returned
    200. How many HTTP responses arrived?
  answer: 10
  tolerance: 0
  difficulty: 2
  dimension: application
  reference_answer: The three missing pages still generated responses.
- key: another-decision
  concept: rpc-and-rest
  kind: check
  dimension: application
  prompt: One page makes a request for metadata then one per thumbnail for 6 thumbnails. Total requests?
  reference_answer: The initial call also counts.
  difficulty: 2
  format: numeric
  answer: 7
  tolerance: 0
  case_of: decision
- key: another-new-case
  concept: rpc-and-rest
  kind: check
  dimension: application
  prompt: A dashboard makes one initial call and one lookup for each of 15 codes. Three lookups return
    404. How many HTTP responses arrive if every call receives a reply?
  reference_answer: Errors are responses too.
  difficulty: 3
  format: numeric
  answer: 16
  tolerance: 0
  case_of: new-case
- key: count
  concept: rpc-and-rest
  kind: end_check
  stage: recall
  dimension: recall
  prompt: Each of 21 browsers calls two endpoints once. Count requests.
  reference_answer: Every browser makes two calls.
  difficulty: 2
  format: blanks
  typed: true
  text: Answer {{42}}
- key: reason
  concept: rpc-and-rest
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: An app must create a new alias. Which call states that intent?
  reference_answer: Fetching a resource should not create an alias.
  difficulty: 3
  format: choice
  options:
  - text: GET a public redirect
    note: Fetching a resource should not create an alias.
  - text: POST to the links collection
    correct: true
- key: elsewhere
  concept: rpc-and-rest
  kind: end_check
  stage: transfer
  dimension: application
  prompt: A dashboard makes one initial call and one lookup for each of 15 codes. Three lookups return
    404. How many HTTP responses arrive if every call receives a reply?
  reference_answer: Errors are responses too.
  difficulty: 3
  format: numeric
  answer: 16
  tolerance: 0
- key: first
  concept: rpc-and-rest
  kind: end_check
  stage: apply
  dimension: application
  prompt: A browser receives a missing-link response. What succeeded?
  reference_answer: A response can report an application failure.
  difficulty: 2
  format: choice
  options:
  - text: The connection never reached a responder
    note: A response can report an application failure.
  - text: The server answered a request
    correct: true
- key: sequence
  concept: rpc-and-rest
  kind: end_check
  dimension: application
  format: order
  prompt: Put the reasoning in order, starting with the given data.
  items:
  - Send GET for code sun
  - Look up sun in storage
  - Return its destination
  reference_answer: Send GET for code sun → Look up sun in storage → Return its destination
  difficulty: 2
  stage: apply
---

## Clients, servers and APIs {#prediction}
<!-- locator: Clients, servers and APIs -->
<!-- concept: rpc-and-rest -->
<!-- short -->

<!-- figure: 1 -->

### Try it
<!-- figure: 2 -->

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: rpc-and-rest -->
<!-- short -->

The client sends a request and the server responds under an API contract. A GET reads a resource and a POST commonly creates one. A 404 reports absence while a 500 reports a server error.

### A closer look
<!-- figure: 3 -->

<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: rpc-and-rest -->
<!-- short -->

<!-- task: repair -->

### Why the repair works
Check the status before using the body. A missing link also produces a response.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
Why might a timeout leave the fate of a write unknown?

## Clients, servers and APIs {#read}
<!-- locator: Full text -->

**A browser receives a missing-link response. What succeeded?** A response can report an application failure.

The client sends a request and the server responds under an API contract. A GET reads a resource and a POST commonly creates one. A 404 reports absence while a 500 reports a server error.

1. Send GET for code sun
2. Look up sun in storage
3. Return its destination

**One page makes a request for metadata then one per thumbnail for 6 thumbnails. Total requests?** The initial call also counts.

Check the status before using the body. A missing link also produces a response.

**An app must create a new alias. Which call states that intent?** Fetching a resource should not create an alias.

### Compare the outcomes
A browser requests a short link. What can you conclude from the response alone?

1. 200 → Page returned → Inspect content
2. 404 → No such link → Show missing
3. No response → Deadline passed → Outcome unknown

**Watch for this mistake.** An error page and a valid page can have identical byte counts. Check the status and the response contract.

**Think back.** Why might a timeout leave the fate of a write unknown?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Google SRE book](https://sre.google/sre-book/table-of-contents/)
- [AWS Builders’ Library](https://aws.amazon.com/builders-library/)
