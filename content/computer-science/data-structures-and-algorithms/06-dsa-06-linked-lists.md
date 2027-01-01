---
slug: dsa-06-linked-lists
title: Linked lists
objectives:
- A points to C. Before placing B between them, which link must survive?
- What makes insertion after a node constant time?
concepts:
- linked-lists
exercises:
- key: trace
  concept: linked-lists
  kind: check
  dimension: application
  format: order
  prompt: Reconstruct the worked example from its starting state to its result.
  items:
  - Read A.next as C
  - Set B.next to that C
  - Point A.next at B
  reference_answer: Read A.next as C → Set B.next to that C → Point A.next at B
  difficulty: 2
- key: measure
  concept: linked-lists
  kind: check
  dimension: application
  format: numeric
  prompt: Start at the head, position 1. How many links lead to position 7?
  answer: 6
  tolerance: 0
  reference_answer: Standing at the head costs no hop.
  difficulty: 2
- key: repair
  concept: linked-lists
  kind: check
  dimension: application
  prompt: Find the faulty line and replace it. Which change fixes the reasoning?
  reference_answer: Otherwise B points to itself and C becomes unreachable from A.
  difficulty: 2
  format: fix
  lines:
  - Set A.next to B then copy A.next into B.next
  - Keep a head pointer
  - Finding that node may take much longer than the edit
  wrong: 0
  fix: Save C before overwriting A.next
  decoys:
  - Clear the old successor before reading its address
  replies:
  - piece: Clear the old successor before reading its address
    note: Otherwise B points to itself and C becomes unreachable from A.
- key: decision
  concept: linked-lists
  kind: check
  dimension: application
  prompt: What makes insertion after a node constant time?
  reference_answer: An index still requires walking the links.
  difficulty: 2
  format: blanks
  text: My decision is {{Already holding the node}}.
  decoys:
  - Knowing only its index
  replies:
  - piece: Knowing only its index
    note: An index still requires walking the links.
- key: new-case
  concept: linked-lists
  kind: check
  dimension: application
  prompt: Removing the second carriage from a chain of 50 by changing the first carriage’s next pointer takes
    how many pointer writes?
  reference_answer: Point the first directly to the third.
  difficulty: 2
  format: numeric
  answer: 1
  tolerance: 0
- key: another-trace
  concept: linked-lists
  kind: check
  dimension: application
  prompt: A points to C. Before placing B between them, which link must survive?
  reference_answer: A singly linked node only knows its successor.
  difficulty: 2
  format: choice
  options:
  - text: The path to C
    correct: true
  - text: A link back from C
    note: A singly linked node only knows its successor.
  case_of: trace
- key: another-measure
  concept: linked-lists
  kind: check
  dimension: application
  prompt: A parcel chain contains eight nodes. How many next links actually point to another node?
  reference_answer: Only the tail points nowhere.
  difficulty: 2
  format: numeric
  answer: 7
  tolerance: 0
  case_of: measure
- key: another-repair
  concept: linked-lists
  kind: check
  dimension: application
  prompt: What makes insertion after a node constant time?
  reference_answer: An index still requires walking the links.
  difficulty: 2
  format: choice
  options:
  - text: Knowing only its index
    note: An index still requires walking the links.
  - text: Already holding the node
    correct: true
  case_of: repair
- key: another-decision
  concept: linked-lists
  kind: check
  dimension: application
  prompt: Start at the head, position 1. How many links lead to position 7?
  reference_answer: Standing at the head costs no hop.
  difficulty: 2
  format: numeric
  answer: 6
  tolerance: 0
  case_of: decision
- key: another-new-case
  concept: linked-lists
  kind: check
  dimension: application
  prompt: A points to C. Before placing B between them, which link must survive?
  reference_answer: A singly linked node only knows its successor.
  difficulty: 2
  format: choice
  options:
  - text: The path to C
    correct: true
  - text: A link back from C
    note: A singly linked node only knows its successor.
  case_of: new-case
- key: count
  concept: linked-lists
  kind: end_check
  stage: recall
  dimension: recall
  prompt: A parcel chain contains eight nodes. How many next links actually point to another node?
  reference_answer: Only the tail points nowhere.
  difficulty: 2
  format: blanks
  typed: true
  text: Answer {{7}}
- key: reason
  concept: linked-lists
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: What makes insertion after a node constant time?
  reference_answer: An index still requires walking the links.
  difficulty: 3
  format: choice
  options:
  - text: Knowing only its index
    note: An index still requires walking the links.
  - text: Already holding the node
    correct: true
- key: elsewhere
  concept: linked-lists
  kind: end_check
  stage: transfer
  dimension: application
  prompt: Removing the second carriage from a chain of 50 by changing the first carriage’s next pointer takes
    how many pointer writes?
  reference_answer: Point the first directly to the third.
  difficulty: 3
  format: numeric
  answer: 1
  tolerance: 0
- key: first
  concept: linked-lists
  kind: end_check
  stage: apply
  dimension: application
  prompt: A points to C. Before placing B between them, which link must survive?
  reference_answer: A singly linked node only knows its successor.
  difficulty: 2
  format: choice
  options:
  - text: The path to C
    correct: true
  - text: A link back from C
    note: A singly linked node only knows its successor.
- key: sequence
  concept: linked-lists
  kind: end_check
  dimension: application
  format: order
  prompt: Reconstruct the worked example from its starting state to its result.
  items:
  - Read A.next as C
  - Set B.next to that C
  - Point A.next at B
  reference_answer: Read A.next as C → Set B.next to that C → Point A.next at B
  difficulty: 2
  stage: apply
---

## Linked lists {#prediction}
<!-- locator: Linked lists -->
<!-- concept: linked-lists -->
<!-- short -->

<!-- figure: 1 -->

## The rule {#principle}
<!-- locator: The rule -->
<!-- concept: linked-lists -->
<!-- short -->

Keep a head pointer. To insert after a known node, give the new node the old successor before replacing the original link. Finding that node may take much longer than the edit.

### A closer look
<!-- figure: 3 -->

<!-- task: trace -->

### Follow the changes
<!-- figure: 2 -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: linked-lists -->
<!-- short -->

**A points to C. Before placing B between them, which link must survive?**

Test the proposed solution against the smallest example you can construct. Which step fails first?

<!-- task: repair -->

### Why the repair works
Save C before overwriting A.next. Otherwise B points to itself and C becomes unreachable from A.

<!-- task: decision -->

<!-- task: new-case -->

### Take it with you
An index still requires walking the links.

**Check your result.** Removing the second carriage from a chain of 50 by changing the first carriage’s next pointer takes how many pointer writes? 1. Point the first directly to the third.

## Linked lists {#read}
<!-- locator: Full text -->

**A points to C. Before placing B between them, which link must survive?** A singly linked node only knows its successor.

Keep a head pointer. To insert after a known node, give the new node the old successor before replacing the original link. Finding that node may take much longer than the edit.

1. Read A.next as C
2. Set B.next to that C
3. Point A.next at B

**Start at the head, position 1. How many links lead to position 7?** Standing at the head costs no hop.

Save C before overwriting A.next. Otherwise B points to itself and C becomes unreachable from A.

**What makes insertion after a node constant time?** An index still requires walking the links.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [MIT 6.006 lecture notes](https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/pages/lecture-notes/)
- [Open Data Structures](https://opendatastructures.org/ods-python/)
