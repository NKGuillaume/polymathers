---
slug: sd-21-when-to-comment
title: When to comment
objectives:
- What is the asset or decision here?
- Which check fails first if the claim is false?
concepts:
- comments
exercises:
- key: trace
  concept: comments
  kind: check
  dimension: application
  format: order
  prompt: Build the steps for capturing a why.
  items:
  - Notice a decision that is not obvious
  - Write the why while you still know it
  - Place it next to the decision
  - Update it if the decision changes
  reference_answer: Notice a decision that is not obvious → Write the why while you still know it → Place it next to the decision → Update it if the decision changes
  difficulty: 2
  decoys:
  - Plan to comment later
  replies:
  - piece: Plan to comment later
    note: Later you will have forgotten the why.
- key: measure
  concept: comments
  kind: check
  dimension: application
  format: numeric
  prompt: "A non-obvious timeout was added with no comment. How many future readers will know why it is 30 seconds?"
  answer: 0
  tolerance: 0
  reference_answer: "None."
  difficulty: 2
- key: repair
  concept: comments
  kind: check
  dimension: application
  format: fix
  prompt: Find the faulty line and replace it.
  lines:
  - "Add comments at the end"
  - "Write the why when you learn it"
  - The rule still needs a test
  wrong: 0
  fix: "Write the why when you learn it"
  decoys:
  - "Leave a TODO to comment"
  replies:
  - piece: "Leave a TODO to comment"
    note: A TODO is not the why.
  reference_answer: "Write the why when you learn it"
  difficulty: 2
- key: decision
  concept: comments
  kind: check
  dimension: application
  format: blanks
  prompt: "When should you write a why comment?"
  reference_answer: "when you learn the why"
  difficulty: 2
  text: "Write the why {{when you learn it}}."
  decoys:
  - "at the end"
  replies:
  - piece: "at the end"
    note: By the end you may have forgotten.
- key: new-case
  concept: comments
  kind: check
  dimension: application
  format: numeric
  prompt: "A second decision is commented when it is made. How many readers can see the why?"
  answer: 1
  tolerance: 0
  reference_answer: "The ones who read the comment."
  difficulty: 2
- key: another-trace
  concept: comments
  kind: check
  dimension: application
  format: choice
  case_of: trace
  prompt: "You just chose 30 seconds for a reason that is not in the code. What do you do?"
  reference_answer: "Write the why now"
  difficulty: 2
  options:
  - text: "Write the why now"
    correct: true
  - text: "Remember it for later"
    note: "Later it will be gone."
- key: another-measure
  concept: comments
  kind: check
  dimension: application
  format: numeric
  case_of: measure
  prompt: "After the fix, how many of the bad paths remain?"
  answer: 0
  tolerance: 0
  reference_answer: "None."
  difficulty: 2
- key: another-repair
  concept: comments
  kind: check
  dimension: application
  format: numeric
  case_of: repair
  prompt: "After the repair, how many callers still see the secret or the decision?"
  answer: 0
  tolerance: 0
  reference_answer: "None."
  difficulty: 2
- key: another-decision
  concept: comments
  kind: check
  dimension: application
  format: numeric
  case_of: decision
  prompt: "Apply the decision. How many places still skip the check?"
  answer: 0
  tolerance: 0
  reference_answer: "None."
  difficulty: 2
- key: another-new-case
  concept: comments
  kind: check
  dimension: application
  format: numeric
  case_of: new-case
  prompt: "A third path appears. How many of them skip the check?"
  answer: 0
  tolerance: 0
  reference_answer: "None."
  difficulty: 2
- key: reason
  concept: comments
  kind: end_check
  stage: distinguish
  dimension: application
  format: choice
  prompt: "No one knows why a constant exists. What was skipped?"
  reference_answer: "Writing the why when it was decided"
  options:
  - text: "Writing the why when it was decided"
    correct: true
  - text: "Nothing"
    note: "The why was known then."
  difficulty: 2
- key: elsewhere
  concept: comments
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: "A new constant is commented with its why. How many readers must guess?"
  answer: 0
  tolerance: 0
  reference_answer: "None."
  difficulty: 2
- key: first
  concept: comments
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "A constant looks arbitrary. What do you look for first?"
  reference_answer: "Whether the why was written down"
  options:
  - text: "Whether the why was written down"
    correct: true
  - text: "Whether the number is round"
    note: "Round is not a reason."
  difficulty: 2
- key: recall
  concept: comments
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  typed: true
  prompt: "Write the why when you learn it."
  reference_answer: "True"
  text: "Answer {{True}}"
  difficulty: 1
---

## When to comment {#prediction}
<!-- locator: When to comment -->
<!-- concept: comments -->
<!-- short -->

An AI says comments should be added at the end. What is the move?

### Try it
An AI says comments should be added at the end. What is the move?

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: comments -->
<!-- short -->

Write the comment when you learn the why, because that is when you know it.

### A closer look
<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: comments -->
<!-- short -->

**An AI says the obvious move works. Which check shows it fails?**

Test the claim against the smallest example you can construct. Which check fails first?

What would change your mind: a case where the obvious move stays safe, or a measurement that shows the secret or the decision stayed hidden.

<!-- task: repair -->

### Why the repair works
The moment you know the why is the moment you can record it.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
Which check runs first, and what can still go wrong if it fails?

## When to comment {#read}
<!-- locator: Full text -->

**An AI says comments should be added at the end. What is the move?** Write the comment when you learn the why, because that is when you know it.

1. Notice a decision that is not obvious
2. Write the why while you still know it
3. Place it next to the decision
4. Update it if the decision changes

**How many unchecked paths remain?** None, once every path runs the right check first.

### Compare the outcomes
A late check records the problem. An early check prevents it.

**Watch for this mistake.** Logging a failure and continuing still lets the action happen.

**Think back.** Will a future reader know why this value was chosen?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?
