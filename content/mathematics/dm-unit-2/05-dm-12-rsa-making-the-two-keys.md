---
slug: dm-12-rsa-making-the-two-keys
title: RSA making the two keys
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
  prompt: Build the example in order. Start with the given data, then make the change and find the result.
  items:
  - Pick two primes
  - Publish the product and an exponent
  - Keep the primes secret
  reference_answer: Pick two primes → Publish the product and an exponent → Keep the primes secret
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
  prompt: Find the faulty line and replace it. Which change fixes the reasoning?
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
    note: "An AI publishes the primes with the product. Which step fails?"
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
    note: "An AI publishes the primes with the product. Which step fails?"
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
  format: choice
  case_of: trace
  prompt: "A depot publishes a product of two primes. Which piece is safe to publish?"
  reference_answer: "The product of the primes"
  difficulty: 2
  options:
  - text: "The product of the primes"
    correct: true
  - text: "The primes themselves"
    note: "An AI publishes the primes with the product. Which step fails?"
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
  format: numeric
  case_of: repair
  prompt: "A repaired count. Primes 5 and 7. Public product?"
  answer: 35
  tolerance: 0
  reference_answer: "5 times 7 is 35."
  difficulty: 2
- key: another-decision
  concept: public-key-encryption
  kind: check
  dimension: application
  format: numeric
  case_of: decision
  prompt: "Apply the decision. Primes 5 and 7. Public product?"
  answer: 35
  tolerance: 0
  reference_answer: "5 times 7 is 35."
  difficulty: 2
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
- key: count
  concept: public-key-encryption
  kind: end_check
  stage: recall
  dimension: recall
  prompt: "Primes 3 and 5. What is the public product?"
  reference_answer: "3 times 5 is 15."
  difficulty: 2
  format: blanks
  typed: true
  text: "Answer {{15}}"
- key: reason
  concept: public-key-encryption
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: "Which piece is safe to publish?"
  reference_answer: "The primes build the secret key."
  difficulty: 2
  format: choice
  options:
  - text: "The product of the primes"
    correct: true
  - text: "The primes themselves"
    note: "The primes build the secret key."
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
- key: first
  concept: public-key-encryption
  kind: end_check
  stage: apply
  dimension: application
  prompt: "Primes are 11 and 13. What number can go on the public card?"
  reference_answer: "The product is public. Either prime is not."
  difficulty: 2
  format: choice
  options:
  - text: "143"
    correct: true
  - text: "11"
    note: "The product is public. Either prime is not."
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
  reference_answer: Pick two primes → Publish the product and an exponent → Keep the primes secret
  difficulty: 2
  stage: apply
---

## RSA making the two keys {#prediction}
<!-- locator: RSA making the two keys -->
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
Keep the primes secret. The product is safe to publish.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
What could you publish without letting a stranger build the secret key?

## RSA making the two keys {#read}
<!-- locator: Full text -->

**An AI publishes both primes. What can anyone then compute?** Pick two primes, publish their product and an exponent, keep the primes. The secret key is built from the primes. Publishing them lets anyone build the secret key.

1. Pick two primes
2. Publish the product and an exponent
3. Keep the primes secret

**Primes 3 and 5. What is the public product?** 3 times 5 is 15.

Keep the primes secret. The product is safe to publish.

**What must stay secret?** the two primes

### Compare the outcomes
Publishing 3 and 5 lets anyone build the secret key. Publishing 15 does not.

**Watch for this mistake.** An AI publishes the primes with the product. Which step fails?

**Think back.** What could you publish without letting a stranger build the secret key?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?
