---
slug: systems-07-load-balancing-spread-the-requests
title: 'Load balancing: spread the requests'
objectives:
- A pool rotates requests evenly but one worker gets long exports. What can still differ?
- What breaks perfect rotation as a load guarantee?
concepts:
- load-balancing
exercises:
- key: trace
  concept: load-balancing
  kind: check
  dimension: application
  format: order
  prompt: Build the example in order. Start with the initial conditions, then make the change and find the
    result.
  items:
  - Send request 1 to A
  - Send request 2 to B
  - Return request 3 to A
  reference_answer: Send request 1 to A → Send request 2 to B → Return request 3 to A
  difficulty: 2
- key: measure
  concept: load-balancing
  kind: check
  dimension: application
  format: numeric
  prompt: Round robin starts at A across A, B, C. Of 11 calls how many reach A?
  answer: 4
  tolerance: 0
  reference_answer: A gets 1, 4, 7 and 10.
  difficulty: 2
- key: repair
  concept: load-balancing
  kind: check
  dimension: application
  prompt: Find the faulty line and replace it. Which change fixes the reasoning?
  reference_answer: Slow calls can pile up on one machine.
  difficulty: 2
  format: fix
  lines:
  - A load balancer selects a healthy backend for each request
  - Assume equal request counts imply equal busy time
  - Least connections favors a backend with fewer open connections when work duration varies
  wrong: 1
  fix: Compare active work and duration per server
  decoys:
  - Count only completed requests at the end of the day
  replies:
  - piece: Count only completed requests at the end of the day
    note: Slow calls can pile up on one machine.
- key: decision
  concept: load-balancing
  kind: check
  dimension: application
  prompt: What breaks perfect rotation as a load guarantee?
  reference_answer: Job cost matters alongside count.
  difficulty: 2
  format: blanks
  text: My decision is {{Some jobs take a hundred times longer}}.
  decoys:
  - All jobs cost the same
  replies:
  - piece: All jobs cost the same
    note: Job cost matters alongside count.
- key: new-case
  concept: load-balancing
  kind: check
  dimension: application
  prompt: A has 5 active connections and B has 2. Send two new ones to the least busy with no departures.
    How many on B now?
  reference_answer: B stays below five until both arrive.
  difficulty: 2
  format: numeric
  answer: 4
  tolerance: 0
- key: another-trace
  concept: load-balancing
  kind: check
  dimension: application
  prompt: A pool rotates requests evenly but one worker gets long exports. What can still differ?
  reference_answer: Equal counts need not mean equal work.
  difficulty: 2
  format: choice
  options:
  - text: Total assignments after complete rounds
    note: Equal counts need not mean equal work.
  - text: Number of active requests
    correct: true
  case_of: trace
- key: another-measure
  concept: load-balancing
  kind: check
  dimension: application
  prompt: Three servers receive 24 requests in full rounds. Calls per server?
  reference_answer: Each round sends one call to every server.
  difficulty: 2
  format: numeric
  answer: 8
  tolerance: 0
  case_of: measure
- key: another-repair
  concept: load-balancing
  kind: check
  dimension: application
  prompt: What breaks perfect rotation as a load guarantee?
  reference_answer: Job cost matters alongside count.
  difficulty: 2
  format: choice
  options:
  - text: Some jobs take a hundred times longer
    correct: true
  - text: All jobs cost the same
    note: Job cost matters alongside count.
  case_of: repair
- key: another-decision
  concept: load-balancing
  kind: check
  dimension: application
  prompt: Round robin starts at A across A, B, C. Of 11 calls how many reach A?
  reference_answer: A gets 1, 4, 7 and 10.
  difficulty: 2
  format: numeric
  answer: 4
  tolerance: 0
  case_of: decision
