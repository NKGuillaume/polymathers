---
slug: dsa-capstone
title: 'Capstone: Three unseen problems'
objectives:
- 'Capstone: Three unseen problems'
- AI drafts synthetic tests. I verify the edge cases. The responsible engineer signs off.
concepts:
- hash-tables
- breadth-first-search
- dynamic-programming
exercises:
- key: problem-1-pattern
  concept: hash-tables
  kind: check
  dimension: application
  prompt: What must survive between scans?
  reference_answer: Nonadjacent duplicates count.
  difficulty: 2
  format: choice
  options:
  - text: A set of earlier badges
    correct: true
  - text: Only the immediately previous badge
    note: Nonadjacent duplicates count.
- key: problem-1-bound
  concept: hash-tables
  kind: check
  dimension: application
  prompt: For n badges and expected constant-time set operations, give the tight worst-input expected time
    and extra space.
  reference_answer: All n badges might be different.
  difficulty: 2
  format: choice
  options:
  - text: O(n) time and O(1) space
    note: All n badges might be different.
  - text: O(n) time and O(n) space
    correct: true
- key: problem-1-code
  concept: hash-tables
  kind: check
  dimension: application
  prompt: Assemble your implementation in Python. repeat([7, 2, 5, 2, 7]) returns `2`.
  reference_answer: |-
    def repeat(ids):
        seen = set()
        for x in ids:
            if x in seen:
                return x
            seen.add(x)
        return None
  difficulty: 2
  format: order
  code: true
  items:
  - 'def repeat(ids):'
  - '    seen = set()'
  - '    for x in ids:'
  - '        if x in seen:'
  - '            return x'
  - '        seen.add(x)'
  - '    return None'
- key: problem-1-trace
  concept: hash-tables
  kind: check
  dimension: application
  prompt: What number does your function return for 9, 4, 4, 9?
  reference_answer: The second 4 arrives before the second 9.
  difficulty: 2
  format: numeric
  answer: 4
  tolerance: 0
- key: retry-problem-1-pattern
  concept: hash-tables
  kind: check
  dimension: application
  prompt: Which pair defeats a previous-only check?
  reference_answer: The 8 separates the two occurrences.
  difficulty: 2
  format: choice
  options:
  - text: 3, 3
    note: The 8 separates the two occurrences.
  - text: 3, 8, 3
    correct: true
  case_of: problem-1-pattern
- key: retry-problem-1-bound
  concept: hash-tables
  kind: check
  dimension: application
  prompt: How many distinct entries are stored after 3, 4, 5, 6?
  reference_answer: All four are new.
  difficulty: 2
  format: numeric
  answer: 4
  tolerance: 0
  case_of: problem-1-bound
- key: retry-problem-1-code
  concept: hash-tables
  kind: check
  dimension: application
  prompt: When should you insert x?
  reference_answer: Otherwise every badge looks repeated.
  difficulty: 2
  format: choice
  options:
  - text: Before testing membership
    note: Otherwise every badge looks repeated.
  - text: After testing membership
    correct: true
  case_of: problem-1-code
- key: retry-problem-1-trace
  concept: hash-tables
  kind: check
  dimension: application
  prompt: How many scans before a repeat for 6, 7, 8, 6 including that repeat?
  reference_answer: The last scan finds the first duplicate.
  difficulty: 2
  format: numeric
  answer: 4
  tolerance: 0
  case_of: problem-1-trace
- key: problem-1-review
  concept: hash-tables
  kind: end_check
  stage: apply
  dimension: application
  prompt: Which pair defeats a previous-only check?
  reference_answer: The 8 separates the two occurrences.
  difficulty: 2
  format: choice
  options:
  - text: 3, 3
    note: The 8 separates the two occurrences.
  - text: 3, 8, 3
    correct: true
- key: problem-1-limit
  concept: hash-tables
  kind: end_check
  stage: transfer
  dimension: application
  prompt: How many scans before a repeat for 6, 7, 8, 6 including that repeat?
  reference_answer: The last scan finds the first duplicate.
  difficulty: 3
  format: numeric
  answer: 4
  tolerance: 0
