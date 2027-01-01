---
slug: dsa-08-hash-tables
title: Hash tables
objectives:
- A dispatcher has an order ID. Which avoids scanning every receipt on a typical lookup?
- Which workload best suits a plain hash table?
concepts:
- hash-tables
exercises:
- key: trace
  concept: hash-tables
  kind: check
  dimension: application
  format: order
  prompt: Order the steps to trace this case. Take ID 26.
  items:
  - Take ID 26
  - Divide by 8 and keep the remainder
  - Inspect slot 2 for key 26
  reference_answer: Take ID 26 → Divide by 8 and keep the remainder → Inspect slot 2 for key 26
  difficulty: 2
- key: measure
  concept: hash-tables
  kind: check
  dimension: application
  format: numeric
  prompt: For slot = ID modulo 7, where does ID 38 start?
  answer: 3
  tolerance: 0
  reference_answer: Seven times five leaves three.
  difficulty: 2
- key: repair
  concept: hash-tables
  kind: check
  dimension: application
  prompt: Which claim fails? Select it and choose the correction. Check the algorithm against a boundary
    case.
  reference_answer: Different keys can share a slot.
  difficulty: 2
  format: fix
  lines:
  - A hash table maps each key to a starting slot and compares actual keys there
  - A crowded slot can still be slow
  - Return the first record in the slot
  wrong: 2
  fix: Check that its key matches the requested ID
  decoys:
  - Compare only the starting bucket numbers
  replies:
  - piece: Compare only the starting bucket numbers
    note: Different keys can share a slot. 18 and 26 share a remainder. A bucket number cannot tell those
      records apart.
- key: decision
  concept: hash-tables
  kind: check
  dimension: application
  prompt: Which workload best suits a plain hash table?
  reference_answer: Slot order need not match key order.
  difficulty: 2
  format: blanks
  text: My decision is {{Exact ID lookup}}.
  decoys:
  - Listing every key in sorted order
  replies:
  - piece: Listing every key in sorted order
    note: Slot order need not match key order.
- key: new-case
  concept: hash-tables
  kind: check
  dimension: application
  prompt: A dictionary receives keys 9, 2, 9 and 5. Later writes replace earlier values. How many entries
    remain?
  reference_answer: The second write to 9 replaces a value.
  difficulty: 2
  format: numeric
  answer: 3
  tolerance: 0
- key: another-trace
  concept: hash-tables
  kind: check
  dimension: application
  prompt: A dispatcher has an order ID. Which avoids scanning every receipt on a typical lookup?
  reference_answer: A key can direct the lookup to a small candidate set.
  difficulty: 2
  format: choice
  options:
  - text: An index keyed by ID
    correct: true
  - text: An unsorted pile of receipts
    note: A key can direct the lookup to a small candidate set.
  case_of: trace
- key: another-measure
  concept: hash-tables
  kind: check
  dimension: application
  prompt: Forty-one modulo six selects which bucket?
  reference_answer: Subtract six groups of six.
  difficulty: 2
  format: numeric
  answer: 5
  tolerance: 0
  case_of: measure
- key: another-repair
  kind: check
  case_of: repair
  format: numeric
  concept: hash-tables
  prompt: A locker index uses the remainder after division by seven. How many of 3, 10, 12 and 17 map
    to slot three?
  answer: 3
  tolerance: 0
  difficulty: 2
  dimension: application
  reference_answer: 3, 10 and 17 differ by multiples of seven.
- key: another-decision
  concept: hash-tables
  kind: check
  dimension: application
  prompt: For slot = ID modulo 7, where does ID 38 start?
  reference_answer: Seven times five leaves three.
  difficulty: 2
  format: numeric
  answer: 3
  tolerance: 0
  case_of: decision
