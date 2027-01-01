---
slug: dsa-28-greedy-algorithms
title: Greedy algorithms
objectives:
- A driver can deliver only one order now. A nearby one can wait an hour. A distant one expires in ten minutes
  and needs nine minutes. Which choice avoids an immediate deadline risk?
- Which objective justifies earliest finish for unweighted interval scheduling?
concepts:
- greedy-algorithms
exercises:
- key: trace
  concept: greedy-algorithms
  kind: check
  dimension: application
  format: order
  prompt: Build the example in order. Start with the initial conditions, then make the change and find the
    result.
  items:
  - Try largest coins for 6 with 1, 3, 4
  - Take 4 then two ones
  - Compare with two threes
  reference_answer: Try largest coins for 6 with 1, 3, 4 → Take 4 then two ones → Compare with two threes
  difficulty: 2
- key: measure
  concept: greedy-algorithms
  kind: check
  dimension: application
  format: numeric
  prompt: The nearest delivery takes 3 minutes, then 9 more to the urgent one. Its deadline is minute 10.
    How many minutes late?
  answer: 2
  tolerance: 0
  reference_answer: Arrival at minute twelve misses by two.
  difficulty: 2
- key: repair
  concept: greedy-algorithms
  kind: check
  dimension: application
  prompt: Find the faulty line and replace it. Which change fixes the reasoning?
  reference_answer: One failure refutes an always claim.
  difficulty: 2
  format: fix
  lines:
  - A greedy method commits to the locally best move
  - Treat one successful day as proof of optimality
  - A single valid instance where another plan scores better disproves a universal guarantee
  wrong: 1
  fix: Look for an input on which the first choice blocks a better result
  decoys:
  - Prove the rule by testing one larger successful input
  replies:
  - piece: Prove the rule by testing one larger successful input
    note: One failure refutes an always claim.
- key: decision
  concept: greedy-algorithms
  kind: check
  dimension: application
  prompt: Which objective justifies earliest finish for unweighted interval scheduling?
  reference_answer: Exchanging the first event for an earlier finish preserves room for later events, but
    may sacrifice revenue.
  difficulty: 2
  format: blanks
  text: My decision is {{Maximize the number of nonoverlapping events}}.
  decoys:
  - Maximize revenue with unequal fees
  replies:
  - piece: Maximize revenue with unequal fees
    note: Exchanging the first event for an earlier finish preserves room for later events, but may sacrifice
      revenue.
- key: new-case
  concept: greedy-algorithms
  kind: check
  dimension: application
  prompt: A festival can book one 3-hour show or three consecutive 1-hour shows in the same slot. How many
    shows does longest-first lose if count matters?
  reference_answer: Three minus one is two.
  difficulty: 2
  format: numeric
  answer: 2
  tolerance: 0
- key: another-trace
  concept: greedy-algorithms
  kind: check
  dimension: application
  prompt: A driver can deliver only one order now. A nearby one can wait an hour. A distant one expires in
    ten minutes and needs nine minutes. Which choice avoids an immediate deadline risk?
  reference_answer: The urgent order has one minute of slack.
  difficulty: 2
  format: choice
  options:
  - text: The distant one
    correct: true
  - text: Always the nearest
    note: The urgent order has one minute of slack.
  case_of: trace
- key: another-measure
  concept: greedy-algorithms
  kind: check
  dimension: application
  prompt: Using coins 1, 4 and 5, pay 8 largest-first. How many coins?
  reference_answer: Five and three ones lose to two fours.
  difficulty: 2
  format: numeric
  answer: 4
  tolerance: 0
  case_of: measure
- key: another-repair
  concept: greedy-algorithms
  kind: check
  dimension: application
  prompt: Which objective justifies earliest finish for unweighted interval scheduling?
  reference_answer: Exchanging the first event for an earlier finish preserves room for later events, but
    may sacrifice revenue.
  difficulty: 2
  format: choice
  options:
  - text: Maximize the number of nonoverlapping events
    correct: true
  - text: Maximize revenue with unequal fees
    note: Exchanging the first event for an earlier finish preserves room for later events, but may sacrifice
      revenue.
  case_of: repair
- key: another-decision
  concept: greedy-algorithms
  kind: check
  dimension: application
  prompt: The nearest delivery takes 3 minutes, then 9 more to the urgent one. Its deadline is minute 10.
    How many minutes late?
  reference_answer: Arrival at minute twelve misses by two.
  difficulty: 2
  format: numeric
  answer: 2
  tolerance: 0
  case_of: decision
- key: another-new-case
  concept: greedy-algorithms
  kind: check
  dimension: application
  prompt: A dispenser has denominations 1, 5 and 7. For 10, how many more coins does largest-first use than
    the optimum?
  reference_answer: Seven plus three ones takes four. Two fives take two.
  difficulty: 3
  format: numeric
  answer: 2
  tolerance: 0
  case_of: new-case
- key: count
  concept: greedy-algorithms
  kind: end_check
  stage: recall
  dimension: recall
  prompt: Using coins 1, 4 and 5, pay 8 largest-first. How many coins?
  reference_answer: Five and three ones lose to two fours.
  difficulty: 2
  format: blanks
  typed: true
  text: Answer {{4}}
