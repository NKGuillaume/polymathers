---
slug: net-19-tls
title: TLS encryption
objectives:
- What does TLS hide?
- Who can still see the endpoints?
concepts:
- net-tls
exercises:
- key: trace
  concept: net-tls
  kind: check
  dimension: application
  format: order
  prompt: Build the example in order. Start with the given data, then make the change and find the result.
  items:
  - Agree on keys
  - Encrypt the bytes
  - The endpoints stay visible
  reference_answer: Agree on keys → Encrypt the bytes → The endpoints stay visible
  difficulty: 2
- key: measure
  concept: net-tls
  kind: check
  dimension: application
  format: numeric
  prompt: "A listener reads the bytes. Can they? Answer 0 for no."
  answer: 0
  tolerance: 0
  reference_answer: "The bytes are hidden."
  difficulty: 2
- key: repair
  concept: net-tls
  kind: check
  dimension: application
  prompt: Find the faulty line and replace it. Which change fixes the reasoning?
  reference_answer: "TLS hides the bytes"
  difficulty: 2
  format: fix
  lines:
  - "TLS hides everything"
  - "TLS hides the bytes"
  - The rule still needs a check
  wrong: 0
  fix: "TLS hides the bytes"
  decoys:
  - "TLS hides the endpoints"
  replies:
  - piece: "TLS hides the endpoints"
    note: "An AI says TLS hides everything. Which step fails?"
- key: decision
  concept: net-tls
  kind: check
  dimension: application
  prompt: "What does TLS hide?"
  reference_answer: "the bytes"
  difficulty: 2
  format: blanks
  text: "The answer is {{the bytes}}."
  decoys:
  - "who you talked to"
  replies:
  - piece: "who you talked to"
    note: "An AI says TLS hides everything. Which step fails?"
- key: new-case
  concept: net-tls
  kind: check
  dimension: application
  format: numeric
  prompt: "Can a listener see the endpoints? Answer 1 for yes."
  answer: 1
  tolerance: 0
  reference_answer: "The endpoints stay visible."
  difficulty: 2
- key: another-trace
  concept: net-tls
  kind: check
  dimension: application
  format: choice
  case_of: trace
  prompt: "A bank page is loaded over TLS. What can a cafe listener read?"
  reference_answer: "Nothing of the page"
  difficulty: 2
  options:
  - text: "Nothing of the page"
    correct: true
  - text: "The account number"
    note: "An AI says TLS hides everything. Which step fails?"
- key: another-measure
  concept: net-tls
  kind: check
  dimension: application
  format: numeric
  case_of: measure
  prompt: "Smaller case. A listener reads the bytes. Can they? Answer 0 for no."
  answer: 0
  tolerance: 0
  reference_answer: "The bytes are hidden."
  difficulty: 2
- key: another-repair
  concept: net-tls
  kind: check
  dimension: application
  format: numeric
  case_of: repair
  prompt: "A repaired count. Can a listener see the endpoints? Answer 1 for yes."
  answer: 1
  tolerance: 0
  reference_answer: "The endpoints stay visible."
  difficulty: 2
- key: another-decision
  concept: net-tls
  kind: check
  dimension: application
  format: numeric
  case_of: decision
  prompt: "Apply the decision. Can a listener see the endpoints? Answer 1 for yes."
  answer: 1
  tolerance: 0
  reference_answer: "The endpoints stay visible."
  difficulty: 2
- key: another-new-case
  concept: net-tls
  kind: check
  dimension: application
  format: numeric
  case_of: new-case
  prompt: "Can a listener see the endpoints? Answer 1 for yes."
  answer: 1
  tolerance: 0
  reference_answer: "The endpoints stay visible."
  difficulty: 2
- key: count
  concept: net-tls
  kind: end_check
  stage: recall
  dimension: recall
  prompt: "Can a listener read the bytes? 0 for no."
  reference_answer: "The bytes are hidden."
  difficulty: 2
  format: blanks
  typed: true
  text: "Answer {{0}}"
- key: reason
  concept: net-tls
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: "Which stays visible?"
  reference_answer: "The bytes are hidden."
  difficulty: 2
  format: choice
  options:
  - text: "The endpoints"
    correct: true
  - text: "The page text"
    note: "The bytes are hidden."
- key: elsewhere
  concept: net-tls
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: "A fresh setting. Can a listener see the endpoints? Answer 1 for yes."
  answer: 1
  tolerance: 0
  reference_answer: "The endpoints stay visible."
  difficulty: 2
- key: first
  concept: net-tls
  kind: end_check
  stage: apply
  dimension: application
  prompt: "You turn TLS off. What can a listener read?"
  reference_answer: "No TLS, no hiding."
  difficulty: 2
  format: choice
  options:
  - text: "The bytes"
    correct: true
  - text: "Nothing"
    note: "No TLS, no hiding."
- key: sequence
  concept: net-tls
  kind: end_check
  dimension: application
  format: order
  prompt: Put the reasoning in order, starting with the given data.
  items:
  - Agree on keys
  - Encrypt the bytes
  - The endpoints stay visible
  reference_answer: Agree on keys → Encrypt the bytes → The endpoints stay visible
  difficulty: 2
  stage: apply
---

## TLS encryption {#prediction}
<!-- locator: TLS encryption -->
<!-- concept: net-tls -->
<!-- short -->

An AI says TLS hides everything, including who you talked to. What does it hide?

### Try it
An AI says TLS hides everything, including who you talked to. What does it hide?

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: net-tls -->
<!-- short -->

TLS hides the bytes in transit so a listener cannot read them. The endpoints are still visible.

### A closer look
<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: net-tls -->
<!-- short -->

**An AI says TLS hides everything. Which step fails?**

Test the claim against the smallest example you can construct. Which step fails first?

What would change your mind: a single counterexample, or a number the claim left out.

<!-- task: repair -->

### Why the repair works
The bytes, not the endpoints.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
What can a listener still see?

## TLS encryption {#read}
<!-- locator: Full text -->

**An AI says TLS hides everything, including who you talked to. What does it hide?** TLS hides the bytes in transit so a listener cannot read them. The endpoints are still visible.

1. Agree on keys
2. Encrypt the bytes
3. The endpoints stay visible

**A listener reads the bytes. Can they? Answer 0 for no.** The bytes are hidden.

The bytes, not the endpoints.

**What does TLS hide?** the bytes

### Compare the outcomes
Everything was too much. The bytes are hidden. Who you talked to is not.

**Watch for this mistake.** An AI says TLS hides everything. Which step fails?

**Think back.** What can a listener still see?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?
