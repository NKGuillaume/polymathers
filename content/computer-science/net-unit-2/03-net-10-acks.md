---
slug: net-10-acks
title: Acknowledgments and resending
objectives:
- What does an acknowledgment mean?
- What does silence mean?
concepts:
- net-ack
exercises:
- key: trace
  concept: net-ack
  kind: check
  dimension: application
  format: order
  prompt: Build the example in order. Start with the given data, then make the change and find the result.
  items:
  - Send
  - Wait for the acknowledgment
  - Resend if none comes
  reference_answer: Send → Wait for the acknowledgment → Resend if none comes
  difficulty: 2
- key: measure
  concept: net-ack
  kind: check
  dimension: application
  format: numeric
  prompt: "No acknowledgment. Do you resend? Answer 1 for yes."
  answer: 1
  tolerance: 0
  reference_answer: "Silence means resend."
  difficulty: 2
- key: repair
  concept: net-ack
  kind: check
  dimension: application
  prompt: Find the faulty line and replace it. Which change fixes the reasoning?
  reference_answer: "No acknowledgment means resend"
  difficulty: 2
  format: fix
  lines:
  - "Sent means arrived"
  - "No acknowledgment means resend"
  - The rule still needs a check
  wrong: 0
  fix: "No acknowledgment means resend"
  decoys:
  - "An acknowledgment is optional"
  replies:
  - piece: "An acknowledgment is optional"
    note: "An AI treats sent as arrived. Which step fails?"
- key: decision
  concept: net-ack
  kind: check
  dimension: application
  prompt: "What does an acknowledgment say?"
  reference_answer: "it arrived"
  difficulty: 2
  format: blanks
  text: "The answer is {{it arrived}}."
  decoys:
  - "it was sent"
  replies:
  - piece: "it was sent"
    note: "An AI treats sent as arrived. Which step fails?"
- key: new-case
  concept: net-ack
  kind: check
  dimension: application
  format: numeric
  prompt: "An acknowledgment arrives. Do you resend? Answer 0 for no."
  answer: 0
  tolerance: 0
  reference_answer: "It arrived."
  difficulty: 2
- key: another-trace
  concept: net-ack
  kind: check
  dimension: application
  format: choice
  case_of: trace
  prompt: "A page freezes halfway and no acknowledgment comes back. What should happen?"
  reference_answer: "Resend"
  difficulty: 2
  options:
  - text: "Resend"
    correct: true
  - text: "Assume it arrived"
    note: "An AI treats sent as arrived. Which step fails?"
- key: another-measure
  concept: net-ack
  kind: check
  dimension: application
  format: numeric
  case_of: measure
  prompt: "Smaller case. No acknowledgment. Do you resend? Answer 1 for yes."
  answer: 1
  tolerance: 0
  reference_answer: "Silence means resend."
  difficulty: 2
- key: another-repair
  concept: net-ack
  kind: check
  dimension: application
  format: numeric
  case_of: repair
  prompt: "A repaired count. An acknowledgment arrives. Do you resend? Answer 0 for no."
  answer: 0
  tolerance: 0
  reference_answer: "It arrived."
  difficulty: 2
- key: another-decision
  concept: net-ack
  kind: check
  dimension: application
  format: numeric
  case_of: decision
  prompt: "Apply the decision. An acknowledgment arrives. Do you resend? Answer 0 for no."
  answer: 0
  tolerance: 0
  reference_answer: "It arrived."
  difficulty: 2
- key: another-new-case
  concept: net-ack
  kind: check
  dimension: application
  format: numeric
  case_of: new-case
  prompt: "An acknowledgment arrives. Do you resend? Answer 0 for no."
  answer: 0
  tolerance: 0
  reference_answer: "It arrived."
  difficulty: 2
- key: count
  concept: net-ack
  kind: end_check
  stage: recall
  dimension: recall
  prompt: "No acknowledgment. Resend? 1 for yes."
  reference_answer: "Silence means resend."
  difficulty: 2
  format: blanks
  typed: true
  text: "Answer {{1}}"
- key: reason
  concept: net-ack
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: "Which proves arrival?"
  reference_answer: "Sent is not arrived."
  difficulty: 2
  format: choice
  options:
  - text: "An acknowledgment"
    correct: true
  - text: "The send"
    note: "Sent is not arrived."
- key: elsewhere
  concept: net-ack
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: "A fresh setting. An acknowledgment arrives. Do you resend? Answer 0 for no."
  answer: 0
  tolerance: 0
  reference_answer: "It arrived."
  difficulty: 2
- key: first
  concept: net-ack
  kind: end_check
  stage: apply
  dimension: application
  prompt: "Three segments, one acknowledgment. How many are confirmed?"
  reference_answer: "One ack, one segment."
  difficulty: 2
  format: choice
  options:
  - text: "1"
    correct: true
  - text: "3"
    note: "One ack, one segment."
- key: sequence
  concept: net-ack
  kind: end_check
  dimension: application
  format: order
  prompt: Put the reasoning in order, starting with the given data.
  items:
  - Send
  - Wait for the acknowledgment
  - Resend if none comes
  reference_answer: Send → Wait for the acknowledgment → Resend if none comes
  difficulty: 2
  stage: apply
---

## Acknowledgments and resending {#prediction}
<!-- locator: Acknowledgments and resending -->
<!-- concept: net-ack -->
<!-- short -->

An AI says a sent packet has arrived. What would prove it?

### Try it
An AI says a sent packet has arrived. What would prove it?

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: net-ack -->
<!-- short -->

An acknowledgment says a segment arrived. No acknowledgment means send it again.

### A closer look
<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: net-ack -->
<!-- short -->

**An AI treats sent as arrived. Which step fails?**

Test the claim against the smallest example you can construct. Which step fails first?

What would change your mind: a single counterexample, or a number the claim left out.

<!-- task: repair -->

### Why the repair works
Silence is not arrival. Resend.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
How many times do you resend before you give up?

## Acknowledgments and resending {#read}
<!-- locator: Full text -->

**An AI says a sent packet has arrived. What would prove it?** An acknowledgment says a segment arrived. No acknowledgment means send it again.

1. Send
2. Wait for the acknowledgment
3. Resend if none comes

**No acknowledgment. Do you resend? Answer 1 for yes.** Silence means resend.

Silence is not arrival. Resend.

**What does an acknowledgment say?** it arrived

### Compare the outcomes
Sent is not arrived. The acknowledgment is the proof.

**Watch for this mistake.** An AI treats sent as arrived. Which step fails?

**Think back.** How many times do you resend before you give up?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?
