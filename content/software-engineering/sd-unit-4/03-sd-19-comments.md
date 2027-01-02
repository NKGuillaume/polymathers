---
slug: sd-19-comments
title: Comments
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
  prompt: Build the steps for deciding whether to comment.
  items:
  - Name what the reader cannot see in the code
  - Write that if it is a why or a constraint
  - Delete the comment if it only repeats the code
  - Check that the comment stays true when the code changes
  reference_answer: Name what the reader cannot see in the code → Write that if it is a why or a constraint → Delete the comment if it only repeats the code → Check that the comment stays true when the code changes
  difficulty: 2
  decoys:
  - Comment every line
  replies:
  - piece: Comment every line
    note: A comment that repeats the code adds noise.
- key: measure
  concept: comments
  kind: check
  dimension: application
  format: numeric
  prompt: "A comment says i = i + 1 above a line that adds one. How many new facts does it add?"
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
  - "Comment every line"
  - "Comment only what the code cannot say"
  - The rule still needs a test
  wrong: 0
  fix: "Comment only what the code cannot say"
  decoys:
  - "Repeat the code in the comment"
  replies:
  - piece: "Repeat the code in the comment"
    note: Repetition drifts from the code.
  reference_answer: "Comment only what the code cannot say"
  difficulty: 2
- key: decision
  concept: comments
  kind: check
  dimension: application
  format: blanks
  prompt: "What belongs in a comment?"
  reference_answer: "what the code cannot say"
  difficulty: 2
  text: "A comment should say {{what the code cannot say}}."
  decoys:
  - "what the code already says"
  replies:
  - piece: "what the code already says"
    note: That repeats and drifts.
- key: new-case
  concept: comments
  kind: check
  dimension: application
  format: numeric
  prompt: "A second comment explains why a timeout is 30 seconds. How many readers could get that from the number alone?"
  answer: 0
  tolerance: 0
  reference_answer: "None."
  difficulty: 2
- key: another-trace
  concept: comments
  kind: check
  dimension: application
  format: choice
  case_of: trace
  prompt: "A comment repeats the method name. What should happen to it?"
  reference_answer: "Delete it"
  difficulty: 2
  options:
  - text: "Delete it"
    correct: true
  - text: "Keep it"
    note: "It adds nothing."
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
  prompt: "A comment and the code disagree. What went wrong?"
  reference_answer: "The comment repeated something the code already said, then drifted"
  options:
  - text: "The comment repeated something the code already said, then drifted"
    correct: true
  - text: "Nothing"
    note: "A why comment is less likely to drift."
  difficulty: 2
- key: elsewhere
  concept: comments
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: "A new comment explains a non-obvious constraint. How many readers could see that constraint in the code?"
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
  prompt: "A comment exists. What do you look for first?"
  reference_answer: "Whether it says something the code cannot"
  options:
  - text: "Whether it says something the code cannot"
    correct: true
  - text: "Whether it is long"
    note: "Length is not value."
  difficulty: 2
- key: recall
  concept: comments
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  typed: true
  prompt: "A comment should say what the code cannot."
  reference_answer: "True"
  text: "Answer {{True}}"
  difficulty: 1
---

## Comments {#prediction}
<!-- locator: Comments -->
<!-- concept: comments -->
<!-- short -->

An AI says good code needs no comments. What is the move?

### Try it
An AI says good code needs no comments. What is the move?

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: comments -->
<!-- short -->

A comment should say what the code cannot: why, or a constraint the code does not show.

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
A why or a constraint stays useful. A repeat drifts.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
Which check runs first, and what can still go wrong if it fails?

## Comments {#read}
<!-- locator: Full text -->

**An AI says good code needs no comments. What is the move?** A comment should say what the code cannot: why, or a constraint the code does not show.

1. Name what the reader cannot see in the code
2. Write that if it is a why or a constraint
3. Delete the comment if it only repeats the code
4. Check that the comment stays true when the code changes

**How many unchecked paths remain?** None, once every path runs the right check first.

### Compare the outcomes
A late check records the problem. An early check prevents it.

**Watch for this mistake.** Logging a failure and continuing still lets the action happen.

**Think back.** Does this comment add a fact the code lacks?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?