- key: another-new-case
  concept: hash-tables
  kind: check
  dimension: application
  prompt: A slot rule uses the remainder on division by 10. Of ticket IDs 5, 12, 25, 40 and 95, how many
    candidates share the starting slot of 35?
  reference_answer: Five, 25 and 95 end in five.
  difficulty: 3
  format: numeric
  answer: 3
  tolerance: 0
  case_of: new-case
- key: count
  concept: hash-tables
  kind: end_check
  stage: recall
  dimension: recall
  prompt: Forty-one modulo six selects which bucket?
  reference_answer: Subtract six groups of six.
  difficulty: 2
  format: blanks
  typed: true
  text: Answer {{5}}
- key: reason
  concept: hash-tables
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: Which workload best suits a plain hash table?
  reference_answer: Slot order need not match key order.
  difficulty: 3
  format: choice
  options:
  - text: Exact ID lookup
    correct: true
  - text: Listing every key in sorted order
    note: Slot order need not match key order.
- key: elsewhere
  concept: hash-tables
  kind: end_check
  stage: transfer
  dimension: application
  prompt: A slot rule uses the remainder on division by 10. Of ticket IDs 5, 12, 25, 40 and 95, how many
    candidates share the starting slot of 35?
  reference_answer: Five, 25 and 95 end in five.
  difficulty: 3
  format: numeric
  answer: 3
  tolerance: 0
- key: first
  concept: hash-tables
  kind: end_check
  stage: apply
  dimension: application
  prompt: A dispatcher has an order ID. Which avoids scanning every receipt on a typical lookup?
  reference_answer: A key can direct the lookup to a small candidate set.
  difficulty: 2
  format: choice
  options:
  - text: An index keyed by ID
    correct: true
  - text: An unsorted pile of receipts
    note: A key can direct the lookup to a small candidate set.
- key: sequence
  concept: hash-tables
  kind: end_check
  dimension: application
  format: order
  prompt: Put the reasoning in order, starting with the given data.
  items:
  - Take ID 26
  - Divide by 8 and keep the remainder
  - Inspect slot 2 for key 26
  reference_answer: Take ID 26 → Divide by 8 and keep the remainder → Inspect slot 2 for key 26
  difficulty: 2
  stage: apply
---

## Hash tables {#prediction}
<!-- locator: Hash tables -->
<!-- concept: hash-tables -->
<!-- short -->

<!-- figure: 1 -->

### Try it
<!-- figure: 2 -->

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: hash-tables -->
<!-- short -->

A hash table maps each key to a starting slot and compares actual keys there. With a good spread and room to grow, lookup takes constant time on average. A crowded slot can still be slow.

### A closer look
<!-- figure: 3 -->

<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: hash-tables -->
<!-- short -->

<!-- task: repair -->

### Why the repair works
Check that its key matches the requested ID. Different keys can share a slot.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
What must a lookup compare after it reaches the bucket?

## Hash tables {#read}
<!-- locator: Full text -->

**A dispatcher has an order ID. Which avoids scanning every receipt on a typical lookup?** A key can direct the lookup to a small candidate set.

A hash table maps each key to a starting slot and compares actual keys there. With a good spread and room to grow, lookup takes constant time on average. A crowded slot can still be slow.

1. Take ID 26
2. Divide by 8 and keep the remainder
3. Inspect slot 2 for key 26

**For slot = ID modulo 7, where does ID 38 start?** Seven times five leaves three.

Check that its key matches the requested ID. Different keys can share a slot.

**Which workload best suits a plain hash table?** Slot order need not match key order.

### Compare the outcomes
Use eight slots. Does matching the slot prove you found ID 26?

1. ID 18 → 18 mod 8 → Slot 2
2. ID 26 → 26 mod 8 → Slot 2
3. ID 27 → 27 mod 8 → Slot 3

**Watch for this mistake.** 18 and 26 share a remainder. A bucket number cannot tell those records apart.

**Think back.** What must a lookup compare after it reaches the bucket?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [MIT 6.006 lecture notes](https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/pages/lecture-notes/)
- [Open Data Structures](https://opendatastructures.org/ods-python/)
