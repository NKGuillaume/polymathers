---
slug: dsa-30-memoization-save-repeated-answers
title: 'Memoization: save repeated answers'
objectives:
- Different routes reach exactly the same remaining problem. Can a deterministic answer be reused?
- If every state is visited once, what does memoization save?
concepts:
- dsa-saved-results
exercises:
- key: trace
  concept: dsa-saved-results
  kind: check
  dimension: application
  format: order
  prompt: Order the steps to trace this case. Request cost for state 5.
  items:
  - Request cost for state 5
  - Compute and store 12
  - Return 12 on the next request for 5
  reference_answer: Request cost for state 5 → Compute and store 12 → Return 12 on the next request for
    5
  difficulty: 2
- key: measure
  concept: dsa-saved-results
  kind: check
  dimension: application
  format: numeric
  prompt: An empty cache sees state keys 2, 5, 2, 3, 5. Without eviction how many distinct computations?
  answer: 3
  tolerance: 0
  reference_answer: Only keys 2, 5 and 3 miss.
  difficulty: 2
- key: repair
  concept: dsa-saved-results
  kind: check
  dimension: application
  prompt: Which claim fails? Select it and choose the correction. Check the algorithm against a boundary
    case.
  reference_answer: Zero may be a correct answer for an impossible route count.
  difficulty: 2
  format: fix
  lines:
  - Treat a saved zero as a cache miss
  - Memoization stores a computed result under a key describing its inputs
  - Distinguish an absent entry from a valid zero
  wrong: 0
  fix: Check whether the key exists
  decoys:
  - Store positive answers only
  replies:
  - piece: Store positive answers only
    note: Zero may be a correct answer for an impossible route count. The second request for 5 should
      read the stored value. A different state still needs work.
- key: decision
  concept: dsa-saved-results
  kind: check
  dimension: application
  prompt: If every state is visited once, what does memoization save?
  reference_answer: There are no overlapping calls.
  difficulty: 2
  format: blanks
  text: My decision is {{No repeated computation}}.
  decoys:
  - Every computation
  replies:
  - piece: Every computation
    note: There are no overlapping calls.
- key: new-case
  concept: dsa-saved-results
  kind: check
  dimension: application
  prompt: A game evaluates 40 calls over 9 distinct states, each evaluated once. How many calls reuse
    an answer?
  reference_answer: Subtract nine computations from forty calls.
  difficulty: 2
  format: numeric
  answer: 31
  tolerance: 0
- key: another-trace
  concept: dsa-saved-results
  kind: check
  dimension: application
  prompt: Different routes reach exactly the same remaining problem. Can a deterministic answer be reused?
  reference_answer: Identical inputs and rules yield the same result.
  difficulty: 2
  format: choice
  options:
  - text: Yes, with the same full state
    correct: true
  - text: Never
    note: Identical inputs and rules yield the same result.
  case_of: trace
- key: another-measure
  concept: dsa-saved-results
  kind: check
  dimension: application
  prompt: An empty cache sees 7, 7, 7. How many hits?
  reference_answer: The first lookup fills the cache.
  difficulty: 2
  format: numeric
  answer: 2
  tolerance: 0
  case_of: measure
- key: another-repair
  kind: check
  case_of: repair
  format: numeric
  concept: dsa-saved-results
  prompt: An empty cache records every result including zero. For requests A, A, B, A, how many computations
    run without eviction?
  answer: 2
  tolerance: 0
  difficulty: 2
  dimension: application
  reference_answer: Only the first request for each key misses.
- key: another-decision
  concept: dsa-saved-results
  kind: check
  dimension: application
  prompt: An empty cache sees state keys 2, 5, 2, 3, 5. Without eviction how many distinct computations?
  reference_answer: Only keys 2, 5 and 3 miss.
  difficulty: 2
  format: numeric
  answer: 3
  tolerance: 0
  case_of: decision
