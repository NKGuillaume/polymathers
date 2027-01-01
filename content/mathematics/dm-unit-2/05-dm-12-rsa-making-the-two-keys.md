---
slug: dm-12-rsa-making-the-two-keys
title: 'RSA: making the two keys'
objectives:
- What is public and what stays secret?
- Why does the secret key need two primes?
concepts:
- public-key-encryption
exercises:
- key: trace
  concept: public-key-encryption
  kind: check
  dimension: application
  format: order
  prompt: Build the steps in order.
  items:
  - Pick two primes
  - Publish the product and an exponent
  - Keep the primes secret
  reference_answer: Pick two primes then Publish the product and an exponent then Keep the primes secret
  difficulty: 2
- key: measure
  concept: public-key-encryption
  kind: check
  dimension: application
  format: numeric
  prompt: "Primes 3 and 5. What is the public product?"
  answer: 15
  tolerance: 0
  reference_answer: "3 times 5 is 15."
  difficulty: 2
- key: repair
  concept: public-key-encryption
  kind: check
  dimension: application
  prompt: Find the faulty line and replace it.
  reference_answer: "Keep the primes secret"
  difficulty: 2
  format: fix
  lines:
  - "Publish the primes"
  - "Keep the primes secret"
  - The rule still needs a check
  wrong: 0
  fix: "Keep the primes secret"
  decoys:
  - "Publish the secret key"
  replies:
  - piece: "Publish the secret key"
    note: That is the claim that fails.
- key: decision
  concept: public-key-encryption
  kind: check
  dimension: application
  prompt: "What must stay secret?"
  reference_answer: "the two primes"
  difficulty: 2
  format: blanks
  text: "The answer is {{the two primes}}."
  decoys:
  - "the product"
  replies:
  - piece: "the product"
    note: That is the claim that fails.
- key: new-case
  concept: public-key-encryption
  kind: check
  dimension: application
  format: numeric
  prompt: "Primes 5 and 7. Public product?"
  answer: 35
  tolerance: 0
  reference_answer: "5 times 7 is 35."
  difficulty: 2
- key: another-trace
  concept: public-key-encryption
  kind: check
  dimension: application
  format: order
  case_of: trace
  prompt: Build the same steps on a smaller case.
  items:
  - Pick two primes
  - Publish the product and an exponent
  - Keep the primes secret
  reference_answer: Pick two primes then Publish the product and an exponent then Keep the primes secret
  difficulty: 2
- key: another-measure
  concept: public-key-encryption
  kind: check
  dimension: application
  format: numeric
  case_of: measure
  prompt: "Smaller case. Primes 3 and 5. What is the public product?"
  answer: 15
  tolerance: 0
  reference_answer: "3 times 5 is 15."
  difficulty: 2
- key: another-repair
  concept: public-key-encryption
  kind: check
  dimension: application
  format: fix
  case_of: repair
  prompt: Repair the same claim on a smaller example.
  reference_answer: "Keep the primes secret"
  difficulty: 2
  lines:
  - "Publish the primes"
  - "Keep the primes secret"
  - The rule still needs a check
  wrong: 0
  fix: "Keep the primes secret"
  decoys:
  - "Publish the secret key"
  replies:
  - piece: "Publish the secret key"
    note: That is the claim that fails.
- key: another-decision
  concept: public-key-encryption
  kind: check
  dimension: application
  format: blanks
  case_of: decision
  prompt: "What must stay secret?"
  reference_answer: "the two primes"
  difficulty: 2
  text: "The answer is {{the two primes}}."
  decoys:
  - "the product"
  replies:
  - piece: "the product"
    note: That is the claim that fails.
- key: another-new-case
  concept: public-key-encryption
  kind: check
  dimension: application
  format: numeric
  case_of: new-case
  prompt: "Primes 5 and 7. Public product?"
  answer: 35
  tolerance: 0
  reference_answer: "5 times 7 is 35."
  difficulty: 2
- key: first
  concept: public-key-encryption
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: "End check. Primes 5 and 7. Public product?"
  answer: 35
  tolerance: 0
  reference_answer: "5 times 7 is 35."
  difficulty: 2
- key: reason
  concept: public-key-encryption
  kind: end_check
  stage: distinguish
  dimension: application
  format: choice
  prompt: "Which piece is safe to publish?"
  options:
  - text: "The product of the primes"
    correct: true
  - text: "The primes themselves"
    note: That is the claim that fails.
  reference_answer: "The product of the primes"
  difficulty: 2
- key: elsewhere
  concept: public-key-encryption
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: "A fresh setting. Primes 5 and 7. Public product?"
  answer: 35
  tolerance: 0
  reference_answer: "5 times 7 is 35."
  difficulty: 2
- key: count
  concept: public-key-encryption
  kind: end_check
  stage: recall
  dimension: recall
  prompt: "Primes 3 and 5. What is the public product?"
  reference_answer: See the rule.
  difficulty: 2
  format: blanks
  typed: true
  text: "Answer {{15}}"
- key: sequence
  concept: public-key-encryption
  kind: end_check
  dimension: application
  format: order
  prompt: Put the reasoning in order, starting with the given data.
  items:
  - Pick two primes
  - Publish the product and an exponent
  - Keep the primes secret
  reference_answer: Follow the steps in order.
  difficulty: 2
  stage: apply
---
## RSA: making the two keys {#prediction}
<!-- locator: RSA: making the two keys -->
<!-- concept: public-key-encryption -->
<!-- short -->

An AI publishes both primes. What can anyone then compute?

### Try it
An AI publishes both primes. What can anyone then compute?

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: public-key-encryption -->
<!-- short -->

Pick two primes, publish their product and an exponent, keep the primes. The secret key is built from the primes. Publishing them lets anyone build the secret key.

### A closer look
<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: public-key-encryption -->
<!-- short -->

**An AI publishes the primes with the product. Which step fails?**

Test the claim against the smallest example you can construct. Which step fails first?

What would change your mind: a single counterexample, or a number the claim left out.

<!-- task: repair -->

### Why the repair works
Pick two primes, publish their product and an exponent, keep the primes. The secret key is built from the primes. Publishing them lets anyone build the secret key.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
When would this rule fail on a case the lesson did not show?

## RSA: making the two keys {#read}
<!-- locator: Full text -->

**An AI publishes both primes. What can anyone then compute?** Pick two primes, publish their product and an exponent, keep the primes. The secret key is built from the primes. Publishing them lets anyone build the secret key.

An AI publishes the primes with the product. Which step fails?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?
