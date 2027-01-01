---
slug: net-08-tcp-udp
title: TCP and UDP
objectives:
- Which one resends?
- Which one does not wait?
concepts:
- net-tcp-udp
exercises:
- key: trace
  concept: net-tcp-udp
  kind: check
  dimension: application
  format: order
  prompt: Build the example in order. Start with the given data, then make the change and find the result.
  items:
  - Name what a loss does
  - Name the order promise
  - Pick
  reference_answer: Name what a loss does → Name the order promise → Pick
  difficulty: 2
- key: measure
  concept: net-tcp-udp
  kind: check
  dimension: application
  format: numeric
  prompt: "A UDP packet is lost. Does it get resent? Answer 0 for no."
  answer: 0
  tolerance: 0
  reference_answer: "UDP does not resend."
  difficulty: 2
- key: repair
  concept: net-tcp-udp
  kind: check
  dimension: application
  prompt: Find the faulty line and replace it. Which change fixes the reasoning?
  reference_answer: "TCP resends, UDP does not"
  difficulty: 2
  format: fix
  lines:
  - "They are the same"
  - "TCP resends, UDP does not"
  - The rule still needs a check
  wrong: 0
  fix: "TCP resends, UDP does not"
  decoys:
  - "UDP delivers in order"
  replies:
  - piece: "UDP delivers in order"
    note: "An AI says they are the same. Which step fails?"
- key: decision
  concept: net-tcp-udp
  kind: check
  dimension: application
  prompt: "Which resends?"
  reference_answer: "TCP"
  difficulty: 2
  format: blanks
  text: "The answer is {{TCP}}."
  decoys:
  - "UDP"
  replies:
  - piece: "UDP"
    note: "An AI says they are the same. Which step fails?"
- key: new-case
  concept: net-tcp-udp
  kind: check
  dimension: application
  format: numeric
  prompt: "A TCP segment is lost. Does it get resent? Answer 1 for yes."
  answer: 1
  tolerance: 0
  reference_answer: "TCP resends."
  difficulty: 2
- key: another-trace
  concept: net-tcp-udp
  kind: check
  dimension: application
  format: choice
  case_of: trace
  prompt: "A live game wants the newest position, not a perfect history. Which fits?"
  reference_answer: "UDP"
  difficulty: 2
  options:
  - text: "UDP"
    correct: true
  - text: "TCP"
    note: "An AI says they are the same. Which step fails?"
- key: another-measure
  concept: net-tcp-udp
  kind: check
  dimension: application
  format: numeric
  case_of: measure
  prompt: "Smaller case. A UDP packet is lost. Does it get resent? Answer 0 for no."
  answer: 0
  tolerance: 0
  reference_answer: "UDP does not resend."
  difficulty: 2
- key: another-repair
  concept: net-tcp-udp
  kind: check
  dimension: application
  format: numeric
  case_of: repair
  prompt: "A repaired count. A TCP segment is lost. Does it get resent? Answer 1 for yes."
  answer: 1
  tolerance: 0
  reference_answer: "TCP resends."
  difficulty: 2
- key: another-decision
  concept: net-tcp-udp
  kind: check
  dimension: application
  format: numeric
  case_of: decision
  prompt: "Apply the decision. A TCP segment is lost. Does it get resent? Answer 1 for yes."
  answer: 1
  tolerance: 0
  reference_answer: "TCP resends."
  difficulty: 2
- key: another-new-case
  concept: net-tcp-udp
  kind: check
  dimension: application
  format: numeric
  case_of: new-case
  prompt: "A TCP segment is lost. Does it get resent? Answer 1 for yes."
  answer: 1
  tolerance: 0
  reference_answer: "TCP resends."
  difficulty: 2
- key: count
  concept: net-tcp-udp
  kind: end_check
  stage: recall
  dimension: recall
  prompt: "Does UDP resend? 0 for no."
  reference_answer: "UDP does not resend."
  difficulty: 2
  format: blanks
  typed: true
  text: "Answer {{0}}"
- key: reason
  concept: net-tcp-udp
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: "Which delivers in order?"
  reference_answer: "TCP waits and reorders."
  difficulty: 2
  format: choice
  options:
  - text: "TCP"
    correct: true
  - text: "UDP"
    note: "TCP waits and reorders."
- key: elsewhere
  concept: net-tcp-udp
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: "A fresh setting. A TCP segment is lost. Does it get resent? Answer 1 for yes."
  answer: 1
  tolerance: 0
  reference_answer: "TCP resends."
  difficulty: 2
- key: first
  concept: net-tcp-udp
  kind: end_check
  stage: apply
  dimension: application
  prompt: "A file must arrive whole. Which fits?"
  reference_answer: "TCP resends the missing piece."
  difficulty: 2
  format: choice
  options:
  - text: "TCP"
    correct: true
  - text: "UDP"
    note: "TCP resends the missing piece."
- key: sequence
  concept: net-tcp-udp
  kind: end_check
  dimension: application
  format: order
  prompt: Put the reasoning in order, starting with the given data.
  items:
  - Name what a loss does
  - Name the order promise
  - Pick
  reference_answer: Name what a loss does → Name the order promise → Pick
  difficulty: 2
  stage: apply
---

## TCP and UDP {#prediction}
<!-- locator: TCP and UDP -->
<!-- concept: net-tcp-udp -->
<!-- short -->

An AI says TCP and UDP are the same. What does each do with a lost packet?

### Try it
An AI says TCP and UDP are the same. What does each do with a lost packet?

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: net-tcp-udp -->
<!-- short -->

TCP delivers in order and resends. UDP sends and does not wait. A lost UDP packet is gone.

### A closer look
<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: net-tcp-udp -->
<!-- short -->

**An AI says they are the same. Which step fails?**

Test the claim against the smallest example you can construct. Which step fails first?

What would change your mind: a single counterexample, or a number the claim left out.

<!-- task: repair -->

### Why the repair works
TCP resends. UDP does not.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
Which would you pick for a live game, and which for a file?

## TCP and UDP {#read}
<!-- locator: Full text -->

**An AI says TCP and UDP are the same. What does each do with a lost packet?** TCP delivers in order and resends. UDP sends and does not wait. A lost UDP packet is gone.

1. Name what a loss does
2. Name the order promise
3. Pick

**A UDP packet is lost. Does it get resent? Answer 0 for no.** UDP does not resend.

TCP resends. UDP does not.

**Which resends?** TCP

### Compare the outcomes
Same was the mistake. One resends. One does not.

**Watch for this mistake.** An AI says they are the same. Which step fails?

**Think back.** Which would you pick for a live game, and which for a file?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?
