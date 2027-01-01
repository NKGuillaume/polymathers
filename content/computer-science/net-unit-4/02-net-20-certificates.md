---
slug: net-20-certificates
title: Certificates
objectives:
- What does a certificate say?
- Who signed it?
concepts:
- net-certs
exercises:
- key: trace
  concept: net-certs
  kind: check
  dimension: application
  format: order
  prompt: Build the example in order. Start with the given data, then make the change and find the result.
  items:
  - Read who it names
  - Check who signed it
  - Trust it only if you trust the signer
  reference_answer: Read who it names → Check who signed it → Trust it only if you trust the signer
  difficulty: 2
- key: measure
  concept: net-certs
  kind: check
  dimension: application
  format: numeric
  prompt: "A certificate names the site and is signed by someone you trust. Do you trust the name? Answer 1 for yes."
  answer: 1
  tolerance: 0
  reference_answer: "Trusted signer."
  difficulty: 2
- key: repair
  concept: net-certs
  kind: check
  dimension: application
  prompt: Find the faulty line and replace it. Which change fixes the reasoning?
  reference_answer: "A certificate says who owns the name"
  difficulty: 2
  format: fix
  lines:
  - "A certificate means safe"
  - "A certificate says who owns the name"
  - The rule still needs a check
  wrong: 0
  fix: "A certificate says who owns the name"
  decoys:
  - "Any signature is enough"
  replies:
  - piece: "Any signature is enough"
    note: "An AI says a certificate means safe. Which step fails?"
- key: decision
  concept: net-certs
  kind: check
  dimension: application
  prompt: "What does a certificate say?"
  reference_answer: "who owns the name"
  difficulty: 2
  format: blanks
  text: "The answer is {{who owns the name}}."
  decoys:
  - "the site is safe"
  replies:
  - piece: "the site is safe"
    note: "An AI says a certificate means safe. Which step fails?"
- key: new-case
  concept: net-certs
  kind: check
  dimension: application
  format: numeric
  prompt: "The signer is one you do not trust. Do you trust the name? Answer 0 for no."
  answer: 0
  tolerance: 0
  reference_answer: "Untrusted signer."
  difficulty: 2
- key: another-trace
  concept: net-certs
  kind: check
  dimension: application
  format: choice
  case_of: trace
  prompt: "At midnight every visitor gets a security warning. What expired?"
  reference_answer: "The certificate"
  difficulty: 2
  options:
  - text: "The certificate"
    correct: true
  - text: "The page"
    note: "An AI says a certificate means safe. Which step fails?"
- key: another-measure
  concept: net-certs
  kind: check
  dimension: application
  format: numeric
  case_of: measure
  prompt: "Smaller case. A certificate names the site and is signed by someone you trust. Do you trust the name? Answer 1 for yes."
  answer: 1
  tolerance: 0
  reference_answer: "Trusted signer."
  difficulty: 2
- key: another-repair
  concept: net-certs
  kind: check
  dimension: application
  format: numeric
  case_of: repair
  prompt: "A repaired count. The signer is one you do not trust. Do you trust the name? Answer 0 for no."
  answer: 0
  tolerance: 0
  reference_answer: "Untrusted signer."
  difficulty: 2
- key: another-decision
  concept: net-certs
  kind: check
  dimension: application
  format: numeric
  case_of: decision
  prompt: "Apply the decision. The signer is one you do not trust. Do you trust the name? Answer 0 for no."
  answer: 0
  tolerance: 0
  reference_answer: "Untrusted signer."
  difficulty: 2
- key: another-new-case
  concept: net-certs
  kind: check
  dimension: application
  format: numeric
  case_of: new-case
  prompt: "The signer is one you do not trust. Do you trust the name? Answer 0 for no."
  answer: 0
  tolerance: 0
  reference_answer: "Untrusted signer."
  difficulty: 2
- key: count
  concept: net-certs
  kind: end_check
  stage: recall
  dimension: recall
  prompt: "Trusted signer. Trust the name? 1 for yes."
  reference_answer: "Trusted signer."
  difficulty: 2
  format: blanks
  typed: true
  text: "Answer {{1}}"
- key: reason
  concept: net-certs
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: "Which warning fits an expired certificate?"
  reference_answer: "Expiry is a trust failure."
  difficulty: 2
  format: choice
  options:
  - text: "A security warning"
    correct: true
  - text: "A not-found page"
    note: "Expiry is a trust failure."
- key: elsewhere
  concept: net-certs
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: "A fresh setting. The signer is one you do not trust. Do you trust the name? Answer 0 for no."
  answer: 0
  tolerance: 0
  reference_answer: "Untrusted signer."
  difficulty: 2
- key: first
  concept: net-certs
  kind: end_check
  stage: apply
  dimension: application
  prompt: "A certificate names the right site and the signer is unknown. Do you trust it?"
  reference_answer: "Unknown signer, no trust."
  difficulty: 2
  format: choice
  options:
  - text: "No"
    correct: true
  - text: "Yes"
    note: "Unknown signer, no trust."
- key: sequence
  concept: net-certs
  kind: end_check
  dimension: application
  format: order
  prompt: Put the reasoning in order, starting with the given data.
  items:
  - Read who it names
  - Check who signed it
  - Trust it only if you trust the signer
  reference_answer: Read who it names → Check who signed it → Trust it only if you trust the signer
  difficulty: 2
  stage: apply
---

## Certificates {#prediction}
<!-- locator: Certificates -->
<!-- concept: net-certs -->
<!-- short -->

An AI says a certificate means the site is safe. What does it actually say?

### Try it
An AI says a certificate means the site is safe. What does it actually say?

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: net-certs -->
<!-- short -->

A certificate says who owns a name, signed by someone you trust. It does not say the site is safe.

### A closer look
<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: net-certs -->
<!-- short -->

**An AI says a certificate means safe. Which step fails?**

Test the claim against the smallest example you can construct. Which step fails first?

What would change your mind: a single counterexample, or a number the claim left out.

<!-- task: repair -->

### Why the repair works
Who owns the name. Not that the site is safe.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
What would a warning at midnight mean?

## Certificates {#read}
<!-- locator: Full text -->

**An AI says a certificate means the site is safe. What does it actually say?** A certificate says who owns a name, signed by someone you trust. It does not say the site is safe.

1. Read who it names
2. Check who signed it
3. Trust it only if you trust the signer

**A certificate names the site and is signed by someone you trust. Do you trust the name? Answer 1 for yes.** Trusted signer.

Who owns the name. Not that the site is safe.

**What does a certificate say?** who owns the name

### Compare the outcomes
Safe was the wrong claim. It says who owns the name, if you trust the signer.

**Watch for this mistake.** An AI says a certificate means safe. Which step fails?

**Think back.** What would a warning at midnight mean?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?
