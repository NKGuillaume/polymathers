---
slug: dm-13-rsa-locking-a-message
title: 'RSA: locking a message'
objectives:
- How does the public key lock a message?
- How does the secret key unlock it?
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
  - Take the message as a number
  - Raise it to the public exponent modulo n
  - Unlock with the secret exponent
  reference_answer: Take the message as a number then Raise it to the public exponent modulo n then Unlock with the secret exponent
  difficulty: 2
- key: measure
  concept: public-key-encryption
  kind: check
  dimension: application
  format: numeric
  prompt: "Public exponent 3, message 2, modulus 15. Locked value 2 cubed mod 15?"
  answer: 8
  tolerance: 0
  reference_answer: "8 modulo 15 is 8."
  difficulty: 2
- key: repair
  concept: public-key-encryption
  kind: check
  dimension: application
  prompt: Find the faulty line and replace it.
  reference_answer: "Lock with the public key"
  difficulty: 2
  format: fix
  lines:
  - "Lock with the secret key"
  - "Lock with the public key"
  - The rule still needs a check
  wrong: 0
  fix: "Lock with the public key"
  decoys:
  - "Publish the secret exponent"
  replies:
  - piece: "Publish the secret exponent"
    note: That is the claim that fails.
- key: decision
  concept: public-key-encryption
  kind: check
  dimension: application
  prompt: "Which key locks a message for one reader?"
  reference_answer: "the public key"
  difficulty: 2
  format: blanks
  text: "The answer is {{the public key}}."
  decoys:
  - "the secret key"
  replies:
  - piece: "the secret key"
    note: That is the claim that fails.
- key: new-case
  concept: public-key-encryption
  kind: check
  dimension: application
  format: numeric
  prompt: "2 to the 3 modulo 10?"
  answer: 8
  tolerance: 0
  reference_answer: "8 modulo 10 is 8."
  difficulty: 2
- key: another-trace
  concept: public-key-encryption
  kind: check
  dimension: application
  format: order
  case_of: trace
  prompt: Build the same steps on a smaller case.
  items:
  - Take the message as a number
  - Raise it to the public exponent modulo n
  - Unlock with the secret exponent
  reference_answer: Take the message as a number then Raise it to the public exponent modulo n then Unlock with the secret exponent
  difficulty: 2
- key: another-measure
  concept: public-key-encryption
  kind: check
  dimension: application
  format: numeric
  case_of: measure
  prompt: "Smaller case. Public exponent 3, message 2, modulus 15. Locked value 2 cubed mod 15?"
  answer: 8
  tolerance: 0
  reference_answer: "8 modulo 15 is 8."
  difficulty: 2
- key: another-repair
  concept: public-key-encryption
  kind: check
  dimension: application
  format: fix
  case_of: repair
  prompt: Repair the same claim on a smaller example.
  reference_answer: "Lock with the public key"
  difficulty: 2
  lines:
  - "Lock with the secret key"
  - "Lock with the public key"
  - The rule still needs a check
  wrong: 0
  fix: "Lock with the public key"
  decoys:
  - "Publish the secret exponent"
  replies:
  - piece: "Publish the secret exponent"
    note: That is the claim that fails.
- key: another-decision
  concept: public-key-encryption
  kind: check
  dimension: application
  format: blanks
  case_of: decision
  prompt: "Which key locks a message for one reader?"
  reference_answer: "the public key"
  difficulty: 2
  text: "The answer is {{the public key}}."
  decoys:
  - "the secret key"
  replies:
  - piece: "the secret key"
    note: That is the claim that fails.
- key: another-new-case
  concept: public-key-encryption
  kind: check
  dimension: application
  format: numeric
  case_of: new-case
  prompt: "2 to the 3 modulo 10?"
  answer: 8
  tolerance: 0
  reference_answer: "8 modulo 10 is 8."
  difficulty: 2
- key: end-apply
  concept: public-key-encryption
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: "End check. 2 to the 3 modulo 10?"
  answer: 8
  tolerance: 0
  reference_answer: "8 modulo 10 is 8."
  difficulty: 2
- key: end-distinguish
  concept: public-key-encryption
  kind: end_check
  stage: distinguish
  dimension: application
  format: choice
  prompt: "Which key unlocks a public-key lock?"
  options:
  - text: "The secret key"
    correct: true
  - text: "The public key again"
    note: That is the claim that fails.
  reference_answer: "The secret key"
  difficulty: 2
- key: end-transfer
  concept: public-key-encryption
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: "A fresh setting. 2 to the 3 modulo 10?"
  answer: 8
  tolerance: 0
  reference_answer: "8 modulo 10 is 8."
  difficulty: 2
---

## The claim {#prediction}
<!-- locator: The claim -->
<!-- concept: public-key-encryption -->
<!-- short -->

An AI locks a message with the secret key and says only the owner can read it. Who can unlock that?

## The rule {#principle}
<!-- locator: The rule -->
<!-- concept: public-key-encryption -->
<!-- short -->

Lock with the public key. Only the secret key unlocks it. Locking with the secret key is a signature, not a lock: anyone with the public key can open it.

### Follow the steps
<!-- task: trace -->

### Check a number
<!-- task: measure -->

## Find the weak step {#review}
<!-- locator: Find the weak step -->
<!-- concept: public-key-encryption -->
<!-- short -->

**An AI locks with the secret key. Which step fails?**

Test the claim against the smallest example you can construct. Which step fails first?

What would change your mind: a single counterexample, or a number the claim left out.

<!-- task: repair -->

## Read {#read}
<!-- locator: Read -->
<!-- concept: public-key-encryption -->

Lock with the public key. Only the secret key unlocks it. Locking with the secret key is a signature, not a lock: anyone with the public key can open it.

## Go deeper {#go-deeper}
<!-- locator: Go deeper -->
<!-- concept: public-key-encryption -->

When would this rule fail on a case the lesson did not show?
