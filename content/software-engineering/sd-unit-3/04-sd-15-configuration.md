---
slug: sd-15-configuration
title: Configuration
objectives:
- What is the asset or decision here?
- Which check fails first if the claim is false?
concepts:
- configuration
exercises:
- key: trace
  concept: configuration
  kind: check
  dimension: application
  format: order
  prompt: Build the steps for adding a setting.
  items:
  - Name the difference the setting would capture
  - Name who needs that difference
  - Add the setting only if the difference is real
  - Hard-code it if only one value is ever used
  reference_answer: Name the difference the setting would capture → Name who needs that difference → Add the setting only if the difference is real → Hard-code it if only one value is ever used
  difficulty: 2
  decoys:
  - Add a setting for every value
  replies:
  - piece: Add a setting for every value
    note: Unused settings are complexity.
- key: measure
  concept: configuration
  kind: check
  dimension: application
  format: numeric
  prompt: "A system has twenty settings and two are ever changed. How many settings are unused?"
  answer: 18
  tolerance: 0
  reference_answer: "Eighteen."
  difficulty: 2
- key: repair
  concept: configuration
  kind: check
  dimension: application
  format: fix
  prompt: Find the faulty line and replace it.
  lines:
  - "More settings means more flexibility"
  - "Add a setting only for a real difference"
  - The rule still needs a test
  wrong: 0
  fix: "Add a setting only for a real difference"
  decoys:
  - "Make everything configurable"
  replies:
  - piece: "Make everything configurable"
    note: That is complexity without a user.
  reference_answer: "Add a setting only for a real difference"
  difficulty: 2
- key: decision
  concept: configuration
  kind: check
  dimension: application
  format: blanks
  prompt: "When should a value be a setting?"
  reference_answer: "when a real difference exists"
  difficulty: 2
  text: "Make it a setting {{when a real difference exists}}."
  decoys:
  - "always"
  replies:
  - piece: "always"
    note: Always is how unused settings appear.
- key: new-case
  concept: configuration
  kind: check
  dimension: application
  format: numeric
  prompt: "A second value never changes. How many settings should it be?"
  answer: 0
  tolerance: 0
  reference_answer: "None."
  difficulty: 2
- key: another-trace
  concept: configuration
  kind: check
  dimension: application
  format: choice
  case_of: trace
  prompt: "A setting has had one value for a year. What should it be?"
  reference_answer: "A constant"
  difficulty: 2
  options:
  - text: "A constant"
    correct: true
  - text: "A setting"
    note: "No one changes it."
- key: another-measure
  concept: configuration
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
  concept: configuration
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
  concept: configuration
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
  concept: configuration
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
  concept: configuration
  kind: end_check
  stage: distinguish
  dimension: application
  format: choice
  prompt: "Operators must set a value that never varies. What is extra?"
  reference_answer: "The setting"
  options:
  - text: "The setting"
    correct: true
  - text: "Nothing"
    note: "A constant would do."
  difficulty: 2
- key: elsewhere
  concept: configuration
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: "A new system hard-codes a value that never changes. How many unused settings does it add?"
  answer: 0
  tolerance: 0
  reference_answer: "None."
  difficulty: 2
- key: first
  concept: configuration
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "A system has many settings. What do you look for first?"
  reference_answer: "Which settings ever change"
  options:
  - text: "Which settings ever change"
    correct: true
  - text: "How many settings there are"
    note: "Count is not use."
  difficulty: 2
- key: recall
  concept: configuration
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  typed: true
  prompt: "Add a setting only for a real difference."
  reference_answer: "True"
  text: "Answer {{True}}"
  difficulty: 1
---

## Configuration {#prediction}
<!-- locator: Configuration -->
<!-- concept: configuration -->
<!-- short -->

An AI says more configuration is more flexible. What is the move?

### Try it
An AI says more configuration is more flexible. What is the move?

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: configuration -->
<!-- short -->

Configuration is complexity. Add it only when a real difference exists.

### A closer look
<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: configuration -->
<!-- short -->

**An AI says the obvious move works. Which check shows it fails?**

Test the claim against the smallest example you can construct. Which check fails first?

What would change your mind: a case where the obvious move stays safe, or a measurement that shows the secret or the decision stayed hidden.

<!-- task: repair -->

### Why the repair works
An unused setting is complexity someone must understand.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
Which check runs first, and what can still go wrong if it fails?

## Configuration {#read}
<!-- locator: Full text -->

**An AI says more configuration is more flexible. What is the move?** Configuration is complexity. Add it only when a real difference exists.

1. Name the difference the setting would capture
2. Name who needs that difference
3. Add the setting only if the difference is real
4. Hard-code it if only one value is ever used

**How many unchecked paths remain?** None, once every path runs the right check first.

### Compare the outcomes
A late check records the problem. An early check prevents it.

**Watch for this mistake.** Logging a failure and continuing still lets the action happen.

**Think back.** Does this value ever change?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?
