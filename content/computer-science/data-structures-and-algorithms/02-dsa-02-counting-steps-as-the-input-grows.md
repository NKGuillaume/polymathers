---
slug: dsa-02-counting-steps-as-the-input-grows
title: Counting steps as the input grows
objectives:
- Checking every order takes one scan. Which quantity grows as orders arrive?
- A scan always stops after 10 records even if a million remain. What bounds its checks?
concepts:
- dsa-counting-work
exercises:
- key: trace
  concept: dsa-counting-work
  kind: check
  dimension: application
  format: order
  prompt: Order the steps to trace this case. Open the register once.
  items:
  - Open the register once
  - Scan six orders once
  - Add 1 + 6 to get 7 steps
  reference_answer: Open the register once → Scan six orders once → Add 1 + 6 to get 7 steps
  difficulty: 2
- key: measure
  concept: dsa-counting-work
  kind: check
  dimension: application
  format: numeric
  prompt: Two setup steps and three checks per order. Total for 5 orders?
  answer: 17
  tolerance: 0
  reference_answer: Only the three checks repeat five times.
  difficulty: 2
- key: repair
  concept: dsa-counting-work
  kind: check
  dimension: application
  prompt: Which claim fails? Select it and choose the correction. Check the algorithm against a boundary
    case.
  reference_answer: Opening the register still happens once.
  difficulty: 2
  format: fix
  lines:
  - Count one operation whose cost stays roughly constant
  - A second full scan adds work, while a scan inside a scan multiplies it
  - Double the fixed setup when orders double
  wrong: 2
  fix: Keep setup fixed and double the repeated checks
  decoys:
  - Multiply setup by the number of records
  replies:
  - piece: Multiply setup by the number of records
    note: Opening the register still happens once. Even an empty album costs four steps. Charging setup
      per photo would predict zero.
- key: decision
  concept: dsa-counting-work
  kind: check
  dimension: application
  prompt: A scan always stops after 10 records even if a million remain. What bounds its checks?
  reference_answer: It touches at most ten records.
  difficulty: 2
  format: blanks
  text: My decision is {{The stopping rule}}.
  decoys:
  - The full file size alone
  replies:
  - piece: The full file size alone
    note: It touches at most ten records.
- key: new-case
  concept: dsa-counting-work
  kind: check
  dimension: application
  prompt: A photo filter reads 8 rows of 9 pixels once. How many reads?
  reference_answer: Each of eight rows contributes nine reads.
  difficulty: 2
  format: numeric
  answer: 72
  tolerance: 0
- key: another-trace
  concept: dsa-counting-work
  kind: check
  dimension: application
  prompt: Checking every order takes one scan. Which quantity grows as orders arrive?
  reference_answer: Each extra order adds a check on the same machine.
  difficulty: 2
  format: choice
  options:
  - text: Total checks
    correct: true
  - text: Scanners installed
    note: Each extra order adds a check on the same machine.
  case_of: trace
- key: another-measure
  concept: dsa-counting-work
  kind: check
  dimension: application
  prompt: A scanner takes 4 fixed steps then checks 7 rows twice. How many steps?
  reference_answer: Add four to twice seven.
  difficulty: 2
  format: numeric
  answer: 18
  tolerance: 0
  case_of: measure
- key: another-repair
  kind: check
  case_of: repair
  format: numeric
  concept: dsa-counting-work
  prompt: A scanner spends six steps warming up, then four per parcel. How many steps for eight parcels?
  answer: 38
  tolerance: 0
  difficulty: 2
  dimension: application
  reference_answer: Count the warmup once and add 32.
- key: another-decision
  concept: dsa-counting-work
  kind: check
  dimension: application
  prompt: Two setup steps and three checks per order. Total for 5 orders?
  reference_answer: Only the three checks repeat five times.
  difficulty: 2
  format: numeric
  answer: 17
  tolerance: 0
  case_of: decision
- key: another-new-case
  concept: dsa-counting-work
  kind: check
  dimension: application
  prompt: A lab pays 30 seconds of setup per batch plus 4 seconds per slide. A 10-slide batch becomes
    a 20-slide batch. By how many seconds does total time rise?
  reference_answer: Only ten new slides add time.
  difficulty: 3
  format: numeric
  answer: 40
  tolerance: 0
  case_of: new-case
- key: count
  concept: dsa-counting-work
  kind: end_check
  stage: recall
  dimension: recall
  prompt: A scanner takes 4 fixed steps then checks 7 rows twice. How many steps?
  reference_answer: Add four to twice seven.
  difficulty: 2
  format: blanks
  typed: true
  text: Answer {{18}}
