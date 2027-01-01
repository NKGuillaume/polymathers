---
slug: net-03-ip-addresses
title: IP addresses
objectives:
- What does an address name?
- What does it not name?
concepts:
- net-ip
exercises:
- key: trace
  concept: net-ip
  kind: check
  dimension: application
  format: order
  prompt: Build the example in order. Start with the given data, then make the change and find the result.
  items:
  - Read the address
  - Name the machine
  - Separate it from the site name
  reference_answer: Read the address → Name the machine → Separate it from the site name
  difficulty: 2
- key: measure
  concept: net-ip
  kind: check
  dimension: application
  format: numeric
  prompt: "Two names, one address. How many machines?"
  answer: 1
  tolerance: 0
  reference_answer: "One address, one machine."
  difficulty: 2
- key: repair
  concept: net-ip
  kind: check
  dimension: application
  prompt: Find the faulty line and replace it. Which change fixes the reasoning?
  reference_answer: "An address names a machine"
  difficulty: 2
  format: fix
  lines:
  - "An address is a website"
  - "An address names a machine"
  - The rule still needs a check
  wrong: 0
  fix: "An address names a machine"
  decoys:
  - "An address is a page"
  replies:
  - piece: "An address is a page"
    note: "An AI says the address is the website. Which step fails?"
- key: decision
  concept: net-ip
  kind: check
  dimension: application
  prompt: "What does an address name?"
  reference_answer: "a machine"
  difficulty: 2
  format: blanks
  text: "The answer is {{a machine}}."
  decoys:
  - "a page"
  replies:
  - piece: "a page"
    note: "An AI says the address is the website. Which step fails?"
- key: new-case
  concept: net-ip
  kind: check
  dimension: application
  format: numeric
  prompt: "One machine, two names. How many addresses does it need?"
  answer: 1
  tolerance: 0
  reference_answer: "One is enough."
  difficulty: 2
- key: another-trace
  concept: net-ip
  kind: check
  dimension: application
  format: choice
  case_of: trace
  prompt: "A video call reaches a machine. What did the address name?"
  reference_answer: "The machine"
  difficulty: 2
  options:
  - text: "The machine"
    correct: true
  - text: "The call itself"
    note: "An AI says the address is the website. Which step fails?"
- key: another-measure
  concept: net-ip
  kind: check
  dimension: application
  format: numeric
  case_of: measure
  prompt: "Smaller case. Two names, one address. How many machines?"
  answer: 1
  tolerance: 0
  reference_answer: "One address, one machine."
  difficulty: 2
- key: another-repair
  concept: net-ip
  kind: check
  dimension: application
  format: numeric
  case_of: repair
  prompt: "A repaired count. One machine, two names. How many addresses does it need?"
  answer: 1
  tolerance: 0
  reference_answer: "One is enough."
  difficulty: 2
- key: another-decision
  concept: net-ip
  kind: check
  dimension: application
  format: numeric
  case_of: decision
  prompt: "Apply the decision. One machine, two names. How many addresses does it need?"
  answer: 1
  tolerance: 0
  reference_answer: "One is enough."
  difficulty: 2
- key: another-new-case
  concept: net-ip
  kind: check
  dimension: application
  format: numeric
  case_of: new-case
  prompt: "One machine, two names. How many addresses does it need?"
  answer: 1
  tolerance: 0
  reference_answer: "One is enough."
  difficulty: 2
- key: count
  concept: net-ip
  kind: end_check
  stage: recall
  dimension: recall
  prompt: "Two names, one address. Machines?"
  reference_answer: "One address, one machine."
  difficulty: 2
  format: blanks
  typed: true
  text: "Answer {{1}}"
- key: reason
  concept: net-ip
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: "Which does an address name?"
  reference_answer: "The page is a name."
  difficulty: 2
  format: choice
  options:
  - text: "A machine"
    correct: true
  - text: "A page"
    note: "The page is a name."
- key: elsewhere
  concept: net-ip
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: "A fresh setting. One machine, two names. How many addresses does it need?"
  answer: 1
  tolerance: 0
  reference_answer: "One is enough."
  difficulty: 2
- key: first
  concept: net-ip
  kind: end_check
  stage: apply
  dimension: application
  prompt: "The machine moves. What must change?"
  reference_answer: "The address is the machine's place."
  difficulty: 2
  format: choice
  options:
  - text: "The address, or the route to it"
    correct: true
  - text: "The page text"
    note: "The address is the machine's place."
- key: sequence
  concept: net-ip
  kind: end_check
  dimension: application
  format: order
  prompt: Put the reasoning in order, starting with the given data.
  items:
  - Read the address
  - Name the machine
  - Separate it from the site name
  reference_answer: Read the address → Name the machine → Separate it from the site name
  difficulty: 2
  stage: apply
---

## IP addresses {#prediction}
<!-- locator: IP addresses -->
<!-- concept: net-ip -->
<!-- short -->

An AI says an IP address is a website. What does it actually name?

### Try it
An AI says an IP address is a website. What does it actually name?

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: net-ip -->
<!-- short -->

An IP address names a machine on a network. A website is a name that points at one.

### A closer look
<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: net-ip -->
<!-- short -->

**An AI says the address is the website. Which step fails?**

Test the claim against the smallest example you can construct. Which step fails first?

What would change your mind: a single counterexample, or a number the claim left out.

<!-- task: repair -->

### Why the repair works
A machine, not a site. The site is a name.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
Can two names point at one address?

## IP addresses {#read}
<!-- locator: Full text -->

**An AI says an IP address is a website. What does it actually name?** An IP address names a machine on a network. A website is a name that points at one.

1. Read the address
2. Name the machine
3. Separate it from the site name

**Two names, one address. How many machines?** One address, one machine.

A machine, not a site. The site is a name.

**What does an address name?** a machine

### Compare the outcomes
Calling it a website mixes the name and the machine. The address is the machine.

**Watch for this mistake.** An AI says the address is the website. Which step fails?

**Think back.** Can two names point at one address?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?
