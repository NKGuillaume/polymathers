---
slug: pr-23-loop-invariant
title: Finding a loop invariant
objectives:
- What stays true on every pass?
- What would break the invariant?
concepts:
- loop-invariant
exercises:
- key: trace
  concept: loop-invariant
  kind: check
  dimension: application
  format: order
  prompt: Build the example in order. Start with the given data, then make the change and find the result.
  items:
  - Name a fact
  - Check it before the loop
  - Check it after one pass
  reference_answer: Name a fact → Check it before the loop → Check it after one pass
  difficulty: 2
- key: measure
  concept: loop-invariant
  kind: check
  dimension: application
  format: numeric
  prompt: "Claimed invariant fails on pass 2. Is it an invariant? Answer 0 for no."
  answer: 0
  tolerance: 0
  reference_answer: "It must survive every pass."
  difficulty: 2
- key: repair
  concept: loop-invariant
  kind: check
  dimension: application
  prompt: Find the faulty line and replace it. Which change fixes the reasoning?
  reference_answer: "The fact must survive every pass"
  difficulty: 2
  format: fix
  lines:
  - "The last line is enough"
  - "The fact must survive every pass"
  - The rule still needs a check
  wrong: 0
  fix: "The fact must survive every pass"
  decoys:
  - "An invariant can fail once"
  replies:
  - piece: "An invariant can fail once"
    note: "An AI checks only the last line. Which step fails?"
- key: decision
  concept: loop-invariant
  kind: check
  dimension: application
  prompt: "What is an invariant?"
  reference_answer: "a fact true on every pass"
  difficulty: 2
  format: blanks
  text: "The answer is {{a fact true on every pass}}."
  decoys:
  - "the last line"
  replies:
  - piece: "the last line"
    note: "An AI checks only the last line. Which step fails?"
- key: new-case
  concept: loop-invariant
  kind: check
  dimension: application
  format: numeric
  prompt: "Fact holds before and after every pass. Is it an invariant? Answer 1 for yes."
  answer: 1
  tolerance: 0
  reference_answer: "It survives every pass."
  difficulty: 2
- key: another-trace
  concept: loop-invariant
  kind: check
  dimension: application
  format: choice
  case_of: trace
  prompt: "A search claims the target is still ahead. The claim dies on pass 2. Is it an invariant?"
  reference_answer: "No"
  difficulty: 2
  options:
  - text: "No"
    correct: true
  - text: "Yes"
    note: "An AI checks only the last line. Which step fails?"
- key: another-measure
  concept: loop-invariant
  kind: check
  dimension: application
  format: numeric
  case_of: measure
  prompt: "Smaller case. Claimed invariant fails on pass 2. Is it an invariant? Answer 0 for no."
  answer: 0
  tolerance: 0
  reference_answer: "It must survive every pass."
  difficulty: 2
- key: another-repair
  concept: loop-invariant
  kind: check
  dimension: application
  format: numeric
  case_of: repair
  prompt: "A repaired count. Fact holds before and after every pass. Is it an invariant? Answer 1 for yes."
  answer: 1
  tolerance: 0
  reference_answer: "It survives every pass."
  difficulty: 2
- key: another-decision
  concept: loop-invariant
  kind: check
  dimension: application
  format: numeric
  case_of: decision
  prompt: "Apply the decision. Fact holds before and after every pass. Is it an invariant? Answer 1 for yes."
  answer: 1
  tolerance: 0
  reference_answer: "It survives every pass."
  difficulty: 2
- key: another-new-case
  concept: loop-invariant
  kind: check
  dimension: application
  format: numeric
  case_of: new-case
  prompt: "Fact holds before and after every pass. Is it an invariant? Answer 1 for yes."
  answer: 1
  tolerance: 0
  reference_answer: "It survives every pass."
  difficulty: 2
- key: count
  concept: loop-invariant
  kind: end_check
  stage: recall
  dimension: recall
  prompt: "Fails on pass 2. Is it an invariant? 0 for no."
  reference_answer: "It must survive every pass."
  difficulty: 2
  format: blanks
  typed: true
  text: "Answer {{0}}"
- key: reason
  concept: loop-invariant
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: "Which fact is an invariant?"
  reference_answer: "Every pass, not the last line."
  difficulty: 2
  format: choice
  options:
  - text: "One true after every pass"
    correct: true
  - text: "One true only at the end"
    note: "Every pass, not the last line."
- key: elsewhere
  concept: loop-invariant
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: "A fresh setting. Fact holds before and after every pass. Is it an invariant? Answer 1 for yes."
  answer: 1
  tolerance: 0
  reference_answer: "It survives every pass."
  difficulty: 2
- key: first
  concept: loop-invariant
  kind: end_check
  stage: apply
  dimension: application
  prompt: "A counter says items seen so far. It holds after every pass. Is it an invariant? 1 for yes."
  reference_answer: "It survives every pass."
  difficulty: 2
  format: choice
  options:
  - text: "1"
    correct: true
  - text: "0"
    note: "It survives every pass."
- key: sequence
  concept: loop-invariant
  kind: end_check
  dimension: application
  format: order
  prompt: Put the reasoning in order, starting with the given data.
  items:
  - Name a fact
  - Check it before the loop
  - Check it after one pass
  reference_answer: Name a fact → Check it before the loop → Check it after one pass
  difficulty: 2
  stage: apply
---

## Finding a loop invariant {#prediction}
<!-- locator: Finding a loop invariant -->
<!-- concept: loop-invariant -->
<!-- short -->

An AI says the loop is right because the last line looks right. What fact has to be true on every pass?

### Try it
An AI says the loop is right because the last line looks right. What fact has to be true on every pass?

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: loop-invariant -->
<!-- short -->

An invariant is a fact true before the loop that stays true after every pass. The last line is not enough.

### A closer look
<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: loop-invariant -->
<!-- short -->

**An AI checks only the last line. Which step fails?**

Test the claim against the smallest example you can construct. Which step fails first?

What would change your mind: a single counterexample, or a number the claim left out.

<!-- task: repair -->

### Why the repair works
The fact must survive every pass. A fact that dies on pass two is not an invariant.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
What pass would break a claimed invariant?

## Finding a loop invariant {#read}
<!-- locator: Full text -->

**An AI says the loop is right because the last line looks right. What fact has to be true on every pass?** An invariant is a fact true before the loop that stays true after every pass. The last line is not enough.

1. Name a fact
2. Check it before the loop
3. Check it after one pass

**Claimed invariant fails on pass 2. Is it an invariant? Answer 0 for no.** It must survive every pass.

The fact must survive every pass. A fact that dies on pass two is not an invariant.

**What is an invariant?** a fact true on every pass

### Compare the outcomes
The last line looked right. The fact died on pass 2. That is why it is not an invariant.

**Watch for this mistake.** An AI checks only the last line. Which step fails?

**Think back.** What pass would break a claimed invariant?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?