- key: another-new-case
  concept: load-balancing
  kind: check
  dimension: application
  prompt: A rotation sends 23 calls to four workers beginning at worker one. How many calls reach worker four?
  reference_answer: Worker four gets calls 4, 8, 12, 16 and 20.
  difficulty: 3
  format: numeric
  answer: 5
  tolerance: 0
  case_of: new-case
- key: count
  concept: load-balancing
  kind: end_check
  stage: recall
  dimension: recall
  prompt: Three servers receive 24 requests in full rounds. Calls per server?
  reference_answer: Each round sends one call to every server.
  difficulty: 2
  format: blanks
  typed: true
  text: Answer {{8}}
- key: reason
  concept: load-balancing
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: What breaks perfect rotation as a load guarantee?
  reference_answer: Job cost matters alongside count.
  difficulty: 3
  format: choice
  options:
  - text: Some jobs take a hundred times longer
    correct: true
  - text: All jobs cost the same
    note: Job cost matters alongside count.
- key: elsewhere
  concept: load-balancing
  kind: end_check
  stage: transfer
  dimension: application
  prompt: A rotation sends 23 calls to four workers beginning at worker one. How many calls reach worker four?
  reference_answer: Worker four gets calls 4, 8, 12, 16 and 20.
  difficulty: 3
  format: numeric
  answer: 5
  tolerance: 0
- key: first
  concept: load-balancing
  kind: end_check
  stage: apply
  dimension: application
  prompt: A pool rotates requests evenly but one worker gets long exports. What can still differ?
  reference_answer: Equal counts need not mean equal work.
  difficulty: 2
  format: choice
  options:
  - text: Total assignments after complete rounds
    note: Equal counts need not mean equal work.
  - text: Number of active requests
    correct: true
- key: sequence
  concept: load-balancing
  kind: end_check
  dimension: application
  format: order
  prompt: Put the reasoning in order, starting with the given data.
  items:
  - Send request 1 to A
  - Send request 2 to B
  - Return request 3 to A
  reference_answer: Send request 1 to A → Send request 2 to B → Return request 3 to A
  difficulty: 2
  stage: apply
---

## Load balancing: spread the requests {#prediction}
<!-- locator: Load balancing: spread the requests -->
<!-- concept: load-balancing -->
<!-- short -->

<!-- figure: 1 -->

## The rule {#principle}
<!-- locator: The rule -->
<!-- concept: load-balancing -->
<!-- short -->

A load balancer selects a healthy backend for each request. Round robin rotates through the pool. Least connections favors a backend with fewer open connections when work duration varies.

### A closer look
<!-- figure: 3 -->

<!-- task: trace -->

### Follow the changes
<!-- figure: 2 -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: load-balancing -->
<!-- short -->

**A pool rotates requests evenly but one worker gets long exports. What can still differ?**

Test the proposed solution against the smallest example you can construct. Which step fails first?

<!-- task: repair -->

### Why the repair works
Compare active work and duration per server. Slow calls can pile up on one machine.

<!-- task: decision -->

<!-- task: new-case -->

### Take it with you
Job cost matters alongside count.

**Check your result.** A has 5 active connections and B has 2. Send two new ones to the least busy with no departures. How many on B now? 4. B stays below five until both arrive.

## Load balancing: spread the requests {#read}
<!-- locator: Full text -->

**A pool rotates requests evenly but one worker gets long exports. What can still differ?** Equal counts need not mean equal work.

A load balancer selects a healthy backend for each request. Round robin rotates through the pool. Least connections favors a backend with fewer open connections when work duration varies.

1. Send request 1 to A
2. Send request 2 to B
3. Return request 3 to A

**Round robin starts at A across A, B, C. Of 11 calls how many reach A?** A gets 1, 4, 7 and 10.

Compare active work and duration per server. Slow calls can pile up on one machine.

**What breaks perfect rotation as a load guarantee?** Job cost matters alongside count.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Google SRE book](https://sre.google/sre-book/table-of-contents/)
- [AWS Builders’ Library](https://aws.amazon.com/builders-library/)
