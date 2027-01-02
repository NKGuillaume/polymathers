---
slug: sd-20-obvious
title: Obvious code
objectives:
- What is the asset or decision here?
- Which check fails first if the claim is false?
concepts:
- obvious-code
exercises:
- key: trace
  concept: obvious-code
  kind: check
  dimension: application
  format: order
  prompt: Build the steps for making a block obvious.
  items:
  - Name what the block does
  - Name what a reader must reconstruct to see that
  - Rewrite so the action is visible
  - Check that a reader can verify it without notes
  reference_answer: Name what the block does → Name what a reader must reconstruct to see that → Rewrite so the action is visible → Check that a reader can verify it without notes
  difficulty: 2
  decoys:
  - Compress it into one clever line
  replies:
  - piece: Compress it into one clever line
    note: Clever forces the reader to reconstruct.
- key: measure
  concept: obvious-code
  kind: check
  dimension: application
  format: numeric
  prompt: "A reader must unpack three nested ternaries to see a price rule. How many obvious versions of that rule exist in the code?"
  answer: 0
  tolerance: 0
  reference_answer: "None."
  difficulty: 2
- key: repair
  concept: obvious-code
  kind: check
  dimension: application
  format: fix
  prompt: Find the faulty line and replace it.
  lines:
  - "Clever code is better"
  - "Code should be obvious enough to check"
  - The rule still needs a test
  wrong: 0
  fix: "Code should be obvious enough to check"
  decoys:
  - "Use the shortest form"
  replies:
  - piece: "Use the shortest form"
    note: Shortest is not obvious.
  reference_answer: "Code should be obvious enough to check"
  difficulty: 2
- key: decision
  concept: obvious-code
  kind: check
  dimension: application
  format: blanks
  prompt: "What makes code obvious?"
  reference_answer: "a reader can check it without reconstructing"
  difficulty: 2
  text: "Code is obvious when {{a reader can check it without reconstructing}}."
  decoys:
  - "it is the shortest form"
  replies:
  - piece: "it is the shortest form"
    note: Shortest can hide the rule.
- key: new-case
  concept: obvious-code
  kind: check
  dimension: application
  format: numeric
  prompt: "A second block names the rule in a variable. How many readers must unpack it?"
  answer: 0
  tolerance: 0
  reference_answer: "None."
  difficulty: 2
- key: another-trace
  concept: obvious-code
  kind: check
  dimension: application
  format: choice
  case_of: trace
  prompt: "A one-liner hides a business rule. What is missing?"
  reference_answer: "An obvious statement of the rule"
  difficulty: 2
  options:
  - text: "An obvious statement of the rule"
    correct: true
  - text: "More compression"
    note: "Compression hides it further."
- key: another-measure
  concept: obvious-code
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
  concept: obvious-code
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
  concept: obvious-code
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
  concept: obvious-code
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
  concept: obvious-code
  kind: end_check
  stage: distinguish
  dimension: application
  format: choice
  prompt: "A bug hid in a clever line for a week. What made it hard to see?"
  reference_answer: "The reader had to reconstruct the rule"
  options:
  - text: "The reader had to reconstruct the rule"
    correct: true
  - text: "The line was long"
    note: "Length is not the hiding."
  difficulty: 2
- key: elsewhere
  concept: obvious-code
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: "A new block states the rule in words a reader would use. How many reconstructions does it need?"
  answer: 0
  tolerance: 0
  reference_answer: "None."
  difficulty: 2
- key: first
  concept: obvious-code
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "A block is hard to review. What do you look for first?"
  reference_answer: "What the reader must reconstruct"
  options:
  - text: "What the reader must reconstruct"
    correct: true
  - text: "How many characters it has"
    note: "Characters are not clarity."
  difficulty: 2
- key: recall
  concept: obvious-code
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  typed: true
  prompt: "Code should be obvious enough to check without reconstructing."
  reference_answer: "True"
  text: "Answer {{True}}"
  difficulty: 1
---

## Obvious code {#prediction}
<!-- locator: Obvious code -->
<!-- concept: obvious-code -->
<!-- short -->

An AI says clever code is better code. What is the move?

### Try it
An AI says clever code is better code. What is the move?

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: obvious-code -->
<!-- short -->

Code should be obvious enough that a reader can check it without reconstructing your thinking.

### A closer look
<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: obvious-code -->
<!-- short -->

**An AI says the obvious move works. Which check shows it fails?**

Test the claim against the smallest example you can construct. Which check fails first?

What would change your mind: a case where the obvious move stays safe, or a measurement that shows the secret or the decision stayed hidden.

<!-- task: repair -->

### Why the repair works
A reviewer can only catch what they can see.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
Which check runs first, and what can still go wrong if it fails?

## Obvious code {#read}
<!-- locator: Full text -->

**An AI says clever code is better code. What is the move?** Code should be obvious enough that a reader can check it without reconstructing your thinking.

1. Name what the block does
2. Name what a reader must reconstruct to see that
3. Rewrite so the action is visible
4. Check that a reader can verify it without notes

**How many unchecked paths remain?** None, once every path runs the right check first.

### Compare the outcomes
A late check records the problem. An early check prevents it.

**Watch for this mistake.** Logging a failure and continuing still lets the action happen.

**Think back.** What must a reader reconstruct here?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?