- key: reason
  concept: greedy-algorithms
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: Which objective justifies earliest finish for unweighted interval scheduling?
  reference_answer: Exchanging the first event for an earlier finish preserves room for later events, but
    may sacrifice revenue.
  difficulty: 3
  format: choice
  options:
  - text: Maximize the number of nonoverlapping events
    correct: true
  - text: Maximize revenue with unequal fees
    note: Exchanging the first event for an earlier finish preserves room for later events, but may sacrifice
      revenue.
- key: elsewhere
  concept: greedy-algorithms
  kind: end_check
  stage: transfer
  dimension: application
  prompt: A dispenser has denominations 1, 5 and 7. For 10, how many more coins does largest-first use than
    the optimum?
  reference_answer: Seven plus three ones takes four. Two fives take two.
  difficulty: 3
  format: numeric
  answer: 2
  tolerance: 0
- key: first
  concept: greedy-algorithms
  kind: end_check
  stage: apply
  dimension: application
  prompt: A driver can deliver only one order now. A nearby one can wait an hour. A distant one expires in
    ten minutes and needs nine minutes. Which choice avoids an immediate deadline risk?
  reference_answer: The urgent order has one minute of slack.
  difficulty: 2
  format: choice
  options:
  - text: The distant one
    correct: true
  - text: Always the nearest
    note: The urgent order has one minute of slack.
- key: sequence
  concept: greedy-algorithms
  kind: end_check
  dimension: application
  format: order
  prompt: Put the reasoning in order, starting with the given data.
  items:
  - Try largest coins for 6 with 1, 3, 4
  - Take 4 then two ones
  - Compare with two threes
  reference_answer: Try largest coins for 6 with 1, 3, 4 → Take 4 then two ones → Compare with two threes
  difficulty: 2
  stage: apply
- key: challenge
  concept: greedy-algorithms
  kind: check
  dimension: application
  difficulty: 3
  prompt: Disprove nearest-first for meeting both deadlines. Near is due at minute 30. Far is due at minute
    10. Sort each schedule by whether it is a counterexample.
  reference_answer: Only one case misses a deadline when a feasible alternative exists. Far first finishes
    at 9 and 18 while near first reaches far at 12.
  format: sort
  groups:
    Breaks the rule:
    - Near first arrives at 3 and 12. Far first arrives at 9 and 18.
    Does not disprove it:
    - Near first arrives at 3 and 9. Far first arrives at 6 and 12.
    - Near first arrives at 3 and 15. Far first arrives at 12 and 24.
- key: retry-challenge
  case_of: challenge
  concept: greedy-algorithms
  kind: check
  dimension: application
  difficulty: 3
  prompt: Far is due at minute 12. Taking a four-minute detour before a ten-minute trip makes you how many
    minutes late?
  reference_answer: The detour pushes arrival to minute fourteen.
  format: numeric
  answer: 2
  tolerance: 0
---

## Greedy algorithms {#prediction}
<!-- locator: Greedy algorithms -->
<!-- concept: greedy-algorithms -->
<!-- short -->

<!-- figure: 1 -->

## The rule {#principle}
<!-- locator: The rule -->
<!-- concept: greedy-algorithms -->
<!-- short -->

A greedy method commits to the locally best move. State the objective before trusting the rule. A single valid instance where another plan scores better disproves a universal guarantee.

### A closer look
<!-- figure: 3 -->

<!-- task: trace -->

### Follow the changes
<!-- figure: 2 -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: greedy-algorithms -->
<!-- short -->

**A driver can deliver only one order now. A nearby one can wait an hour. A distant one expires in ten minutes and needs nine minutes. Which choice avoids an immediate deadline risk?**

Test the proposed solution against the smallest example you can construct. Which step fails first?

<!-- task: repair -->

### Why the repair works
Look for an input on which the first choice blocks a better result. One failure refutes an always claim.

<!-- task: challenge -->

<!-- task: decision -->

<!-- task: new-case -->

### Take it with you
Exchanging the first event for an earlier finish preserves room for later events, but may sacrifice revenue.

**Check your result.** A festival can book one 3-hour show or three consecutive 1-hour shows in the same slot. How many shows does longest-first lose if count matters? 2. Three minus one is two.

## Greedy algorithms {#read}
<!-- locator: Full text -->

**A driver can deliver only one order now. A nearby one can wait an hour. A distant one expires in ten minutes and needs nine minutes. Which choice avoids an immediate deadline risk?** The urgent order has one minute of slack.

A greedy method commits to the locally best move. State the objective before trusting the rule. A single valid instance where another plan scores better disproves a universal guarantee.

1. Try largest coins for 6 with 1, 3, 4
2. Take 4 then two ones
3. Compare with two threes

**The nearest delivery takes 3 minutes, then 9 more to the urgent one. Its deadline is minute 10. How many minutes late?** Arrival at minute twelve misses by two.

Look for an input on which the first choice blocks a better result. One failure refutes an always claim.

**Which objective justifies earliest finish for unweighted interval scheduling?** Exchanging the first event for an earlier finish preserves room for later events, but may sacrifice revenue.

**Disprove nearest-first for meeting both deadlines. Near is due at minute 30. Far is due at minute 10. Sort each schedule by whether it is a counterexample.** Only one case misses a deadline when a feasible alternative exists. Far first finishes at 9 and 18 while near first reaches far at 12.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [MIT 6.006 lecture notes](https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/pages/lecture-notes/)
- [Open Data Structures](https://opendatastructures.org/ods-python/)
