---
slug: systems-06-stateless-services
title: Stateless services
objectives:
- A login works only on the server that handled it. Where is the likely dependency?
- Which test supports stateless handling?
concepts:
- stateless-servers
exercises:
- key: trace
  concept: stateless-servers
  kind: check
  dimension: application
  format: order
  prompt: Build the example in order. Start with the initial conditions, then make the change and find the
    result.
  items:
  - A stores the login in shared storage
  - Browser sends the session ID to B
  - B reads the same login
  reference_answer: A stores the login in shared storage → Browser sends the session ID to B → B reads the
    same login
  difficulty: 2
- key: measure
  concept: stateless-servers
  kind: check
  dimension: application
  format: numeric
  prompt: Only one of five equally likely servers knows a login. What percentage of requests fail?
  answer: 80
  tolerance: 0
  reference_answer: Four of five lack the session.
  difficulty: 2
- key: repair
  concept: stateless-servers
  kind: check
  dimension: application
  prompt: Find the faulty line and replace it. Which change fixes the reasoning?
  reference_answer: A restart destroys local memory.
  difficulty: 2
  format: fix
  lines:
  - Keep the only shopping cart inside one worker
  - A stateless handler needs no memory of a previous request on that machine
  - Any healthy replacement can then continue the session
  wrong: 0
  fix: Save the cart by user in shared storage
  decoys:
  - Keep a separate unsynchronized cart on each machine
  replies:
  - piece: Keep a separate unsynchronized cart on each machine
    note: A restart destroys local memory.
- key: decision
  concept: stateless-servers
  kind: check
  dimension: application
  prompt: Which test supports stateless handling?
  reference_answer: Only a change of worker tests the dependency.
  difficulty: 2
  format: blanks
  text: My decision is {{Force the next call onto another worker}}.
  decoys:
  - Repeat every call on A
  replies:
  - piece: Repeat every call on A
    note: Only a change of worker tests the dependency.
- key: new-case
  concept: stateless-servers
  kind: check
  dimension: application
  prompt: Eight workers share a session store. Three restart. How many surviving workers can read an existing
    session?
  reference_answer: All five survivors can look up the same key.
  difficulty: 2
  format: numeric
  answer: 5
  tolerance: 0
- key: another-trace
  concept: stateless-servers
  kind: check
  dimension: application
  prompt: A login works only on the server that handled it. Where is the likely dependency?
  reference_answer: The same request succeeds or fails by destination.
  difficulty: 2
  format: choice
  options:
  - text: The public site name
    note: The same request succeeds or fails by destination.
  - text: Session state in local memory
    correct: true
  case_of: trace
- key: another-measure
  concept: stateless-servers
  kind: check
  dimension: application
  prompt: A single shared session is read once on each of nine separate calls. Count session lookups.
  reference_answer: Each call reads once.
  difficulty: 2
  format: numeric
  answer: 9
  tolerance: 0
  case_of: measure
- key: another-repair
  concept: stateless-servers
  kind: check
  dimension: application
  prompt: Which test supports stateless handling?
  reference_answer: Only a change of worker tests the dependency.
  difficulty: 2
  format: choice
  options:
  - text: Repeat every call on A
    note: Only a change of worker tests the dependency.
  - text: Force the next call onto another worker
    correct: true
  case_of: repair
- key: another-decision
  concept: stateless-servers
  kind: check
  dimension: application
  prompt: Only one of five equally likely servers knows a login. What percentage of requests fail?
  reference_answer: Four of five lack the session.
  difficulty: 2
  format: numeric
  answer: 80
  tolerance: 0
  case_of: decision
- key: another-new-case
  concept: stateless-servers
  kind: check
  dimension: application
  prompt: Three servers store independent local sessions. A user signs in on one. How many other machines
    can serve this user after moving sessions to a reachable shared store?
  reference_answer: Both other machines can now access the record.
  difficulty: 3
  format: numeric
  answer: 2
  tolerance: 0
  case_of: new-case
- key: count
  concept: stateless-servers
  kind: end_check
  stage: recall
  dimension: recall
  prompt: A single shared session is read once on each of nine separate calls. Count session lookups.
  reference_answer: Each call reads once.
  difficulty: 2
  format: blanks
  typed: true
  text: Answer {{9}}
- key: reason
  concept: stateless-servers
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: Which test supports stateless handling?
  reference_answer: Only a change of worker tests the dependency.
  difficulty: 3
  format: choice
  options:
  - text: Repeat every call on A
    note: Only a change of worker tests the dependency.
  - text: Force the next call onto another worker
    correct: true
- key: elsewhere
  concept: stateless-servers
  kind: end_check
  stage: transfer
  dimension: application
  prompt: Three servers store independent local sessions. A user signs in on one. How many other machines
    can serve this user after moving sessions to a reachable shared store?
  reference_answer: Both other machines can now access the record.
  difficulty: 3
  format: numeric
  answer: 2
  tolerance: 0
- key: first
  concept: stateless-servers
  kind: end_check
  stage: apply
  dimension: application
  prompt: A login works only on the server that handled it. Where is the likely dependency?
  reference_answer: The same request succeeds or fails by destination.
  difficulty: 2
  format: choice
  options:
  - text: The public site name
    note: The same request succeeds or fails by destination.
  - text: Session state in local memory
    correct: true
- key: sequence
  concept: stateless-servers
  kind: end_check
  dimension: application
  format: order
  prompt: Put the reasoning in order, starting with the given data.
  items:
  - A stores the login in shared storage
  - Browser sends the session ID to B
  - B reads the same login
  reference_answer: A stores the login in shared storage → Browser sends the session ID to B → B reads the
    same login
  difficulty: 2
  stage: apply
---

## Stateless services {#prediction}
<!-- locator: Stateless services -->
<!-- concept: stateless-servers -->
<!-- short -->

<!-- figure: 1 -->

## The rule {#principle}
<!-- locator: The rule -->
<!-- concept: stateless-servers -->
<!-- short -->

A stateless handler needs no memory of a previous request on that machine. Keep durable sessions in a shared store and pass a session identifier with each call. Any healthy replacement can then continue the session.

### A closer look
<!-- figure: 3 -->

<!-- task: trace -->

### Follow the changes
<!-- figure: 2 -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: stateless-servers -->
<!-- short -->

**A login works only on the server that handled it. Where is the likely dependency?**

Test the proposed solution against the smallest example you can construct. Which step fails first?

<!-- task: repair -->

### Why the repair works
Save the cart by user in shared storage. A restart destroys local memory.

<!-- task: decision -->

<!-- task: new-case -->

### Take it with you
Only a change of worker tests the dependency.

**Check your result.** Eight workers share a session store. Three restart. How many surviving workers can read an existing session? 5. All five survivors can look up the same key.

## Stateless services {#read}
<!-- locator: Full text -->

**A login works only on the server that handled it. Where is the likely dependency?** The same request succeeds or fails by destination.

A stateless handler needs no memory of a previous request on that machine. Keep durable sessions in a shared store and pass a session identifier with each call. Any healthy replacement can then continue the session.

1. A stores the login in shared storage
2. Browser sends the session ID to B
3. B reads the same login

**Only one of five equally likely servers knows a login. What percentage of requests fail?** Four of five lack the session.

Save the cart by user in shared storage. A restart destroys local memory.

**Which test supports stateless handling?** Only a change of worker tests the dependency.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Google SRE book](https://sre.google/sre-book/table-of-contents/)
- [AWS Builders’ Library](https://aws.amazon.com/builders-library/)