- key: problem-2-pattern
  concept: breadth-first-search
  kind: check
  dimension: application
  prompt: What processes all towers one tick away before any two ticks away?
  reference_answer: Complete one wave before expanding the next.
  difficulty: 2
  format: choice
  options:
  - text: A last-in stack
    note: Complete one wave before expanding the next.
  - text: A FIFO frontier
    correct: true
- key: problem-2-bound
  concept: breadth-first-search
  kind: check
  dimension: application
  prompt: For V reachable towers and E outgoing links scanned, what is the tight expected bound with constant
    average dictionary access?
  reference_answer: Every outgoing link is inspected. The frontier can hold a whole layer.
  difficulty: 2
  format: choice
  options:
  - text: O(V + E) time, O(V) extra space
    correct: true
  - text: O(V) time, O(1) extra space
    note: Every outgoing link is inspected. The frontier can hold a whole layer.
- key: problem-2-code
  concept: breadth-first-search
  kind: check
  dimension: application
  prompt: 'Assemble your implementation in Python. relay({0: [1], 1: []}, 0) returns `{0: 0, 1: 1}`.'
  reference_answer: |-
    def relay(g, s):
        d, q = {s: 0}, [s]
        for u in q:
            for v in g[u]:
                if v in d: continue
                d[v]=d[u]+1; q.append(v)
        return d
  difficulty: 2
  format: order
  code: true
  items:
  - 'def relay(g, s):'
  - '    d, q = {s: 0}, [s]'
  - '    for u in q:'
  - '        for v in g[u]:'
  - '            if v in d: continue'
  - '            d[v]=d[u]+1; q.append(v)'
  - '    return d'
- key: problem-2-trace
  concept: breadth-first-search
  kind: check
  dimension: application
  prompt: At what tick does C receive the signal?
  reference_answer: Both branches reach C in the second wave.
  difficulty: 2
  format: numeric
  answer: 2
  tolerance: 0
- key: retry-problem-2-pattern
  concept: breadth-first-search
  kind: check
  dimension: application
  prompt: A path has two edges. How many ticks to its end?
  reference_answer: Each edge costs one.
  difficulty: 2
  format: numeric
  answer: 2
  tolerance: 0
  case_of: problem-2-pattern
- key: retry-problem-2-bound
  concept: breadth-first-search
  kind: check
  dimension: application
  prompt: A reachable clique has 20 towers. How many entries in the distance table?
  reference_answer: Each reachable tower has one distance.
  difficulty: 2
  format: numeric
  answer: 20
  tolerance: 0
  case_of: problem-2-bound
- key: retry-problem-2-code
  concept: breadth-first-search
  kind: check
  dimension: application
  prompt: Why record a neighbor before enqueueing?
  reference_answer: Another parent could enqueue it too.
  difficulty: 2
  format: choice
  options:
  - text: Avoid reading its edges forever
    note: Another parent could enqueue it too.
  - text: Prevent duplicate discoveries
    correct: true
  case_of: problem-2-code
- key: retry-problem-2-trace
  concept: breadth-first-search
  kind: check
  dimension: application
  prompt: A cycle returns to s at tick 3. What arrival remains recorded at s?
  reference_answer: The first discovery wins.
  difficulty: 2
  format: numeric
  answer: 0
  tolerance: 0
  case_of: problem-2-trace
- key: problem-2-review
  concept: breadth-first-search
  kind: end_check
  stage: apply
  dimension: application
  prompt: A path has two edges. How many ticks to its end?
  reference_answer: Each edge costs one.
  difficulty: 2
  format: numeric
  answer: 2
  tolerance: 0
- key: problem-2-limit
  concept: breadth-first-search
  kind: end_check
  stage: transfer
  dimension: application
  prompt: A cycle returns to s at tick 3. What arrival remains recorded at s?
  reference_answer: The first discovery wins.
  difficulty: 3
  format: numeric
  answer: 0
  tolerance: 0
