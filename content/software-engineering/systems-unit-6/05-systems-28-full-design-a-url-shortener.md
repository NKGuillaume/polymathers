---
slug: systems-28-full-design-a-url-shortener
title: 'Full design: a URL shortener'
objectives:
- A shortener serves 10000 opens per creation. Which path deserves the tightest read benchmark?
- An alias expires in 20 seconds and the normal cache lifetime is 60. What should cap this fill?
concepts:
- design-walkthrough
exercises:
- key: trace
  concept: design-walkthrough
  kind: check
  dimension: application
  format: order
  prompt: Order the steps to trace this case. POST a destination.
  items:
  - POST a destination
  - Insert an unused code
  - Resolve the code on GET
  reference_answer: POST a destination → Insert an unused code → Resolve the code on GET
  difficulty: 2
- key: measure
  concept: design-walkthrough
  kind: check
  dimension: application
  format: numeric
  prompt: Twenty new links per second each generate 150 opens in steady state. Average opens per second?
  answer: 3000
  tolerance: 0
  reference_answer: Multiply the creation rate by total opens per link.
  difficulty: 2
- key: repair
  concept: design-walkthrough
  kind: check
  dimension: application
  prompt: Which claim fails? Select it and choose the correction. Check what happens under load or failure.
  reference_answer: The original alias must keep its destination.
  difficulty: 2
  format: fix
  lines:
  - Create a unique short code with an atomic insert and retry a collision
  - Overwrite an existing alias on collision
  - Cache popular public mappings only within their remaining lifetime and invalidate edits
  wrong: 1
  fix: Retry generation after a uniqueness conflict
  decoys:
  - Redirect the existing owner to the new destination
  replies:
  - piece: Redirect the existing owner to the new destination
    note: The original alias must keep its destination. Redirecting sun to B breaks existing links. Make
      creation conditional on the code being free.
- key: decision
  concept: design-walkthrough
  kind: check
  dimension: application
  prompt: An alias expires in 20 seconds and the normal cache lifetime is 60. What should cap this fill?
  reference_answer: A cached redirect must honor expiry.
  difficulty: 2
  format: blanks
  text: My decision is {{20 seconds}}.
  decoys:
  - 60 seconds
  replies:
  - piece: 60 seconds
    note: A cached redirect must honor expiry.
- key: new-case
  concept: design-walkthrough
  kind: check
  dimension: application
  prompt: At 4000 lookups per second with 95 percent hits, how many source reads per second remain?
  reference_answer: Five percent miss.
  difficulty: 2
  format: numeric
  answer: 200
  tolerance: 0
- key: another-trace
  concept: design-walkthrough
  kind: check
  dimension: application
  prompt: A shortener serves 10000 opens per creation. Which path deserves the tightest read benchmark?
  reference_answer: Each mapping serves many redirects.
  difficulty: 2
  format: choice
  options:
  - text: Resolving a code
    correct: true
  - text: Choosing an alias during creation
    note: Each mapping serves many redirects.
  case_of: trace
- key: another-measure
  concept: design-walkthrough
  kind: check
  dimension: application
  prompt: Five thousand opens with 80 percent hits need how many source lookups?
  reference_answer: One fifth miss.
  difficulty: 2
  format: numeric
  answer: 1000
  tolerance: 0
  case_of: measure
- key: another-repair
  kind: check
  case_of: repair
  format: numeric
  concept: design-walkthrough
  prompt: Three code attempts collide before one new mapping succeeds. How many existing destinations
    should change?
  answer: 0
  tolerance: 0
  difficulty: 2
  dimension: application
  reference_answer: A failed conditional insertion leaves each original mapping intact.
- key: another-decision
  concept: design-walkthrough
  kind: check
  dimension: application
  prompt: Twenty new links per second each generate 150 opens in steady state. Average opens per second?
  reference_answer: Multiply the creation rate by total opens per link.
  difficulty: 2
  format: numeric
  answer: 3000
  tolerance: 0
  case_of: decision
