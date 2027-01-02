---
slug: os-09-locks
title: Locks
objectives:
- Who gets in?
- Who waits?
concepts:
- os-locks
exercises:
- key: trace
  concept: os-locks
  kind: check
  dimension: application
  format: order
  prompt: Build the example in order. Start with the given data, then make the change and find the result.
  items:
  - Take the lock
  - Update
  - Release the lock
  reference_answer: Take the lock → Update → Release the lock
  difficulty: 2
- key: measure
  concept: os-locks
  kind: check
  dimension: application
  format: numeric
  prompt: "Two threads, one lock. How many can update at once?"
  answer: 1
  tolerance: 0
  reference_answer: "One in at a time."
  difficulty: 2
- key: repair
  concept: os-locks
  kind: check
  dimension: application
  prompt: Find the faulty line and replace it. Which change fixes the reasoning?
  reference_answer: "A lock lets one in"
  difficulty: 2
  format: fix
  lines:
  - "A lock speeds both up"
  - "A lock lets one in"
  - The rule still needs a check
  wrong: 0
  fix: "A lock lets one in"
  decoys:
  - "A lock removes the data"
  replies:
  - piece: "A lock removes the data"
    note: "An AI says a lock speeds both up. Which step fails?"
- key: decision
  concept: os-locks
  kind: check
  dimension: application
  prompt: "What does a lock do?"
  reference_answer: "lets one thread in"
  difficulty: 2
  format: blanks
  text: "The answer is {{lets one thread in}}."
  decoys:
  - "runs both at once"
  replies:
  - piece: "runs both at once"
    note: "An AI says a lock speeds both up. Which step fails?"
- key: new-case
  concept: os-locks
  kind: check
  dimension: application
  format: numeric
  prompt: "Three threads, one lock. How many wait?"
  answer: 2
  tolerance: 0
  reference_answer: "Two wait."
  difficulty: 2
- key: another-trace
  concept: os-locks
  kind: check
  dimension: application
  format: choice
  case_of: trace
  prompt: "Two handlers update one counter. What stops both writing at once?"
  reference_answer: "A lock"
  difficulty: 2
  options:
  - text: "A lock"
    correct: true
  - text: "A faster core"
    note: "An AI says a lock speeds both up. Which step fails?"
- key: another-measure
  concept: os-locks
  kind: check
  dimension: application
  format: numeric
  case_of: measure
  prompt: "Smaller case. Two threads, one lock. How many can update at once?"
  answer: 1
  tolerance: 0
  reference_answer: "One in at a time."
  difficulty: 2
- key: another-repair
  concept: os-locks
  kind: check
  dimension: application
  format: numeric
  case_of: repair
  prompt: "A repaired count. Three threads, one lock. How many wait?"
  answer: 2
  tolerance: 0
  reference_answer: "Two wait."
  difficulty: 2
- key: another-decision
  concept: os-locks
  kind: check
  dimension: application
  format: numeric
  case_of: decision
  prompt: "Apply the decision. Three threads, one lock. How many wait?"
  answer: 2
  tolerance: 0
  reference_answer: "Two wait."
  difficulty: 2
- key: another-new-case
  concept: os-locks
  kind: check
  dimension: application
  format: numeric
  case_of: new-case
  prompt: "Three threads, one lock. How many wait?"
  answer: 2
  tolerance: 0
  reference_answer: "Two wait."
  difficulty: 2
- key: count
  concept: os-locks
  kind: end_check
  stage: recall
  dimension: recall
  prompt: "How many can update at once?"
  reference_answer: "One in at a time."
  difficulty: 2
  format: blanks
  typed: true
  text: "Answer {{1}}"
- key: reason
  concept: os-locks
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: "Which removes the race?"
  reference_answer: "The lock is the order."
  difficulty: 2
  format: choice
  options:
  - text: "A lock around the update"
    correct: true
  - text: "Two cores"
    note: "The lock is the order."
- key: elsewhere
  concept: os-locks
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: "A fresh setting. Three threads, one lock. How many wait?"
  answer: 2
  tolerance: 0
  reference_answer: "Two wait."
  difficulty: 2
- key: first
  concept: os-locks
  kind: end_check
  stage: apply
  dimension: application
  prompt: "One thread holds the lock. What does the second do?"
  reference_answer: "The second waits."
  difficulty: 2
  format: choice
  options:
  - text: "Waits"
    correct: true
  - text: "Updates anyway"
    note: "The second waits."
- key: sequence
  concept: os-locks
  kind: end_check
  dimension: application
  format: order
  prompt: Put the reasoning in order, starting with the given data.
  items:
  - Take the lock
  - Update
  - Release the lock
  reference_answer: Take the lock → Update → Release the lock
  difficulty: 2
  stage: apply
---

## Locks {#prediction}
<!-- locator: Locks -->
<!-- concept: os-locks -->
<!-- short -->

An AI says a lock makes both threads faster. What does it actually do?

### Try it
An AI says a lock makes both threads faster. What does it actually do?

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: os-locks -->
<!-- short -->

A lock lets one thread in at a time. The others wait. The race is gone. The wait is the cost.

### A closer look
<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: os-locks -->
<!-- short -->

**An AI says a lock speeds both up. Which step fails?**

Test the claim against the smallest example you can construct. Which step fails first?

What would change your mind: a single counterexample, or a number the claim left out.

<!-- task: repair -->

### Why the repair works
One in, the rest wait. Speed was not the point.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
What happens to the second thread while the first holds the lock?

## Locks {#read}
<!-- locator: Full text -->

**An AI says a lock makes both threads faster. What does it actually do?** A lock lets one thread in at a time. The others wait. The race is gone. The wait is the cost.

1. Take the lock
2. Update
3. Release the lock

**Two threads, one lock. How many can update at once?** One in at a time.

One in, the rest wait. Speed was not the point.

**What does a lock do?** lets one thread in

### Compare the outcomes
Faster was the wrong claim. A lock trades a race for a wait.

**Watch for this mistake.** An AI says a lock speeds both up. Which step fails?

**Think back.** What happens to the second thread while the first holds the lock?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?