- key: problem-3-pattern
  concept: dynamic-programming
  kind: check
  dimension: application
  prompt: What two smaller answers partition all nonempty coverings for n at least 2?
  reference_answer: Separate the coverings by their final tile.
  difficulty: 2
  format: choice
  options:
  - text: Two copies of length n minus one
    note: Separate the coverings by their final tile.
  - text: Lengths n minus one and n minus two
    correct: true
- key: problem-3-bound
  concept: dynamic-programming
  kind: check
  dimension: application
  prompt: With unit-cost addition and a stored count for every length, give tight bounds.
  reference_answer: One sum per new length fills a growing table.
  difficulty: 2
  format: choice
  options:
  - text: O(n²) time and O(1) entries
    note: One sum per new length fills a growing table.
  - text: O(n) time and O(n) entries
    correct: true
- key: problem-3-code
  concept: dynamic-programming
  kind: check
  dimension: application
  prompt: Assemble your implementation in Python. ways(4) returns `5`.
  reference_answer: |-
    def ways(n):
        counts = [1, 1]
        for k in range(2, n + 1):
            a = counts[k - 1]
            counts.append(a+counts[k-2])
        return counts[n]
  difficulty: 2
  format: order
  code: true
  items:
  - 'def ways(n):'
  - '    counts = [1, 1]'
  - '    for k in range(2, n + 1):'
  - '        a = counts[k - 1]'
  - '        counts.append(a+counts[k-2])'
  - '    return counts[n]'
- key: problem-3-trace
  concept: dynamic-programming
  kind: check
  dimension: application
  prompt: How many coverings for length 5?
  reference_answer: The counts starting at zero are 1, 1, 2, 3, 5 and 8.
  difficulty: 2
  format: numeric
  answer: 8
  tolerance: 0
- key: retry-problem-3-pattern
  concept: dynamic-programming
  kind: check
  dimension: application
  prompt: How many coverings end in a double at length 4?
  reference_answer: Length two can be filled in two ways.
  difficulty: 2
  format: numeric
  answer: 2
  tolerance: 0
  case_of: problem-3-pattern
- key: retry-problem-3-bound
  concept: dynamic-programming
  kind: check
  dimension: application
  prompt: How many additions for n = 8?
  reference_answer: Compute entries two through eight.
  difficulty: 2
  format: numeric
  answer: 7
  tolerance: 0
  case_of: problem-3-bound
- key: retry-problem-3-code
  concept: dynamic-programming
  kind: check
  dimension: application
  prompt: What breaks if the loop stops before n?
  reference_answer: The return needs index n.
  difficulty: 2
  format: choice
  options:
  - text: The last count is missing
    correct: true
  - text: Every count doubles
    note: The return needs index n.
  case_of: problem-3-code
- key: retry-problem-3-trace
  concept: dynamic-programming
  kind: check
  dimension: application
  prompt: How many arrangements fit length 3?
  reference_answer: Use three singles or put a double on either side.
  difficulty: 2
  format: numeric
  answer: 3
  tolerance: 0
  case_of: problem-3-trace
- key: problem-3-review
  concept: dynamic-programming
  kind: end_check
  stage: apply
  dimension: application
  prompt: How many coverings end in a double at length 4?
  reference_answer: Length two can be filled in two ways.
  difficulty: 2
  format: numeric
  answer: 2
  tolerance: 0
- key: problem-3-limit
  concept: dynamic-programming
  kind: end_check
  stage: transfer
  dimension: application
  prompt: How many arrangements fit length 3?
  reference_answer: Use three singles or put a double on either side.
  difficulty: 3
  format: numeric
  answer: 3
  tolerance: 0