- key: another-new-case
  concept: design-walkthrough
  kind: check
  dimension: application
  prompt: A short link can be reused from cache for 120 seconds by policy but expires in 45 seconds. By
    how many seconds must the proposed lifetime shrink?
  reference_answer: The remaining lifetime bounds reuse.
  difficulty: 3
  format: numeric
  answer: 75
  tolerance: 0
  case_of: new-case
- key: count
  concept: design-walkthrough
  kind: end_check
  stage: recall
  dimension: recall
  prompt: Five thousand opens with 80 percent hits need how many source lookups?
  reference_answer: One fifth miss.
  difficulty: 2
  format: blanks
  typed: true
  text: Answer {{1000}}
- key: reason
  concept: design-walkthrough
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: An alias expires in 20 seconds and the normal cache lifetime is 60. What should cap this fill?
  reference_answer: A cached redirect must honor expiry.
  difficulty: 3
  format: choice
  options:
  - text: 20 seconds
    correct: true
  - text: 60 seconds
    note: A cached redirect must honor expiry.
- key: elsewhere
  concept: design-walkthrough
  kind: end_check
  stage: transfer
  dimension: application
  prompt: A short link can be reused from cache for 120 seconds by policy but expires in 45 seconds. By
    how many seconds must the proposed lifetime shrink?
  reference_answer: The remaining lifetime bounds reuse.
  difficulty: 3
  format: numeric
  answer: 75
  tolerance: 0
- key: first
  concept: design-walkthrough
  kind: end_check
  stage: apply
  dimension: application
  prompt: A shortener serves 10000 opens per creation. Which path deserves the tightest read benchmark?
  reference_answer: Each mapping serves many redirects.
  difficulty: 2
  format: choice
  options:
  - text: Resolving a code
    correct: true
  - text: Choosing an alias during creation
    note: Each mapping serves many redirects.
- key: sequence
  concept: design-walkthrough
  kind: end_check
  dimension: application
  format: order
  prompt: Put the reasoning in order, starting with the given data.
  items:
  - POST a destination
  - Insert an unused code
  - Resolve the code on GET
  reference_answer: POST a destination → Insert an unused code → Resolve the code on GET
  difficulty: 2
  stage: apply
---

## Full design: a URL shortener {#prediction}
<!-- locator: Full design: a URL shortener -->
<!-- concept: design-walkthrough -->
<!-- short -->

<!-- figure: 1 -->

### Try it
<!-- figure: 2 -->

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: design-walkthrough -->
<!-- short -->

Create a unique short code with an atomic insert and retry a collision. Resolve by code, check expiry and return a redirect. Cache popular public mappings only within their remaining lifetime and invalidate edits.

### A closer look
<!-- figure: 3 -->

<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: design-walkthrough -->
<!-- short -->

<!-- task: repair -->

### Why the repair works
Retry generation after a uniqueness conflict. The original alias must keep its destination.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
Between checking a code and saving it, what can a second writer do?

## Full design: a URL shortener {#read}
<!-- locator: Full text -->

**A shortener serves 10000 opens per creation. Which path deserves the tightest read benchmark?** Each mapping serves many redirects.

Create a unique short code with an atomic insert and retry a collision. Resolve by code, check expiry and return a redirect. Cache popular public mappings only within their remaining lifetime and invalidate edits.

1. POST a destination
2. Insert an unused code
3. Resolve the code on GET

**Twenty new links per second each generate 150 opens in steady state. Average opens per second?** Multiply the creation rate by total opens per link.

Retry generation after a uniqueness conflict. The original alias must keep its destination.

**An alias expires in 20 seconds and the normal cache lifetime is 60. What should cap this fill?** A cached redirect must honor expiry.

### Compare the outcomes
Code sun already points to page A. Create a link for page B and try sun first. What survives each step?

1. Try sun → Unique conflict → A unchanged
2. Try moon → Insert succeeds → B at moon
3. Read sun → Original mapping → Still A

**Watch for this mistake.** Redirecting sun to B breaks existing links. Make creation conditional on the code being free.

**Think back.** Between checking a code and saving it, what can a second writer do?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Google SRE book](https://sre.google/sre-book/table-of-contents/)
- [AWS Builders’ Library](https://aws.amazon.com/builders-library/)
