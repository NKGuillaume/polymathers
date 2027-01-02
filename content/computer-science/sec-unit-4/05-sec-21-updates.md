---
slug: sec-21-updates
title: Updates and known flaws
objectives:
- What is the asset or decision here?
- Which check fails first if the claim is false?
concepts:
- security-assets
exercises:
- key: trace
  concept: security-assets
  kind: check
  dimension: application
  format: order
  prompt: Build the steps for a known flaw.
  items:
  - Name the part that has the flaw
  - Name what an attacker can do with it
  - Update the part or isolate it
  - Check that the flaw is no longer reachable
  reference_answer: Name the part that has the flaw → Name what an attacker can do with it → Update the part or isolate it → Check that the flaw is no longer reachable
  difficulty: 2
  decoys:
  - Leave it because it works
  replies:
  - piece: Leave it because it works
    note: Working does not mean safe.
- key: measure
  concept: security-assets
  kind: check
  dimension: application
  format: numeric
  prompt: "A known flaw has a public fix. How many days should the part stay reachable without the fix?"
  answer: 0
  tolerance: 0
  reference_answer: "None."
  difficulty: 2
- key: repair
  concept: security-assets
  kind: check
  dimension: application
  format: fix
  prompt: Find the faulty line and replace it.
  lines:
  - "Old software is fine if it works"
  - "Update or isolate the part with the known flaw"
  - The rule still needs a test
  wrong: 0
  fix: "Update or isolate the part with the known flaw"
  decoys:
  - "Wait for the next release cycle"
  replies:
  - piece: "Wait for the next release cycle"
    note: The flaw is already public.
  reference_answer: "Update or isolate the part with the known flaw"
  difficulty: 2
- key: decision
  concept: security-assets
  kind: check
  dimension: application
  format: blanks
  prompt: "What is the move for a known flaw?"
  reference_answer: "update or isolate"
  difficulty: 2
  text: "For a known flaw, {{update or isolate}}."
  decoys:
  - "wait"
  replies:
  - piece: "wait"
    note: Waiting leaves the map in place.
- key: new-case
  concept: security-assets
  kind: check
  dimension: application
  format: numeric
  prompt: "A second part has a known flaw. How many of those parts should stay reachable without a fix?"
  answer: 0
  tolerance: 0
  reference_answer: "None."
  difficulty: 2
- key: another-trace
  concept: security-assets
  kind: check
  dimension: application
  format: choice
  case_of: trace
  prompt: "A public fix exists for a flaw. What is the move?"
  reference_answer: "Update or isolate"
  difficulty: 2
  options:
  - text: "Update or isolate"
    correct: true
  - text: "Wait"
    note: "The flaw is already known."
- key: another-measure
  concept: security-assets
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
  concept: security-assets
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
  concept: security-assets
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
  concept: security-assets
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
  concept: security-assets
  kind: end_check
  stage: distinguish
  dimension: application
  format: choice
  prompt: "An attacker used a known flaw. What was missing?"
  reference_answer: "The update or the isolation"
  options:
  - text: "The update or the isolation"
    correct: true
  - text: "A longer uptime"
    note: "Uptime is not a fix."
  difficulty: 2
- key: elsewhere
  concept: security-assets
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: "A new part has a known flaw and no fix applied. How many of those flaws are still reachable?"
  answer: 0
  tolerance: 0
  reference_answer: "None."
  difficulty: 2
- key: first
  concept: security-assets
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "A known flaw is public. What do you look for first?"
  reference_answer: "Whether the part was updated or isolated"
  options:
  - text: "Whether the part was updated or isolated"
    correct: true
  - text: "Whether the part still starts"
    note: "Starting is not safety."
  difficulty: 2
- key: recall
  concept: security-assets
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  typed: true
  prompt: "A known flaw is a map. Update or isolate the part."
  reference_answer: "True"
  text: "Answer {{True}}"
  difficulty: 1
---

## Updates and known flaws {#prediction}
<!-- locator: Updates and known flaws -->
<!-- concept: security-assets -->
<!-- short -->

An AI says old software is fine if it works. What is the move?

### Try it
An AI says old software is fine if it works. What is the move?

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: security-assets -->
<!-- short -->

A known flaw is a map. Update or isolate the part that has it.

### A closer look
<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: security-assets -->
<!-- short -->

**An AI says the obvious move works. Which check shows it fails?**

Test the claim against the smallest example you can construct. Which check fails first?

What would change your mind: a case where the obvious move stays safe, or a measurement that shows the secret or the decision stayed hidden.

<!-- task: repair -->

### Why the repair works
A public flaw tells an attacker exactly where to look.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
Which check runs first, and what can still go wrong if it fails?

## Updates and known flaws {#read}
<!-- locator: Full text -->

**An AI says old software is fine if it works. What is the move?** A known flaw is a map. Update or isolate the part that has it.

1. Name the part that has the flaw
2. Name what an attacker can do with it
3. Update the part or isolate it
4. Check that the flaw is no longer reachable

**How many unchecked paths remain?** None, once every path runs the right check first.

### Compare the outcomes
A late check records the problem. An early check prevents it.

**Watch for this mistake.** Logging a failure and continuing still lets the action happen.

**Think back.** Is this known flaw still reachable?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?
