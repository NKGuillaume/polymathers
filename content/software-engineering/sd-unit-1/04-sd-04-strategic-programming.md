---
slug: sd-04-strategic-programming
title: Strategic programming
objectives:
- What is the asset or decision here?
- Which check fails first if the claim is false?
concepts:
- strategic-programming
exercises:
- key: trace
  concept: strategic-programming
  kind: check
  dimension: application
  format: order
  prompt: Build the steps for a change that will happen again.
  items:
  - Name the change
  - Name how many times it will happen
  - Spend a little now to make the next one smaller
  - Check that the next change touches fewer places
  reference_answer: Name the change → Name how many times it will happen → Spend a little now to make the next one smaller → Check that the next change touches fewer places
  difficulty: 2
  decoys:
  - Ship it and leave the copies
  replies:
  - piece: Ship it and leave the copies
    note: The next change still touches every copy.
- key: measure
  concept: strategic-programming
  kind: check
  dimension: application
  format: numeric
  prompt: "A rule will change three more times and lives in four places. How many edits does the next change need?"
  answer: 4
  tolerance: 0
  reference_answer: "Four, until the rule is in one place."
  difficulty: 2
- key: repair
  concept: strategic-programming
  kind: check
  dimension: application
  format: fix
  prompt: Find the faulty line and replace it.
  lines:
  - "Ship the feature and clean it later"
  - "Invest a little now so the next change is smaller"
  - The rule still needs a test
  wrong: 0
  fix: "Invest a little now so the next change is smaller"
  decoys:
  - "Copy the rule to ship faster"
  replies:
  - piece: "Copy the rule to ship faster"
    note: The copy makes the next change larger.
  reference_answer: "Invest a little now so the next change is smaller"
  difficulty: 2
- key: decision
  concept: strategic-programming
  kind: check
  dimension: application
  format: blanks
  prompt: "When should you spend time on the design?"
  reference_answer: "before the next change"
  difficulty: 2
  text: "Spend a little on the design {{before the next change}}."
  decoys:
  - "after all the changes"
  replies:
  - piece: "after all the changes"
    note: Then every change paid the full cost.
- key: new-case
  concept: strategic-programming
  kind: check
  dimension: application
  format: numeric
  prompt: "A second rule will change twice and lives in one place. How many places does the next change touch?"
  answer: 1
  tolerance: 0
  reference_answer: "One."
  difficulty: 2
- key: another-trace
  concept: strategic-programming
  kind: check
  dimension: application
  format: choice
  case_of: trace
  prompt: "A change will happen again. What do you do now?"
  reference_answer: "Make the next one smaller"
  difficulty: 2
  options:
  - text: "Make the next one smaller"
    correct: true
  - text: "Copy it and ship"
    note: "The copy makes the next one larger."
- key: another-measure
  concept: strategic-programming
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
  concept: strategic-programming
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
  concept: strategic-programming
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
  concept: strategic-programming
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
  concept: strategic-programming
  kind: end_check
  stage: distinguish
  dimension: application
  format: choice
  prompt: "The same change cost more each time. What was missing?"
  reference_answer: "An investment that shrinks the next change"
  options:
  - text: "An investment that shrinks the next change"
    correct: true
  - text: "More copies"
    note: "Copies make it larger."
  difficulty: 2
- key: elsewhere
  concept: strategic-programming
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: "A new rule lives in one place. How many places does its next change touch?"
  answer: 0
  tolerance: 0
  reference_answer: "None."
  difficulty: 2
- key: first
  concept: strategic-programming
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "A change keeps getting harder. What do you look for first?"
  reference_answer: "Whether the decision is in one place"
  options:
  - text: "Whether the decision is in one place"
    correct: true
  - text: "Whether the feature shipped"
    note: "Shipping does not shrink the next change."
  difficulty: 2
- key: recall
  concept: strategic-programming
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  typed: true
  prompt: "Invest a little now so the next change is smaller."
  reference_answer: "True"
  text: "Answer {{True}}"
  difficulty: 1
---

## Strategic programming {#prediction}
<!-- locator: Strategic programming -->
<!-- concept: strategic-programming -->
<!-- short -->

An AI says ship the feature, clean it later. What is the move?

### Try it
An AI says ship the feature, clean it later. What is the move?

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: strategic-programming -->
<!-- short -->

Invest a little in the design now so the next change is smaller.

### A closer look
<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: strategic-programming -->
<!-- short -->

**An AI says the obvious move works. Which check shows it fails?**

Test the claim against the smallest example you can construct. Which check fails first?

What would change your mind: a case where the obvious move stays safe, or a measurement that shows the secret or the decision stayed hidden.

<!-- task: repair -->

### Why the repair works
A decision in one place makes every future change smaller.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
Which check runs first, and what can still go wrong if it fails?

## Strategic programming {#read}
<!-- locator: Full text -->

**An AI says ship the feature, clean it later. What is the move?** Invest a little in the design now so the next change is smaller.

1. Name the change
2. Name how many times it will happen
3. Spend a little now to make the next one smaller
4. Check that the next change touches fewer places

**How many unchecked paths remain?** None, once every path runs the right check first.

### Compare the outcomes
A late check records the problem. An early check prevents it.

**Watch for this mistake.** Logging a failure and continuing still lets the action happen.

**Think back.** Will this change happen again?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?
