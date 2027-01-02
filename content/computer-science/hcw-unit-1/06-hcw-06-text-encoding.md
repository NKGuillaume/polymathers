---
slug: hcw-06-text-encoding
title: Text encoding
objectives:
- How is a letter stored?
- When does one character take more than one byte?
concepts:
- hcw-text
exercises:
- key: trace
  concept: hcw-text
  kind: check
  dimension: application
  format: order
  prompt: Build the example in order. Start with the given data, then make the change and find the result.
  items:
  - Name the encoding
  - Count the bytes
  - Compare to the character count
  reference_answer: Name the encoding → Count the bytes → Compare to the character count
  difficulty: 2
- key: measure
  concept: hcw-text
  kind: check
  dimension: application
  format: numeric
  prompt: "How many bytes is the letter A in UTF-8?"
  answer: 1
  tolerance: 0
  reference_answer: "ASCII letters are one byte."
  difficulty: 2
- key: repair
  concept: hcw-text
  kind: check
  dimension: application
  prompt: Find the faulty line and replace it. Which change fixes the reasoning?
  reference_answer: "Some characters take more than one byte"
  difficulty: 2
  format: fix
  lines:
  - "Every character is one byte"
  - "Some characters take more than one byte"
  - The rule still needs a check
  wrong: 0
  fix: "Some characters take more than one byte"
  decoys:
  - "Text is stored as pictures"
  replies:
  - piece: "Text is stored as pictures"
    note: "An AI counts characters and calls them bytes. Which step fails?"
- key: decision
  concept: hcw-text
  kind: check
  dimension: application
  prompt: "How many bytes can one UTF-8 character take?"
  reference_answer: "up to 4"
  difficulty: 2
  format: blanks
  text: "The answer is {{up to 4}}."
  decoys:
  - "always 1"
  replies:
  - piece: "always 1"
    note: "An AI counts characters and calls them bytes. Which step fails?"
- key: new-case
  concept: hcw-text
  kind: check
  dimension: application
  format: numeric
  prompt: "How many bytes is a plain ASCII digit?"
  answer: 1
  tolerance: 0
  reference_answer: "Digits are one byte."
  difficulty: 2
- key: another-trace
  concept: hcw-text
  kind: check
  dimension: application
  format: choice
  case_of: trace
  prompt: "A name has 4 letters and one emoji. Which count is the byte length?"
  reference_answer: "More than 5"
  difficulty: 2
  options:
  - text: "More than 5"
    correct: true
  - text: "Exactly 5"
    note: "An AI counts characters and calls them bytes. Which step fails?"
- key: another-measure
  concept: hcw-text
  kind: check
  dimension: application
  format: numeric
  case_of: measure
  prompt: "Smaller case. How many bytes is the letter A in UTF-8?"
  answer: 1
  tolerance: 0
  reference_answer: "ASCII letters are one byte."
  difficulty: 2
- key: another-repair
  concept: hcw-text
  kind: check
  dimension: application
  format: numeric
  case_of: repair
  prompt: "A repaired count. How many bytes is a plain ASCII digit?"
  answer: 1
  tolerance: 0
  reference_answer: "Digits are one byte."
  difficulty: 2
- key: another-decision
  concept: hcw-text
  kind: check
  dimension: application
  format: numeric
  case_of: decision
  prompt: "Apply the decision. How many bytes is a plain ASCII digit?"
  answer: 1
  tolerance: 0
  reference_answer: "Digits are one byte."
  difficulty: 2
- key: another-new-case
  concept: hcw-text
  kind: check
  dimension: application
  format: numeric
  case_of: new-case
  prompt: "How many bytes is a plain ASCII digit?"
  answer: 1
  tolerance: 0
  reference_answer: "Digits are one byte."
  difficulty: 2
- key: count
  concept: hcw-text
  kind: end_check
  stage: recall
  dimension: recall
  prompt: "How many bytes is the letter A?"
  reference_answer: "ASCII letters are one byte."
  difficulty: 2
  format: blanks
  typed: true
  text: "Answer {{1}}"
- key: reason
  concept: hcw-text
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: "Which encoding can use more than one byte?"
  reference_answer: "UTF-8 grows past ASCII."
  difficulty: 2
  format: choice
  options:
  - text: "UTF-8"
    correct: true
  - text: "ASCII"
    note: "UTF-8 grows past ASCII."
- key: elsewhere
  concept: hcw-text
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: "A fresh setting. How many bytes is a plain ASCII digit?"
  answer: 1
  tolerance: 0
  reference_answer: "Digits are one byte."
  difficulty: 2
- key: first
  concept: hcw-text
  kind: end_check
  stage: apply
  dimension: application
  prompt: "Five characters, one of them an emoji. How many bytes at minimum?"
  reference_answer: "The emoji takes more than one byte."
  difficulty: 2
  format: choice
  options:
  - text: "6"
    correct: true
  - text: "5"
    note: "The emoji takes more than one byte."
- key: sequence
  concept: hcw-text
  kind: end_check
  dimension: application
  format: order
  prompt: Put the reasoning in order, starting with the given data.
  items:
  - Name the encoding
  - Count the bytes
  - Compare to the character count
  reference_answer: Name the encoding → Count the bytes → Compare to the character count
  difficulty: 2
  stage: apply
---

## Text encoding {#prediction}
<!-- locator: Text encoding -->
<!-- concept: hcw-text -->
<!-- short -->

An AI says every character is one byte. What happens to a character outside ASCII?

### Try it
An AI says every character is one byte. What happens to a character outside ASCII?

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: hcw-text -->
<!-- short -->

Text is numbers. ASCII uses one byte for 128 characters. UTF-8 uses one to four bytes, so one character can be several bytes.

### A closer look
<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: hcw-text -->
<!-- short -->

**An AI counts characters and calls them bytes. Which step fails?**

Test the claim against the smallest example you can construct. Which step fails first?

What would change your mind: a single counterexample, or a number the claim left out.

<!-- task: repair -->

### Why the repair works
Count bytes, not characters. A character past ASCII takes more than one byte.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
Which character fits in one byte, and which does not?

## Text encoding {#read}
<!-- locator: Full text -->

**An AI says every character is one byte. What happens to a character outside ASCII?** Text is numbers. ASCII uses one byte for 128 characters. UTF-8 uses one to four bytes, so one character can be several bytes.

1. Name the encoding
2. Count the bytes
3. Compare to the character count

**How many bytes is the letter A in UTF-8?** ASCII letters are one byte.

Count bytes, not characters. A character past ASCII takes more than one byte.

**How many bytes can one UTF-8 character take?** up to 4

### Compare the outcomes
Four letters are four bytes. An emoji is not. Counting characters as bytes is the mistake.

**Watch for this mistake.** An AI counts characters and calls them bytes. Which step fails?

**Think back.** Which character fits in one byte, and which does not?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?
