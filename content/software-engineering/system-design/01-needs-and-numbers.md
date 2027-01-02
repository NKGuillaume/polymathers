---
slug: needs-and-numbers
title: Requirements and scope
objectives:
- The team has ten minutes before sketching a link service. What could change the architecture?
- Which acceptance test makes fast precise?
concepts:
- system-requirements
exercises:
- key: trace
  concept: system-requirements
  kind: check
  dimension: application
  format: order
  prompt: Order the steps to trace this case. Ask who may open a link.
  items:
  - Ask who may open a link
  - Restrict access to employees
  - Test a signed-out visitor for denial
  reference_answer: Ask who may open a link → Restrict access to employees → Test a signed-out visitor
    for denial
  difficulty: 2
- key: measure
  concept: system-requirements
  kind: check
  dimension: application
  format: numeric
  prompt: Private links must expire after 60 minutes. A link is 47 minutes old. Minutes left?
  answer: 13
  tolerance: 0
  reference_answer: Subtract the age from the lifetime.
  difficulty: 2
- key: repair
  concept: system-requirements
  kind: check
  dimension: application
  prompt: Which claim fails? Select it and choose the correction. Check what happens under load or failure.
  reference_answer: Without volumes there is no capacity target.
  difficulty: 2
  format: fix
  lines:
  - Spend the first ten minutes identifying users, the essential action and measurable limits
  - Pick ten database machines before asking how many links exist
  - Name what can wait and test a boundary before choosing infrastructure
  wrong: 1
  fix: Establish link count and peak lookups first
  decoys:
  - Decide from the requested launch date alone
  replies:
  - piece: Decide from the requested launch date alone
    note: Without volumes there is no capacity target. Two services can launch on the same date with very
      different traffic and privacy rules. Which test would expose that difference?
- key: decision
  concept: system-requirements
  kind: check
  dimension: application
  prompt: Which acceptance test makes fast precise?
  reference_answer: The first gives a measurable threshold.
  difficulty: 2
  format: blanks
  text: My decision is {{95 of 100 opens finish within 200 ms}}.
  decoys:
  - The home page feels quick
  replies:
  - piece: The home page feels quick
    note: The first gives a measurable threshold.
- key: new-case
  concept: system-requirements
  kind: check
  dimension: application
  prompt: A team promises 99 percent success. In 200 attempts how many failures are allowed?
  reference_answer: One percent of 200 is two.
  difficulty: 2
  format: numeric
  answer: 2
  tolerance: 0
- key: another-trace
  concept: system-requirements
  kind: check
  dimension: application
  prompt: The team has ten minutes before sketching a link service. What could change the architecture?
  reference_answer: Private links need authorization, peaks set capacity and expiry needs enforcement.
  difficulty: 2
  format: choice
  options:
  - text: Who can read links, peak traffic and expiry rules
    correct: true
  - text: Font, logo and button position
    note: Private links need authorization, peaks set capacity and expiry needs enforcement.
  case_of: trace
- key: another-measure
  concept: system-requirements
  kind: check
  dimension: application
  prompt: A contract allows 2 failed opens in 100. How many failures at most in 500 at the same rate?
  reference_answer: There are five groups of 100.
  difficulty: 2
  format: numeric
  answer: 10
  tolerance: 0
  case_of: measure
- key: another-repair
  kind: check
  case_of: repair
  format: numeric
  concept: system-requirements
  prompt: A launch must support four schools with 120 simultaneous readers each. If all schools peak together,
    how many concurrent readers must the test include?
  answer: 480
  tolerance: 0
  difficulty: 2
  dimension: application
  reference_answer: Sum the four overlapping groups.
- key: another-decision
  concept: system-requirements
  kind: check
  dimension: application
  prompt: Private links must expire after 60 minutes. A link is 47 minutes old. Minutes left?
  reference_answer: Subtract the age from the lifetime.
  difficulty: 2
  format: numeric
  answer: 13
  tolerance: 0
  case_of: decision
- key: another-new-case
  concept: system-requirements
  kind: check
  dimension: application
  prompt: A link must vanish exactly 24 hours after creation. A reader opens it 18 hours later. How many
    hours of validity remain?
  reference_answer: Subtract elapsed time from the agreed lifetime.
  difficulty: 3
  format: numeric
  answer: 6
  tolerance: 0
  case_of: new-case
- key: count
  concept: system-requirements
  kind: end_check
  stage: recall
  dimension: recall
  prompt: A contract allows 2 failed opens in 100. How many failures at most in 500 at the same rate?
  reference_answer: There are five groups of 100.
  difficulty: 2
  format: blanks
  typed: true
  text: Answer {{10}}
- key: reason
  concept: system-requirements
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: Which acceptance test makes fast precise?
  reference_answer: The first gives a measurable threshold.
  difficulty: 3
  format: choice
  options:
  - text: The home page feels quick
    note: The first gives a measurable threshold.
  - text: 95 of 100 opens finish within 200 ms
    correct: true
