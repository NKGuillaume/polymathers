---
slug: net-07-dns-caching
title: DNS caching
objectives:
- How long is a cached answer reused?
- What does a move change?
concepts:
- net-dns-cache
exercises:
- key: trace
  concept: net-dns-cache
  kind: check
  dimension: application
  format: order
  prompt: Build the example in order. Start with the given data, then make the change and find the result.
  items:
  - Change the record
  - Wait for caches to expire
  - Then everyone sees it
  reference_answer: Change the record → Wait for caches to expire → Then everyone sees it
  difficulty: 2
- key: measure
  concept: net-dns-cache
  kind: check
  dimension: application
  format: numeric
  prompt: "A cache holds the old answer. Does a move clear it? Answer 0 for no."
  answer: 0
  tolerance: 0
  reference_answer: "It waits for expiry."
  difficulty: 2
- key: repair
  concept: net-dns-cache
  kind: check
  dimension: application
  prompt: Find the faulty line and replace it. Which change fixes the reasoning?
  reference_answer: "Caches keep the old answer until they expire"
  difficulty: 2
  format: fix
  lines:
  - "A move is instant"
  - "Caches keep the old answer until they expire"
  - The rule still needs a check
  wrong: 0
  fix: "Caches keep the old answer until they expire"
  decoys:
  - "Caching means no lookup"
  replies:
  - piece: "Caching means no lookup"
    note: "An AI says a move is instant. Which step fails?"
- key: decision
  concept: net-dns-cache
  kind: check
  dimension: application
  prompt: "What does a cache reuse?"
  reference_answer: "the old answer"
  difficulty: 2
  format: blanks
  text: "The answer is {{the old answer}}."
  decoys:
  - "nothing"
  replies:
  - piece: "nothing"
    note: "An AI says a move is instant. Which step fails?"
- key: new-case
  concept: net-dns-cache
  kind: check
  dimension: application
  format: numeric
  prompt: "Two visitors, one with a fresh cache and one with an old one. How many reach the new server?"
  answer: 1
  tolerance: 0
  reference_answer: "Only the fresh one."
  difficulty: 2
- key: another-trace
  concept: net-dns-cache
  kind: check
  dimension: application
  format: choice
  case_of: trace
  prompt: "The site moved. Half the visitors still reach the old server. What are they using?"
  reference_answer: "A cached answer"
  difficulty: 2
  options:
  - text: "A cached answer"
    correct: true
  - text: "The new record"
    note: "An AI says a move is instant. Which step fails?"
- key: another-measure
  concept: net-dns-cache
  kind: check
  dimension: application
  format: numeric
  case_of: measure
  prompt: "Smaller case. A cache holds the old answer. Does a move clear it? Answer 0 for no."
  answer: 0
  tolerance: 0
  reference_answer: "It waits for expiry."
  difficulty: 2
- key: another-repair
  concept: net-dns-cache
  kind: check
  dimension: application
  format: numeric
  case_of: repair
  prompt: "A repaired count. Two visitors, one with a fresh cache and one with an old one. How many reach the new server?"
  answer: 1
  tolerance: 0
  reference_answer: "Only the fresh one."
  difficulty: 2
- key: another-decision
  concept: net-dns-cache
  kind: check
  dimension: application
  format: numeric
  case_of: decision
  prompt: "Apply the decision. Two visitors, one with a fresh cache and one with an old one. How many reach the new server?"
  answer: 1
  tolerance: 0
  reference_answer: "Only the fresh one."
  difficulty: 2
- key: another-new-case
  concept: net-dns-cache
  kind: check
  dimension: application
  format: numeric
  case_of: new-case
  prompt: "Two visitors, one with a fresh cache and one with an old one. How many reach the new server?"
  answer: 1
  tolerance: 0
  reference_answer: "Only the fresh one."
  difficulty: 2
- key: count
  concept: net-dns-cache
  kind: end_check
  stage: recall
  dimension: recall
  prompt: "Does a move clear a cache? 0 for no."
  reference_answer: "It waits for expiry."
  difficulty: 2
  format: blanks
  typed: true
  text: "Answer {{0}}"
- key: reason
  concept: net-dns-cache
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: "Which visitor sees the new address?"
  reference_answer: "Expiry is the change."
  difficulty: 2
  format: choice
  options:
  - text: "One whose cache expired"
    correct: true
  - text: "One still holding the old answer"
    note: "Expiry is the change."
- key: elsewhere
  concept: net-dns-cache
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: "A fresh setting. Two visitors, one with a fresh cache and one with an old one. How many reach the new server?"
  answer: 1
  tolerance: 0
  reference_answer: "Only the fresh one."
  difficulty: 2
- key: first
  concept: net-dns-cache
  kind: end_check
  stage: apply
  dimension: application
  prompt: "You cut the expiry to a minute. What changes?"
  reference_answer: "Shorter expiry, sooner refresh."
  difficulty: 2
  format: choice
  options:
  - text: "Caches refresh sooner"
    correct: true
  - text: "Nothing"
    note: "Shorter expiry, sooner refresh."
- key: sequence
  concept: net-dns-cache
  kind: end_check
  dimension: application
  format: order
  prompt: Put the reasoning in order, starting with the given data.
  items:
  - Change the record
  - Wait for caches to expire
  - Then everyone sees it
  reference_answer: Change the record → Wait for caches to expire → Then everyone sees it
  difficulty: 2
  stage: apply
---

## DNS caching {#prediction}
<!-- locator: DNS caching -->
<!-- concept: net-dns-cache -->
<!-- short -->

An AI says a site move is instant for everyone. Why do half the visitors still reach the old server?

### Try it
An AI says a site move is instant for everyone. Why do half the visitors still reach the old server?

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: net-dns-cache -->
<!-- short -->

A cached answer is reused until it expires, even if the real answer changed. Half the visitors still hold the old one.

### A closer look
<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: net-dns-cache -->
<!-- short -->

**An AI says a move is instant. Which step fails?**

Test the claim against the smallest example you can construct. Which step fails first?

What would change your mind: a single counterexample, or a number the claim left out.

<!-- task: repair -->

### Why the repair works
Until it expires. A move does not clear every cache.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
What would make every visitor see the new address?

## DNS caching {#read}
<!-- locator: Full text -->

**An AI says a site move is instant for everyone. Why do half the visitors still reach the old server?** A cached answer is reused until it expires, even if the real answer changed. Half the visitors still hold the old one.

1. Change the record
2. Wait for caches to expire
3. Then everyone sees it

**A cache holds the old answer. Does a move clear it? Answer 0 for no.** It waits for expiry.

Until it expires. A move does not clear every cache.

**What does a cache reuse?** the old answer

### Compare the outcomes
Instant assumed no caches. The old answer lives until it expires.

**Watch for this mistake.** An AI says a move is instant. Which step fails?

**Think back.** What would make every visitor see the new address?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?
