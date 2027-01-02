---
slug: net-14-http-caching
title: HTTP caching
objectives:
- How long is a response reused?
- Who still holds the old copy?
concepts:
- net-http-cache
exercises:
- key: trace
  concept: net-http-cache
  kind: check
  dimension: application
  format: order
  prompt: Build the example in order. Start with the given data, then make the change and find the result.
  items:
  - Change the page
  - Wait for caches to go stale
  - Then everyone sees it
  reference_answer: Change the page → Wait for caches to go stale → Then everyone sees it
  difficulty: 2
- key: measure
  concept: net-http-cache
  kind: check
  dimension: application
  format: numeric
  prompt: "A cache is fresh. Does a fix clear it? Answer 0 for no."
  answer: 0
  tolerance: 0
  reference_answer: "It waits until stale."
  difficulty: 2
- key: repair
  concept: net-http-cache
  kind: check
  dimension: application
  prompt: Find the faulty line and replace it. Which change fixes the reasoning?
  reference_answer: "Caches hold the old copy until stale"
  difficulty: 2
  format: fix
  lines:
  - "A fix is instant"
  - "Caches hold the old copy until stale"
  - The rule still needs a check
  wrong: 0
  fix: "Caches hold the old copy until stale"
  decoys:
  - "Caching means no request"
  replies:
  - piece: "Caching means no request"
    note: "An AI says a fix is instant. Which step fails?"
- key: decision
  concept: net-http-cache
  kind: check
  dimension: application
  prompt: "What does a cache reuse?"
  reference_answer: "the old response"
  difficulty: 2
  format: blanks
  text: "The answer is {{the old response}}."
  decoys:
  - "nothing"
  replies:
  - piece: "nothing"
    note: "An AI says a fix is instant. Which step fails?"
- key: new-case
  concept: net-http-cache
  kind: check
  dimension: application
  format: numeric
  prompt: "You fixed a typo an hour ago. Some visitors still see it. What are they using?"
  answer: 1
  tolerance: 0
  reference_answer: "A cached copy. Answer 1."
  difficulty: 2
- key: another-trace
  concept: net-http-cache
  kind: check
  dimension: application
  format: choice
  case_of: trace
  prompt: "Who still holds the old copy an hour later?"
  reference_answer: "A visitor whose cache is still fresh"
  difficulty: 2
  options:
  - text: "A visitor whose cache is still fresh"
    correct: true
  - text: "The server"
    note: "An AI says a fix is instant. Which step fails?"
- key: another-measure
  concept: net-http-cache
  kind: check
  dimension: application
  format: numeric
  case_of: measure
  prompt: "Smaller case. A cache is fresh. Does a fix clear it? Answer 0 for no."
  answer: 0
  tolerance: 0
  reference_answer: "It waits until stale."
  difficulty: 2
- key: another-repair
  concept: net-http-cache
  kind: check
  dimension: application
  format: numeric
  case_of: repair
  prompt: "A repaired count. You fixed a typo an hour ago. Some visitors still see it. What are they using?"
  answer: 1
  tolerance: 0
  reference_answer: "A cached copy. Answer 1."
  difficulty: 2
- key: another-decision
  concept: net-http-cache
  kind: check
  dimension: application
  format: numeric
  case_of: decision
  prompt: "Apply the decision. You fixed a typo an hour ago. Some visitors still see it. What are they using?"
  answer: 1
  tolerance: 0
  reference_answer: "A cached copy. Answer 1."
  difficulty: 2
- key: another-new-case
  concept: net-http-cache
  kind: check
  dimension: application
  format: numeric
  case_of: new-case
  prompt: "You fixed a typo an hour ago. Some visitors still see it. What are they using?"
  answer: 1
  tolerance: 0
  reference_answer: "A cached copy. Answer 1."
  difficulty: 2
- key: count
  concept: net-http-cache
  kind: end_check
  stage: recall
  dimension: recall
  prompt: "Does a fix clear a fresh cache? 0 for no."
  reference_answer: "It waits until stale."
  difficulty: 2
  format: blanks
  typed: true
  text: "Answer {{0}}"
- key: reason
  concept: net-http-cache
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: "Which visitor sees the fix?"
  reference_answer: "Stale means fetch again."
  difficulty: 2
  format: choice
  options:
  - text: "One whose cache is stale"
    correct: true
  - text: "One whose cache is fresh"
    note: "Stale means fetch again."
- key: elsewhere
  concept: net-http-cache
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: "A fresh setting. You fixed a typo an hour ago. Some visitors still see it. What are they using?"
  answer: 1
  tolerance: 0
  reference_answer: "A cached copy. Answer 1."
  difficulty: 2
- key: first
  concept: net-http-cache
  kind: end_check
  stage: apply
  dimension: application
  prompt: "You set the page to expire in a minute. What changes?"
  reference_answer: "Shorter life, sooner refresh."
  difficulty: 2
  format: choice
  options:
  - text: "Caches refresh sooner"
    correct: true
  - text: "Nothing"
    note: "Shorter life, sooner refresh."
- key: sequence
  concept: net-http-cache
  kind: end_check
  dimension: application
  format: order
  prompt: Put the reasoning in order, starting with the given data.
  items:
  - Change the page
  - Wait for caches to go stale
  - Then everyone sees it
  reference_answer: Change the page → Wait for caches to go stale → Then everyone sees it
  difficulty: 2
  stage: apply
---

## HTTP caching {#prediction}
<!-- locator: HTTP caching -->
<!-- concept: net-http-cache -->
<!-- short -->

An AI says a fix is instant for every visitor. Why do some still see the old page?

### Try it
An AI says a fix is instant for every visitor. Why do some still see the old page?

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: net-http-cache -->
<!-- short -->

A cached response is reused until it is stale. Someone still holding a fresh cache sees the old page.

### A closer look
<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: net-http-cache -->
<!-- short -->

**An AI says a fix is instant. Which step fails?**

Test the claim against the smallest example you can construct. Which step fails first?

What would change your mind: a single counterexample, or a number the claim left out.

<!-- task: repair -->

### Why the repair works
Until it is stale. A fix does not clear every cache.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
Who could still hold the old copy?

## HTTP caching {#read}
<!-- locator: Full text -->

**An AI says a fix is instant for every visitor. Why do some still see the old page?** A cached response is reused until it is stale. Someone still holding a fresh cache sees the old page.

1. Change the page
2. Wait for caches to go stale
3. Then everyone sees it

**A cache is fresh. Does a fix clear it? Answer 0 for no.** It waits until stale.

Until it is stale. A fix does not clear every cache.

**What does a cache reuse?** the old response

### Compare the outcomes
Instant assumed no caches. Someone still holds the old copy.

**Watch for this mistake.** An AI says a fix is instant. Which step fails?

**Think back.** Who could still hold the old copy?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?
