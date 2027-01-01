---
slug: net-22-finding-the-wait
title: Finding where a slow request waits
objectives:
- Where does the time go?
- Which hop is the slow one?
concepts:
- net-slow
exercises:
- key: trace
  concept: net-slow
  kind: check
  dimension: application
  format: order
  prompt: Build the example in order. Start with the given data, then make the change and find the result.
  items:
  - Time each hop
  - Find the slow one
  - Blame that one
  reference_answer: Time each hop → Find the slow one → Blame that one
  difficulty: 2
- key: measure
  concept: net-slow
  kind: check
  dimension: application
  format: numeric
  prompt: "Four hops, one takes 2 seconds, three take nothing. How many are the cause?"
  answer: 1
  tolerance: 0
  reference_answer: "The slow one."
  difficulty: 2
- key: repair
  concept: net-slow
  kind: check
  dimension: application
  prompt: Find the faulty line and replace it. Which change fixes the reasoning?
  reference_answer: "Time the hops"
  difficulty: 2
  format: fix
  lines:
  - "A slow page is a slow server"
  - "Time the hops"
  - The rule still needs a check
  wrong: 0
  fix: "Time the hops"
  decoys:
  - "The first hop is always the cause"
  replies:
  - piece: "The first hop is always the cause"
    note: "An AI blames the server. Which step fails?"
- key: decision
  concept: net-slow
  kind: check
  dimension: application
  prompt: "What do you time?"
  reference_answer: "each hop"
  difficulty: 2
  format: blanks
  text: "The answer is {{each hop}}."
  decoys:
  - "only the server"
  replies:
  - piece: "only the server"
    note: "An AI blames the server. Which step fails?"
- key: new-case
  concept: net-slow
  kind: check
  dimension: application
  format: numeric
  prompt: "Name lookup takes 2 seconds, server takes nothing. Is the server the cause? Answer 0 for no."
  answer: 0
  tolerance: 0
  reference_answer: "The lookup is the wait."
  difficulty: 2
- key: another-trace
  concept: net-slow
  kind: check
  dimension: application
  format: choice
  case_of: trace
  prompt: "A bank page is slow. The lookup takes 2 seconds and the server takes none. Where is the wait?"
  reference_answer: "The lookup"
  difficulty: 2
  options:
  - text: "The lookup"
    correct: true
  - text: "The server"
    note: "An AI blames the server. Which step fails?"
- key: another-measure
  concept: net-slow
  kind: check
  dimension: application
  format: numeric
  case_of: measure
  prompt: "Smaller case. Four hops, one takes 2 seconds, three take nothing. How many are the cause?"
  answer: 1
  tolerance: 0
  reference_answer: "The slow one."
  difficulty: 2
- key: another-repair
  concept: net-slow
  kind: check
  dimension: application
  format: numeric
  case_of: repair
  prompt: "A repaired count. Name lookup takes 2 seconds, server takes nothing. Is the server the cause? Answer 0 for no."
  answer: 0
  tolerance: 0
  reference_answer: "The lookup is the wait."
  difficulty: 2
- key: another-decision
  concept: net-slow
  kind: check
  dimension: application
  format: numeric
  case_of: decision
  prompt: "Apply the decision. Name lookup takes 2 seconds, server takes nothing. Is the server the cause? Answer 0 for no."
  answer: 0
  tolerance: 0
  reference_answer: "The lookup is the wait."
  difficulty: 2
- key: another-new-case
  concept: net-slow
  kind: check
  dimension: application
  format: numeric
  case_of: new-case
  prompt: "Name lookup takes 2 seconds, server takes nothing. Is the server the cause? Answer 0 for no."
  answer: 0
  tolerance: 0
  reference_answer: "The lookup is the wait."
  difficulty: 2
- key: count
  concept: net-slow
  kind: end_check
  stage: recall
  dimension: recall
  prompt: "Slow hops of four with one slow?"
  reference_answer: "The slow one."
  difficulty: 2
  format: blanks
  typed: true
  text: "Answer {{1}}"
- key: reason
  concept: net-slow
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: "Which do you blame?"
  reference_answer: "Time decides."
  difficulty: 2
  format: choice
  options:
  - text: "The slow hop"
    correct: true
  - text: "The server, always"
    note: "Time decides."
- key: elsewhere
  concept: net-slow
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: "A fresh setting. Name lookup takes 2 seconds, server takes nothing. Is the server the cause? Answer 0 for no."
  answer: 0
  tolerance: 0
  reference_answer: "The lookup is the wait."
  difficulty: 2
- key: first
  concept: net-slow
  kind: end_check
  stage: apply
  dimension: application
  prompt: "Three fixes are proposed. Which do you try first?"
  reference_answer: "Fix the wait you measured."
  difficulty: 2
  format: choice
  options:
  - text: "The one for the slow hop"
    correct: true
  - text: "All three"
    note: "Fix the wait you measured."
- key: sequence
  concept: net-slow
  kind: end_check
  dimension: application
  format: order
  prompt: Put the reasoning in order, starting with the given data.
  items:
  - Time each hop
  - Find the slow one
  - Blame that one
  reference_answer: Time each hop → Find the slow one → Blame that one
  difficulty: 2
  stage: apply
---

## Finding where a slow request waits {#prediction}
<!-- locator: Finding where a slow request waits -->
<!-- concept: net-slow -->
<!-- short -->

An AI says a slow page is a slow server. How do you find where it waits?

### Try it
An AI says a slow page is a slow server. How do you find where it waits?

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: net-slow -->
<!-- short -->

Time each hop. The slow one is where the request waits. The server may be fast.

### A closer look
<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: net-slow -->
<!-- short -->

**An AI blames the server. Which step fails?**

Test the claim against the smallest example you can construct. Which step fails first?

What would change your mind: a single counterexample, or a number the claim left out.

<!-- task: repair -->

### Why the repair works
Time the hops. The slow one is the wait.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
What would a fast server and a slow name lookup mean?

## Finding where a slow request waits {#read}
<!-- locator: Full text -->

**An AI says a slow page is a slow server. How do you find where it waits?** Time each hop. The slow one is where the request waits. The server may be fast.

1. Time each hop
2. Find the slow one
3. Blame that one

**Four hops, one takes 2 seconds, three take nothing. How many are the cause?** The slow one.

Time the hops. The slow one is the wait.

**What do you time?** each hop

### Compare the outcomes
Slow server was a guess. The hop times are the answer.

**Watch for this mistake.** An AI blames the server. Which step fails?

**Think back.** What would a fast server and a slow name lookup mean?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?
