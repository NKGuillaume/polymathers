---
slug: os-06-scheduling
title: Scheduling
objectives:
- Who runs next?
- What does a different policy cost?
concepts:
- os-scheduling
exercises:
- key: trace
  concept: os-scheduling
  kind: check
  dimension: application
  format: order
  prompt: Build the example in order. Start with the given data, then make the change and find the result.
  items:
  - Name the waiting processes
  - Apply the policy
  - Name who waits
  reference_answer: Name the waiting processes → Apply the policy → Name who waits
  difficulty: 2
- key: measure
  concept: os-scheduling
  kind: check
  dimension: application
  format: numeric
  prompt: "Three jobs, lengths 1, 5, 1. Shortest first. Who runs second?"
  answer: 1
  tolerance: 0
  reference_answer: "The other short job."
  difficulty: 2
- key: repair
  concept: os-scheduling
  kind: check
  dimension: application
  prompt: Find the faulty line and replace it. Which change fixes the reasoning?
  reference_answer: "Every policy has a cost"
  difficulty: 2
  format: fix
  lines:
  - "One policy is free"
  - "Every policy has a cost"
  - The rule still needs a check
  wrong: 0
  fix: "Every policy has a cost"
  decoys:
  - "Round-robin never switches"
  replies:
  - piece: "Round-robin never switches"
    note: "An AI says one policy is free. Which step fails?"
- key: decision
  concept: os-scheduling
  kind: check
  dimension: application
  prompt: "What does the scheduler choose?"
  reference_answer: "who runs next"
  difficulty: 2
  format: blanks
  text: "The answer is {{who runs next}}."
  decoys:
  - "how much memory"
  replies:
  - piece: "how much memory"
    note: "An AI says one policy is free. Which step fails?"
- key: new-case
  concept: os-scheduling
  kind: check
  dimension: application
  format: numeric
  prompt: "Two jobs, one long and one short. Round-robin. Does the short one wait for the long one to finish? Answer 0 for no."
  answer: 0
  tolerance: 0
  reference_answer: "Round-robin switches."
  difficulty: 2
- key: another-trace
  concept: os-scheduling
  kind: check
  dimension: application
  format: choice
  case_of: trace
  prompt: "A phone has 20 apps. Which policy keeps the foreground one responsive?"
  reference_answer: "One that prefers the foreground"
  difficulty: 2
  options:
  - text: "One that prefers the foreground"
    correct: true
  - text: "One that runs them in arrival order forever"
    note: "An AI says one policy is free. Which step fails?"
- key: another-measure
  concept: os-scheduling
  kind: check
  dimension: application
  format: numeric
  case_of: measure
  prompt: "Smaller case. Three jobs, lengths 1, 5, 1. Shortest first. Who runs second?"
  answer: 1
  tolerance: 0
  reference_answer: "The other short job."
  difficulty: 2
- key: another-repair
  concept: os-scheduling
  kind: check
  dimension: application
  format: numeric
  case_of: repair
  prompt: "A repaired count. Two jobs, one long and one short. Round-robin. Does the short one wait for the long one to finish? Answer 0 for no."
  answer: 0
  tolerance: 0
  reference_answer: "Round-robin switches."
  difficulty: 2
- key: another-decision
  concept: os-scheduling
  kind: check
  dimension: application
  format: numeric
  case_of: decision
  prompt: "Apply the decision. Two jobs, one long and one short. Round-robin. Does the short one wait for the long one to finish? Answer 0 for no."
  answer: 0
  tolerance: 0
  reference_answer: "Round-robin switches."
  difficulty: 2
- key: another-new-case
  concept: os-scheduling
  kind: check
  dimension: application
  format: numeric
  case_of: new-case
  prompt: "Two jobs, one long and one short. Round-robin. Does the short one wait for the long one to finish? Answer 0 for no."
  answer: 0
  tolerance: 0
  reference_answer: "Round-robin switches."
  difficulty: 2
- key: count
  concept: os-scheduling
  kind: end_check
  stage: recall
  dimension: recall
  prompt: "Shortest first, who runs second of 1, 5, 1?"
  reference_answer: "The other short job."
  difficulty: 2
  format: blanks
  typed: true
  text: "Answer {{1}}"
- key: reason
  concept: os-scheduling
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: "Which policy switches more?"
  reference_answer: "Switches are the cost of fairness."
  difficulty: 2
  format: choice
  options:
  - text: "Round-robin"
    correct: true
  - text: "Run each to the end"
    note: "Switches are the cost of fairness."
- key: elsewhere
  concept: os-scheduling
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: "A fresh setting. Two jobs, one long and one short. Round-robin. Does the short one wait for the long one to finish? Answer 0 for no."
  answer: 0
  tolerance: 0
  reference_answer: "Round-robin switches."
  difficulty: 2
- key: first
  concept: os-scheduling
  kind: end_check
  stage: apply
  dimension: application
  prompt: "A long export and a short click. Shortest-job-first. Who runs first?"
  reference_answer: "Short runs first."
  difficulty: 2
  format: choice
  options:
  - text: "The click"
    correct: true
  - text: "The export"
    note: "Short runs first."
- key: sequence
  concept: os-scheduling
  kind: end_check
  dimension: application
  format: order
  prompt: Put the reasoning in order, starting with the given data.
  items:
  - Name the waiting processes
  - Apply the policy
  - Name who waits
  reference_answer: Name the waiting processes → Apply the policy → Name who waits
  difficulty: 2
  stage: apply
---

## Scheduling {#prediction}
<!-- locator: Scheduling -->
<!-- concept: os-scheduling -->
<!-- short -->

An AI says the longest-waiting process should always run next. What does that cost?

### Try it
An AI says the longest-waiting process should always run next. What does that cost?

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: os-scheduling -->
<!-- short -->

The scheduler chooses who runs next. Shortest-job-first finishes small jobs sooner and can starve a long one. Round-robin is fair and switches more.

### A closer look
<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: os-scheduling -->
<!-- short -->

**An AI says one policy is free. Which step fails?**

Test the claim against the smallest example you can construct. Which step fails first?

What would change your mind: a single counterexample, or a number the claim left out.

<!-- task: repair -->

### Why the repair works
Every policy has a cost. Fairness costs switches. Shortest-first costs the long job.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
Which process waits longest under shortest-job-first?

## Scheduling {#read}
<!-- locator: Full text -->

**An AI says the longest-waiting process should always run next. What does that cost?** The scheduler chooses who runs next. Shortest-job-first finishes small jobs sooner and can starve a long one. Round-robin is fair and switches more.

1. Name the waiting processes
2. Apply the policy
3. Name who waits

**Three jobs, lengths 1, 5, 1. Shortest first. Who runs second?** The other short job.

Every policy has a cost. Fairness costs switches. Shortest-first costs the long job.

**What does the scheduler choose?** who runs next

### Compare the outcomes
Always running the longest-waiting one is fair. It also delays a short click behind a long export.

**Watch for this mistake.** An AI says one policy is free. Which step fails?

**Think back.** Which process waits longest under shortest-job-first?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?
