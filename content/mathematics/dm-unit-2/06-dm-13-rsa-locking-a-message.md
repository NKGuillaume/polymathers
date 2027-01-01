---
slug: dm-13-rsa-locking-a-message
title: RSA locking a message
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
  prompt: Build the example in order. Start with the given data, then make the change and find the result.
  items:
  - Take the message as a number
  - Raise it to the public exponent modulo n
  - Unlock with the secret exponent
  reference_answer: Take the message as a number → Raise it to the public exponent modulo n → Unlock with the secret exponent
  difficulty: 2
- key: measure
  concept: public-key-encryption
  kind: check
  dimension: application
  format: numeric
  prompt: "Public exponent 3, message 2, modulus 15. Locked value?"
  answer: 8
  tolerance: 0
  reference_answer: "2 cubed is 8."
  difficulty: 2
- key: repair
  concept: public-key-encryption
  kind: check
  dimension: application
  prompt: Find the faulty line and replace it. Which change fixes the reasoning?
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
    note: "An AI locks with the secret key. Which step fails?"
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
    note: "An AI locks with the secret key. Which step fails?"
- key: new-case
  concept: public-key-encryption
  kind: check
  dimension: application
  format: numeric
  prompt: "What is 2 to the 3 modulo 10?"
  answer: 8
  tolerance: 0
  reference_answer: "8 modulo 10 is 8."
  difficulty: 2
- key: another-trace
  concept: public-key-encryption
  kind: check
  dimension: application
  format: choice
  case_of: trace
  prompt: "A depot must read the Sunday roster and nobody else should. Which key wraps the roster?"
  reference_answer: "The depot public key"
  difficulty: 2
  options:
  - text: "The depot public key"
    correct: true
  - text: "The depot secret key"
    note: "An AI locks with the secret key. Which step fails?"
- key: another-measure
  concept: public-key-encryption
  kind: check
  dimension: application
  format: numeric
  case_of: measure
  prompt: "Smaller case. Public exponent 3, message 2, modulus 15. Locked value?"
  answer: 8
  tolerance: 0
  reference_answer: "2 cubed is 8."
  difficulty: 2
- key: another-repair
  concept: public-key-encryption
  kind: check
  dimension: application
  format: numeric
  case_of: repair
  prompt: "A repaired count. What is 2 to the 3 modulo 10?"
  answer: 8
  tolerance: 0
  reference_answer: "8 modulo 10 is 8."
  difficulty: 2
- key: another-decision
  concept: public-key-encryption
  kind: check
  dimension: application
  format: numeric
  case_of: decision
  prompt: "Apply the decision. What is 2 to the 3 modulo 10?"
  answer: 8
  tolerance: 0
  reference_answer: "8 modulo 10 is 8."
  difficulty: 2
- key: another-new-case
  concept: public-key-encryption
  kind: check
  dimension: application
  format: numeric
  case_of: new-case
  prompt: "What is 2 to the 3 modulo 10?"
  answer: 8
  tolerance: 0
  reference_answer: "8 modulo 10 is 8."
  difficulty: 2
- key: count
  concept: public-key-encryption
  kind: end_check
  stage: recall
  dimension: recall
  prompt: "Public exponent 3, message 2, modulus 15. Locked value?"
  reference_answer: "2 cubed is 8."
  difficulty: 2
  format: blanks
  typed: true
  text: "Answer {{8}}"
- key: reason
  concept: public-key-encryption
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: "Which key unlocks a public-key lock?"
  reference_answer: "The public key locks. The secret key unlocks."
  difficulty: 2
  format: choice
  options:
  - text: "The secret key"
    correct: true
  - text: "The public key again"
    note: "The public key locks. The secret key unlocks."
- key: elsewhere
  concept: public-key-encryption
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: "A fresh setting. What is 2 to the 3 modulo 10?"
  answer: 8
  tolerance: 0
  reference_answer: "8 modulo 10 is 8."
  difficulty: 2
- key: first
  concept: public-key-encryption
  kind: end_check
  stage: apply
  dimension: application
  prompt: "You want only Ana to read a note. Which of Ana's keys do you use to lock it?"
  reference_answer: "Locking with the secret key lets anyone with the public key open it."
  difficulty: 2
  format: choice
  options:
  - text: "Ana public key"
    correct: true
  - text: "Ana secret key"
    note: "Locking with the secret key lets anyone with the public key open it."
- key: sequence
  concept: public-key-encryption
  kind: end_check
  dimension: application
  format: order
  prompt: Put the reasoning in order, starting with the given data.
  items:
  - Take the message as a number
  - Raise it to the public exponent modulo n
  - Unlock with the secret exponent
  reference_answer: Take the message as a number → Raise it to the public exponent modulo n → Unlock with the secret exponent
  difficulty: 2
  stage: apply
---

## RSA locking a message {#prediction}
<!-- locator: RSA locking a message -->
<!-- concept: public-key-encryption -->
<!-- short -->

An AI locks a message with the secret key and says only the owner can read it. Who can unlock that?

### Try it
An AI locks a message with the secret key and says only the owner can read it. Who can unlock that?

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: public-key-encryption -->
<!-- short -->

Lock with the public key. Only the secret key unlocks it. Locking with the secret key is a signature, not a lock.

### A closer look
<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: public-key-encryption -->
<!-- short -->

**An AI locks with the secret key. Which step fails?**

Test the claim against the smallest example you can construct. Which step fails first?

What would change your mind: a single counterexample, or a number the claim left out.

<!-- task: repair -->

### Why the repair works
Lock with the public key. The secret key is the unlock, not the lock.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
Who can open a message that was locked with the secret key?

## RSA locking a message {#read}
<!-- locator: Full text -->

**An AI locks a message with the secret key and says only the owner can read it. Who can unlock that?** Lock with the public key. Only the secret key unlocks it. Locking with the secret key is a signature, not a lock.

1. Take the message as a number
2. Raise it to the public exponent modulo n
3. Unlock with the secret exponent

**Public exponent 3, message 2, modulus 15. Locked value?** 2 cubed is 8.

Lock with the public key. The secret key is the unlock, not the lock.

**Which key locks a message for one reader?** the public key

### Compare the outcomes
Locking with the secret key is a signature. Anyone with the public key can open it.

**Watch for this mistake.** An AI locks with the secret key. Which step fails?

**Think back.** Who can open a message that was locked with the secret key?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?