- key: reason
  concept: dsa-counting-work
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: A scan always stops after 10 records even if a million remain. What bounds its checks?
  reference_answer: It touches at most ten records.
  difficulty: 3
  format: choice
  options:
  - text: The full file size alone
    note: It touches at most ten records.
  - text: The stopping rule
    correct: true
- key: elsewhere
  concept: dsa-counting-work
  kind: end_check
  stage: transfer
  dimension: application
  prompt: A lab pays 30 seconds of setup per batch plus 4 seconds per slide. A 10-slide batch becomes
    a 20-slide batch. By how many seconds does total time rise?
  reference_answer: Only ten new slides add time.
  difficulty: 3
  format: numeric
  answer: 40
  tolerance: 0
- key: first
  concept: dsa-counting-work
  kind: end_check
  stage: apply
  dimension: application
  prompt: Checking every order takes one scan. Which quantity grows as orders arrive?
  reference_answer: Each extra order adds a check on the same machine.
  difficulty: 2
  format: choice
  options:
  - text: Checks per scan
    correct: true
  - text: Scanners installed
    note: Each extra order adds a check on the same machine.
- key: sequence
  concept: dsa-counting-work
  kind: end_check
  dimension: application
  format: order
  prompt: Put the reasoning in order, starting with the given data.
  items:
  - Open the register once
  - Scan six orders once
  - Add 1 + 6 to get 7 steps
  reference_answer: Open the register once → Scan six orders once → Add 1 + 6 to get 7 steps
  difficulty: 2
  stage: apply
- key: challenge
  concept: dsa-counting-work
  kind: check
  dimension: application
  difficulty: 3
  prompt: One scanner opens a shift once, then scans and labels each order. When the order count doubles,
    which totals change?
  reference_answer: Each order adds one scan and one label. Shift setup happens once.
  format: sort
  groups:
    Doubles:
    - Scan count
    - Labels printed
    Stays fixed:
    - Scanners installed
    - Shifts opened
    - Scans per order
- key: retry-challenge
  case_of: challenge
  concept: dsa-counting-work
  kind: check
  dimension: application
  difficulty: 3
  prompt: A shift opens in 5 steps and serves 20 orders at two steps each. How many steps for twice that
    many orders?
  reference_answer: Double 20 before multiplying by two, then add the same five.
  format: numeric
  answer: 85
  tolerance: 0
---

## Counting steps as the input grows {#prediction}
<!-- locator: Counting steps as the input grows -->
<!-- concept: dsa-counting-work -->
<!-- short -->

<!-- figure: 1 -->

### Try it
<!-- figure: 2 -->

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: dsa-counting-work -->
<!-- short -->

Count one operation whose cost stays roughly constant. Separate setup from repetition. A second full scan adds work, while a scan inside a scan multiplies it.

<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: dsa-counting-work -->
<!-- short -->

<!-- task: repair -->

### Why the repair works
Keep setup fixed and double the repeated checks. Opening the register still happens once.

<!-- task: challenge -->

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
Which part of the bill would disappear if setup were already done?

## Counting steps as the input grows {#read}
<!-- locator: Full text -->

**Checking every order takes one scan. Which quantity grows as orders arrive?** Each extra order adds a check on the same machine.

Count one operation whose cost stays roughly constant. Separate setup from repetition. A second full scan adds work, while a scan inside a scan multiplies it.

1. Open the register once
2. Scan six orders once
3. Add 1 + 6 to get 7 steps

**Two setup steps and three checks per order. Total for 5 orders?** Only the three checks repeat five times.

Keep setup fixed and double the repeated checks. Opening the register still happens once.

**A scan always stops after 10 records even if a million remain. What bounds its checks?** It touches at most ten records.

**One scanner opens a shift once, then scans and labels each order. When the order count doubles, which totals change?** Each order adds one scan and one label. Shift setup happens once.

### Compare the outcomes
Pay four setup steps once and two per photo. Will doubling the album double the work?

1. 0 photos → 4 + 0 → 4 steps
2. 3 photos → 4 + 6 → 10 steps
3. 6 photos → 4 + 12 → 16 steps

**Watch for this mistake.** Even an empty album costs four steps. Charging setup per photo would predict zero.

**Think back.** Which part of the bill would disappear if setup were already done?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [MIT 6.006 lecture notes](https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/pages/lecture-notes/)
- [Open Data Structures](https://opendatastructures.org/ods-python/)
