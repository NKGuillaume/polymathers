---
slug: pr-17-finding-a-proof
title: Finding a proof when stuck
objectives:
- What do you write down first?
- Which move unsticks the proof?
concepts:
- stuck-proofs
exercises:
- key: trace
  concept: stuck-proofs
  kind: check
  dimension: application
  format: order
  prompt: Build the example in order. Start with the given data, then make the change and find the result.
  items:
  - Write what you know
  - Write what you want
  - Name the gap
  reference_answer: Write what you know → Write what you want → Name the gap
  difficulty: 2
- key: measure
  concept: stuck-proofs
  kind: check
  dimension: application
  format: numeric
  prompt: "You know P and want Q. How many pieces have you named before the method? "
  answer: 2
  tolerance: 0
  reference_answer: "Know and want are two pieces."
  difficulty: 2
- key: repair
  concept: stuck-proofs
  kind: check
  dimension: application
  prompt: Find the faulty line and replace it. Which change fixes the reasoning?
  reference_answer: "Name the gap first"
  difficulty: 2
  format: fix
  lines:
  - "Pick a method first"
  - "Name the gap first"
  - The rule still needs a check
  wrong: 0
  fix: "Name the gap first"
  decoys:
  - "Skip the want"
  replies:
  - piece: "Skip the want"
    note: "An AI picks a method before naming the gap. Which step fails?"
- key: decision
  concept: stuck-proofs
  kind: check
  dimension: application
  prompt: "What comes before the method?"
  reference_answer: "the gap"
  difficulty: 2
  format: blanks
  text: "The answer is {{the gap}}."
  decoys:
  - "the conclusion written as fact"
  replies:
  - piece: "the conclusion written as fact"
    note: "An AI picks a method before naming the gap. Which step fails?"
- key: new-case
  concept: stuck-proofs
  kind: check
  dimension: application
  format: numeric
  prompt: "Know the start, want the end. How many pieces is that?"
  answer: 2
  tolerance: 0
  reference_answer: "Two pieces."
  difficulty: 2
- key: another-trace
  concept: stuck-proofs
  kind: check
  dimension: application
  format: choice
  case_of: trace
  prompt: "A proof of if valid then opens is stuck. Which move comes first?"
  reference_answer: "Write what you know and what you want"
  difficulty: 2
  options:
  - text: "Write what you know and what you want"
    correct: true
  - text: "Pick contradiction at random"
    note: "An AI picks a method before naming the gap. Which step fails?"
- key: another-measure
  concept: stuck-proofs
  kind: check
  dimension: application
  format: numeric
  case_of: measure
  prompt: "Smaller case. You know P and want Q. How many pieces have you named before the method? "
  answer: 2
  tolerance: 0
  reference_answer: "Know and want are two pieces."
  difficulty: 2
- key: another-repair
  concept: stuck-proofs
  kind: check
  dimension: application
  format: numeric
  case_of: repair
  prompt: "A repaired count. Know the start, want the end. How many pieces is that?"
  answer: 2
  tolerance: 0
  reference_answer: "Two pieces."
  difficulty: 2
- key: another-decision
  concept: stuck-proofs
  kind: check
  dimension: application
  format: numeric
  case_of: decision
  prompt: "Apply the decision. Know the start, want the end. How many pieces is that?"
  answer: 2
  tolerance: 0
  reference_answer: "Two pieces."
  difficulty: 2
- key: another-new-case
  concept: stuck-proofs
  kind: check
  dimension: application
  format: numeric
  case_of: new-case
  prompt: "Know the start, want the end. How many pieces is that?"
  answer: 2
  tolerance: 0
  reference_answer: "Two pieces."
  difficulty: 2
- key: count
  concept: stuck-proofs
  kind: end_check
  stage: recall
  dimension: recall
  prompt: "How many pieces before the method?"
  reference_answer: "Know and want are two pieces."
  difficulty: 2
  format: blanks
  typed: true
  text: "Answer {{2}}"
- key: reason
  concept: stuck-proofs
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: "Which move unsticks a proof?"
  reference_answer: "The gap chooses the method."
  difficulty: 2
  format: choice
  options:
  - text: "Name the gap, then try a flip"
    correct: true
  - text: "Pick a method first"
    note: "The gap chooses the method."
- key: elsewhere
  concept: stuck-proofs
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: "A fresh setting. Know the start, want the end. How many pieces is that?"
  answer: 2
  tolerance: 0
  reference_answer: "Two pieces."
  difficulty: 2
- key: first
  concept: stuck-proofs
  kind: end_check
  stage: apply
  dimension: application
  prompt: "You want to show a loop stops and you are stuck. Which do you write first?"
  reference_answer: "Name the gap."
  difficulty: 2
  format: choice
  options:
  - text: "What you know and what you want"
    correct: true
  - text: "A random method"
    note: "Name the gap."
- key: sequence
  concept: stuck-proofs
  kind: end_check
  dimension: application
  format: order
  prompt: Put the reasoning in order, starting with the given data.
  items:
  - Write what you know
  - Write what you want
  - Name the gap
  reference_answer: Write what you know → Write what you want → Name the gap
  difficulty: 2
  stage: apply
---

## Finding a proof when stuck {#prediction}
<!-- locator: Finding a proof when stuck -->
<!-- concept: stuck-proofs -->
<!-- short -->

An AI is stuck on if P then Q. It has not written what it knows or what it wants. What is the first move?

### Try it
An AI is stuck on if P then Q. It has not written what it knows or what it wants. What is the first move?

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: stuck-proofs -->
<!-- short -->

Write what you know, what you want, and the gap. Then try the contrapositive, a case split, or a contradiction.

### A closer look
<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: stuck-proofs -->
<!-- short -->

**An AI picks a method before naming the gap. Which step fails?**

Test the claim against the smallest example you can construct. Which step fails first?

What would change your mind: a single counterexample, or a number the claim left out.

<!-- task: repair -->

### Why the repair works
Name the gap before choosing a method. A method without a gap is a guess.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
Which method would you try if the direct proof will not move?

## Finding a proof when stuck {#read}
<!-- locator: Full text -->

**An AI is stuck on if P then Q. It has not written what it knows or what it wants. What is the first move?** Write what you know, what you want, and the gap. Then try the contrapositive, a case split, or a contradiction.

1. Write what you know
2. Write what you want
3. Name the gap

**You know P and want Q. How many pieces have you named before the method? ** Know and want are two pieces.

Name the gap before choosing a method. A method without a gap is a guess.

**What comes before the method?** the gap

### Compare the outcomes
Stuck with no know and no want. Naming those two is the first move, not picking a method.

**Watch for this mistake.** An AI picks a method before naming the gap. Which step fails?

**Think back.** Which method would you try if the direct proof will not move?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?