- key: signoff
  concept: dynamic-programming
  kind: check
  dimension: application
  prompt: Which handoff keeps final responsibility with a person and avoids exposing private data?
  reference_answer: AI drafts synthetic tests. I verify the edge cases. The responsible engineer signs off.
  difficulty: 2
  format: blanks
  text: AI drafts {{synthetic tests}}. I check {{edge cases}}. {{The responsible engineer}} signs off.
  decoys:
  - real customer exports
  - The generator
  replies:
  - piece: real customer exports
    note: Invent inputs with the same shape.
  - piece: The generator
    note: Independent approval requires a responsible human.
- key: handoff
  concept: dynamic-programming
  kind: check
  dimension: application
  prompt: Who approves an unverified result?
  reference_answer: Generation is not an independent check.
  difficulty: 2
  format: choice
  options:
  - text: Nobody until a human checks it
    correct: true
  - text: The tool that generated it
    note: Generation is not an independent check.
  case_of: signoff
---

## Gate scanner {#problem-1}
<!-- locator: Gate scanner -->
<!-- concept: hash-tables -->
<!-- short -->

**45 minutes.** A festival scanner streams badge numbers. Return the first number seen twice, or None. Trace 7, 2, 5, 2, 7 by hand. Include the empty stream and a repeat at the very end.

Spend 10 minutes on the pattern and growth bound, 25 drafting Python on paper and assembling it, then 10 testing boundary cases.

<!-- task: problem-1-pattern -->

<!-- task: problem-1-bound -->

<!-- task: problem-1-code -->

<!-- task: problem-1-trace -->

## Radio relay {#problem-2}
<!-- locator: Radio relay -->
<!-- concept: breadth-first-search -->
<!-- short -->

**45 minutes.** A tower rebroadcasts a signal to all outgoing neighbors in one tick. Compute earliest arrival times from s. Try S to A, S to B, A to C, B to C and C to S. Leave unreachable towers out. Each tower has a neighbor list. In Python a list iterator also visits items appended during the loop.

Spend 10 minutes on the pattern and growth bound, 25 drafting Python on paper and assembling it, then 10 testing boundary cases.

<!-- task: problem-2-pattern -->

<!-- task: problem-2-bound -->

<!-- task: problem-2-code -->

<!-- task: problem-2-trace -->

## Mosaic workshop {#problem-3}
<!-- locator: Mosaic workshop -->
<!-- concept: dynamic-programming -->
<!-- short -->

**45 minutes.** Cover a strip of n cells using single tiles and double tiles. Count distinct left-to-right sequences. Try n from 0 through 5. The empty strip has one covering. Reject negative sizes before calling the function.

Spend 10 minutes on the pattern and growth bound, 25 drafting Python on paper and assembling it, then 10 testing boundary cases.

<!-- task: problem-3-pattern -->

<!-- task: problem-3-bound -->

<!-- task: problem-3-code -->

<!-- task: problem-3-trace -->

## Who signs off? {#responsibility}
<!-- locator: Who signs off? -->
<!-- concept: dynamic-programming -->
<!-- short -->

Change one input to break your first attempt. Trace the revised result and identify which line protects the boundary.

<!-- task: signoff -->

## Capstone: Three unseen problems {#read}
<!-- locator: Full text -->

A festival scanner streams badge numbers. Return the first number seen twice, or None. Trace 7, 2, 5, 2, 7 by hand. Include the empty stream and a repeat at the very end.

A tower rebroadcasts a signal to all outgoing neighbors in one tick. Compute earliest arrival times from s. Try S to A, S to B, A to C, B to C and C to S. Leave unreachable towers out. Each tower has a neighbor list. In Python a list iterator also visits items appended during the loop.

Cover a strip of n cells using single tiles and double tiles. Count distinct left-to-right sequences. Try n from 0 through 5. The empty strip has one covering. Reject negative sizes before calling the function.

AI drafts synthetic tests. I verify the edge cases. The responsible engineer signs off.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [MIT 6.006 lecture notes](https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/pages/lecture-notes/)
- [Open Data Structures](https://opendatastructures.org/ods-python/)