- key: elsewhere
  concept: system-requirements
  kind: end_check
  stage: transfer
  dimension: application
  prompt: A link must vanish exactly 24 hours after creation. A reader opens it 18 hours later. How many
    hours of validity remain?
  reference_answer: Subtract elapsed time from the agreed lifetime.
  difficulty: 3
  format: numeric
  answer: 6
  tolerance: 0
- key: first
  concept: system-requirements
  kind: end_check
  stage: apply
  dimension: application
  prompt: The team has ten minutes before sketching a link service. What could change the architecture?
  reference_answer: Private links need authorization, peaks set capacity and expiry needs enforcement.
  difficulty: 2
  format: choice
  options:
  - text: Who can read links, peak traffic and expiry rules
    correct: true
  - text: Font, logo and button position
    note: Private links need authorization, peaks set capacity and expiry needs enforcement.
- key: sequence
  concept: system-requirements
  kind: end_check
  dimension: application
  format: order
  prompt: Put the reasoning in order, starting with the given data.
  items:
  - Ask who may open a link
  - Restrict access to employees
  - Test a signed-out visitor for denial
  reference_answer: Ask who may open a link → Restrict access to employees → Test a signed-out visitor
    for denial
  difficulty: 2
  stage: apply
- key: challenge
  concept: system-requirements
  kind: check
  dimension: application
  difficulty: 3
  prompt: You have ten minutes to scope a link shortener. Pick the three questions whose answers change
    access, capacity or retention.
  reference_answer: Readers determine authorization. Peak demand determines capacity. Expiry determines
    how long mappings must remain usable.
  format: sort
  groups:
    Ask now:
    - Who can open a link?
    - How many opens at peak?
    - When must links expire?
    Defer:
    - What color is the copy button?
    - Which typeface labels the chart?
    - What should we name the repository?
- key: retry-challenge
  case_of: challenge
  concept: system-requirements
  kind: check
  dimension: application
  difficulty: 3
  prompt: A product permits one hour of use. A link was issued 35 minutes ago. How many usable minutes
    remain?
  reference_answer: Sixty minus thirty-five leaves twenty-five.
  format: numeric
  answer: 25
  tolerance: 0
retired:
- system-requirements-recall-1
- system-requirements-recall-2
- system-requirements-apply-1
- capacity-estimates-recall-1
- capacity-estimates-recall-2
- capacity-estimates-apply-1
- capacity-estimates-connect-1
- system-requirements-do-1
- system-requirements-do-2
- system-requirements-solve-3
- capacity-estimates-do-1
- capacity-estimates-do-2
- capacity-estimates-solve-3
- system-requirements-distinguish-1
- system-requirements-transfer-1
- capacity-estimates-distinguish-1
- capacity-estimates-transfer-1
---

## Requirements and scope {#prediction}
<!-- locator: Requirements and scope -->
<!-- concept: system-requirements -->
<!-- short -->

<!-- figure: 1 -->

### Try it
<!-- figure: 2 -->

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: system-requirements -->
<!-- short -->

Spend the first ten minutes identifying users, the essential action and measurable limits. A requirement says what must happen or how well it must work. Name what can wait and test a boundary before choosing infrastructure.

### A closer look
<!-- figure: 3 -->

<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: system-requirements -->
<!-- short -->

<!-- task: repair -->

### Why the repair works
Establish link count and peak lookups first. Without volumes there is no capacity target.

<!-- task: challenge -->

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
How would you test the exact instant a private link expires?

## Requirements and scope {#read}
<!-- locator: Full text -->

**The team has ten minutes before sketching a link service. What could change the architecture?** Private links need authorization, peaks set capacity and expiry needs enforcement.

Spend the first ten minutes identifying users, the essential action and measurable limits. A requirement says what must happen or how well it must work. Name what can wait and test a boundary before choosing infrastructure.

1. Ask who may open a link
2. Restrict access to employees
3. Test a signed-out visitor for denial

**Private links must expire after 60 minutes. A link is 47 minutes old. Minutes left?** Subtract the age from the lifetime.

Establish link count and peak lookups first. Without volumes there is no capacity target.

**Which acceptance test makes fast precise?** The first gives a measurable threshold.

**You have ten minutes to scope a link shortener. Pick the three questions whose answers change access, capacity or retention.** Readers determine authorization. Peak demand determines capacity. Expiry determines how long mappings must remain usable.

### Compare the outcomes
An employee-only link expires at noon. Which visitors may open it? Change one condition at a time.

1. 11:59 staff → Employee → Allow
2. 11:59 guest → Visitor → Deny access
3. 12:00 → Employee → Expired

**Watch for this mistake.** Two services can launch on the same date with very different traffic and privacy rules. Which test would expose that difference?

**Think back.** How would you test the exact instant a private link expires?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Google SRE book](https://sre.google/sre-book/table-of-contents/)
- [AWS Builders’ Library](https://aws.amazon.com/builders-library/)