- key: another-new-case
  concept: dsa-saved-results
  kind: check
  dimension: application
  prompt: Starting empty, an unlimited cache receives states A, B, A, C, B, A. How many computations are
    avoided?
  reference_answer: Only first visits compute, including a legitimate zero result.
  difficulty: 3
  format: numeric
  answer: 3
  tolerance: 0
  case_of: new-case
- key: count
  concept: dsa-saved-results
  kind: end_check
  stage: recall
  dimension: recall
  prompt: An empty cache sees 7, 7, 7. How many hits?
  reference_answer: The first lookup fills the cache.
  difficulty: 2
  format: blanks
  typed: true
  text: Answer {{2}}
- key: reason
  concept: dsa-saved-results
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: If every state is visited once, what does memoization save?
  reference_answer: There are no overlapping calls.
  difficulty: 3
  format: choice
  options:
  - text: Every computation
    note: There are no overlapping calls.
  - text: No repeated computation
    correct: true
- key: elsewhere
  concept: dsa-saved-results
  kind: end_check
  stage: transfer
  dimension: application
  prompt: Starting empty, an unlimited cache receives states A, B, A, C, B, A. How many computations are
    avoided?
  reference_answer: Only first visits compute, including a legitimate zero result.
  difficulty: 3
  format: numeric
  answer: 3
  tolerance: 0
- key: first
  concept: dsa-saved-results
  kind: end_check
  stage: apply
  dimension: application
  prompt: Different routes reach exactly the same remaining problem. Can a deterministic answer be reused?
  reference_answer: Identical inputs and rules yield the same result.
  difficulty: 2
  format: choice
  options:
  - text: Yes, with the same full state
    correct: true
  - text: Never
    note: Identical inputs and rules yield the same result.
- key: sequence
  concept: dsa-saved-results
  kind: end_check
  dimension: application
  format: order
  prompt: Put the reasoning in order, starting with the given data.
  items:
  - Request cost for state 5
  - Compute and store 12
  - Return 12 on the next request for 5
  reference_answer: Request cost for state 5 → Compute and store 12 → Return 12 on the next request for
    5
  difficulty: 2
  stage: apply
---

## Memoization: save repeated answers {#prediction}
<!-- locator: Memoization: save repeated answers -->
<!-- concept: dsa-saved-results -->
<!-- short -->

<!-- figure: 1 -->

### Try it
<!-- figure: 2 -->

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: dsa-saved-results -->
<!-- short -->

Memoization stores a computed result under a key describing its inputs. Look up the key before recursing and save the completed answer. Distinguish an absent entry from a valid zero.

<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: dsa-saved-results -->
<!-- short -->

<!-- task: repair -->

### Why the repair works
Check whether the key exists. Zero may be a correct answer for an impossible route count.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
When could a cached result become unsafe to reuse?

## Memoization: save repeated answers {#read}
<!-- locator: Full text -->

**Different routes reach exactly the same remaining problem. Can a deterministic answer be reused?** Identical inputs and rules yield the same result.

Memoization stores a computed result under a key describing its inputs. Look up the key before recursing and save the completed answer. Distinguish an absent entry from a valid zero.

1. Request cost for state 5
2. Compute and store 12
3. Return 12 on the next request for 5

**An empty cache sees state keys 2, 5, 2, 3, 5. Without eviction how many distinct computations?** Only keys 2, 5 and 3 miss.

Check whether the key exists. Zero may be a correct answer for an impossible route count.

**If every state is visited once, what does memoization save?** There are no overlapping calls.

### Compare the outcomes
A cache starts empty. Each missing state costs ten steps to compute. Ignore lookup cost.

1. Ask for 5 → Compute 5 → 10 total
2. Ask for 5 again → Reuse 5 → 10 total
3. Ask for 6 → Compute 6 → 20 total

**Watch for this mistake.** The second request for 5 should read the stored value. A different state still needs work.

**Think back.** When could a cached result become unsafe to reuse?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [MIT 6.006 lecture notes](https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/pages/lecture-notes/)
- [Open Data Structures](https://opendatastructures.org/ods-python/)
