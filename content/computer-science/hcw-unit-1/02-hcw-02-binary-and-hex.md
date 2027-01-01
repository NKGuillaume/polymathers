---
slug: hcw-02-binary-and-hex
title: Binary and hex
objectives:
- How do you read a binary number?
- Why is hex four bits per digit?
concepts:
- hcw-binary
exercises:
- key: trace
  concept: hcw-binary
  kind: check
  dimension: application
  format: order
  prompt: Build the example in order. Start with the given data, then make the change and find the result.
  items:
  - List the place values
  - Add the places that are 1
  - Check against decimal
  reference_answer: List the place values → Add the places that are 1 → Check against decimal
  difficulty: 2
- key: measure
  concept: hcw-binary
  kind: check
  dimension: application
  format: numeric
  prompt: "What is binary 1010 in decimal?"
  answer: 10
  tolerance: 0
  reference_answer: "8 plus 2 is 10."
  difficulty: 2
- key: repair
  concept: hcw-binary
  kind: check
  dimension: application
  prompt: Find the faulty line and replace it. Which change fixes the reasoning?
  reference_answer: "Add the place values"
  difficulty: 2
  format: fix
  lines:
  - "Read binary as decimal"
  - "Add the place values"
  - The rule still needs a check
  wrong: 0
  fix: "Add the place values"
  decoys:
  - "Hex is base 10"
  replies:
  - piece: "Hex is base 10"
    note: "An AI says 1010 is 1010 in decimal. Which step fails?"
- key: decision
  concept: hcw-binary
  kind: check
  dimension: application
  prompt: "What is one hex digit in bits?"
  reference_answer: "4"
  difficulty: 2
  format: blanks
  text: "The answer is {{4}}."
  decoys:
  - "8"
  replies:
  - piece: "8"
    note: "An AI says 1010 is 1010 in decimal. Which step fails?"
- key: new-case
  concept: hcw-binary
  kind: check
  dimension: application
  format: numeric
  prompt: "What is binary 1111 in decimal?"
  answer: 15
  tolerance: 0
  reference_answer: "8 plus 4 plus 2 plus 1 is 15."
  difficulty: 2
- key: another-trace
  concept: hcw-binary
  kind: check
  dimension: application
  format: choice
  case_of: trace
  prompt: "A color channel is hex FF. Which binary is that?"
  reference_answer: "11111111"
  difficulty: 2
  options:
  - text: "11111111"
    correct: true
  - text: "10101010"
    note: "An AI says 1010 is 1010 in decimal. Which step fails?"
- key: another-measure
  concept: hcw-binary
  kind: check
  dimension: application
  format: numeric
  case_of: measure
  prompt: "Smaller case. What is binary 1010 in decimal?"
  answer: 10
  tolerance: 0
  reference_answer: "8 plus 2 is 10."
  difficulty: 2
- key: another-repair
  concept: hcw-binary
  kind: check
  dimension: application
  format: numeric
  case_of: repair
  prompt: "A repaired count. What is binary 1111 in decimal?"
  answer: 15
  tolerance: 0
  reference_answer: "8 plus 4 plus 2 plus 1 is 15."
  difficulty: 2
- key: another-decision
  concept: hcw-binary
  kind: check
  dimension: application
  format: numeric
  case_of: decision
  prompt: "Apply the decision. What is binary 1111 in decimal?"
  answer: 15
  tolerance: 0
  reference_answer: "8 plus 4 plus 2 plus 1 is 15."
  difficulty: 2
- key: another-new-case
  concept: hcw-binary
  kind: check
  dimension: application
  format: numeric
  case_of: new-case
  prompt: "What is binary 1111 in decimal?"
  answer: 15
  tolerance: 0
  reference_answer: "8 plus 4 plus 2 plus 1 is 15."
  difficulty: 2
- key: count
  concept: hcw-binary
  kind: end_check
  stage: recall
  dimension: recall
  prompt: "What is binary 1010 in decimal?"
  reference_answer: "8 plus 2 is 10."
  difficulty: 2
  format: blanks
  typed: true
  text: "Answer {{10}}"
- key: reason
  concept: hcw-binary
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: "Which base is binary?"
  reference_answer: "Each place doubles."
  difficulty: 2
  format: choice
  options:
  - text: "Base 2"
    correct: true
  - text: "Base 10"
    note: "Each place doubles."
- key: elsewhere
  concept: hcw-binary
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: "A fresh setting. What is binary 1111 in decimal?"
  answer: 15
  tolerance: 0
  reference_answer: "8 plus 4 plus 2 plus 1 is 15."
  difficulty: 2
- key: first
  concept: hcw-binary
  kind: end_check
  stage: apply
  dimension: application
  prompt: "Hex A is binary 1010. What is that in decimal?"
  reference_answer: "A is 10, and 1010 is 10."
  difficulty: 2
  format: choice
  options:
  - text: "10"
    correct: true
  - text: "16"
    note: "A is 10, and 1010 is 10."
- key: sequence
  concept: hcw-binary
  kind: end_check
  dimension: application
  format: order
  prompt: Put the reasoning in order, starting with the given data.
  items:
  - List the place values
  - Add the places that are 1
  - Check against decimal
  reference_answer: List the place values → Add the places that are 1 → Check against decimal
  difficulty: 2
  stage: apply
---

## Binary and hex {#prediction}
<!-- locator: Binary and hex -->
<!-- concept: hcw-binary -->
<!-- short -->

An AI reads 1010 as ten in decimal and says that is wrong. Is it?

### Try it
An AI reads 1010 as ten in decimal and says that is wrong. Is it?

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: hcw-binary -->
<!-- short -->

Binary is base 2. Each place is worth twice the one on its right. Hex packs four bits into one digit.

### A closer look
<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: hcw-binary -->
<!-- short -->

**An AI says 1010 is 1010 in decimal. Which step fails?**

Test the claim against the smallest example you can construct. Which step fails first?

What would change your mind: a single counterexample, or a number the claim left out.

<!-- task: repair -->

### Why the repair works
1010 is 8 plus 2, which is 10. The reading was right.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
Which hex digit is the same as binary 1111?

## Binary and hex {#read}
<!-- locator: Full text -->

**An AI reads 1010 as ten in decimal and says that is wrong. Is it?** Binary is base 2. Each place is worth twice the one on its right. Hex packs four bits into one digit.

1. List the place values
2. Add the places that are 1
3. Check against decimal

**What is binary 1010 in decimal?** 8 plus 2 is 10.

1010 is 8 plus 2, which is 10. The reading was right.

**What is one hex digit in bits?** 4

### Compare the outcomes
1010 is 8 plus 2. Reading it as one thousand and ten is the mistake.

**Watch for this mistake.** An AI says 1010 is 1010 in decimal. Which step fails?

**Think back.** Which hex digit is the same as binary 1111?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?
