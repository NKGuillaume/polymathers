---
slug: os-14-paging
title: Paging and page tables
objectives:
- What is a page?
- What does the table map?
concepts:
- os-paging
exercises:
- key: trace
  concept: os-paging
  kind: check
  dimension: application
  format: order
  prompt: Build the example in order. Start with the given data, then make the change and find the result.
  items:
  - Split into pages
  - Map each in the table
  - Look up on each access
  reference_answer: Split into pages → Map each in the table → Look up on each access
  difficulty: 2
- key: measure
  concept: os-paging
  kind: check
  dimension: application
  format: numeric
  prompt: "A table with 4 entries. How many pages does it map?"
  answer: 4
  tolerance: 0
  reference_answer: "One each."
  difficulty: 2
- key: repair
  concept: os-paging
  kind: check
  dimension: application
  prompt: Find the faulty line and replace it. Which change fixes the reasoning?
  reference_answer: "Memory is pages with a table"
  difficulty: 2
  format: fix
  lines:
  - "Memory is one block"
  - "Memory is pages with a table"
  - The rule still needs a check
  wrong: 0
  fix: "Memory is pages with a table"
  decoys:
  - "The table is the program"
  replies:
  - piece: "The table is the program"
    note: "An AI says memory is one block. Which step fails?"
- key: decision
  concept: os-paging
  kind: check
  dimension: application
  prompt: "What does a page table map?"
  reference_answer: "virtual pages to physical ones"
  difficulty: 2
  format: blanks
  text: "The answer is {{virtual pages to physical ones}}."
  decoys:
  - "files to names"
  replies:
  - piece: "files to names"
    note: "An AI says memory is one block. Which step fails?"
- key: new-case
  concept: os-paging
  kind: check
  dimension: application
  format: numeric
  prompt: "Two virtual pages, one table. How many lookups to place both?"
  answer: 2
  tolerance: 0
  reference_answer: "One per page."
  difficulty: 2
- key: another-trace
  concept: os-paging
  kind: check
  dimension: application
  format: choice
  case_of: trace
  prompt: "A program touches a new page. Where does the kernel look?"
  reference_answer: "The page table"
  difficulty: 2
  options:
  - text: "The page table"
    correct: true
  - text: "The program's source"
    note: "An AI says memory is one block. Which step fails?"
- key: another-measure
  concept: os-paging
  kind: check
  dimension: application
  format: numeric
  case_of: measure
  prompt: "Smaller case. A table with 4 entries. How many pages does it map?"
  answer: 4
  tolerance: 0
  reference_answer: "One each."
  difficulty: 2
- key: another-repair
  concept: os-paging
  kind: check
  dimension: application
  format: numeric
  case_of: repair
  prompt: "A repaired count. Two virtual pages, one table. How many lookups to place both?"
  answer: 2
  tolerance: 0
  reference_answer: "One per page."
  difficulty: 2
- key: another-decision
  concept: os-paging
  kind: check
  dimension: application
  format: numeric
  case_of: decision
  prompt: "Apply the decision. Two virtual pages, one table. How many lookups to place both?"
  answer: 2
  tolerance: 0
  reference_answer: "One per page."
  difficulty: 2
- key: another-new-case
  concept: os-paging
  kind: check
  dimension: application
  format: numeric
  case_of: new-case
  prompt: "Two virtual pages, one table. How many lookups to place both?"
  answer: 2
  tolerance: 0
  reference_answer: "One per page."
  difficulty: 2
- key: count
  concept: os-paging
  kind: end_check
  stage: recall
  dimension: recall
  prompt: "Entries map how many pages?"
  reference_answer: "One each."
  difficulty: 2
  format: blanks
  typed: true
  text: "Answer {{4}}"
- key: reason
  concept: os-paging
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: "What is a page?"
  reference_answer: "Pages are the pieces."
  difficulty: 2
  format: choice
  options:
  - text: "A fixed piece of memory"
    correct: true
  - text: "A whole program"
    note: "Pages are the pieces."
- key: elsewhere
  concept: os-paging
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: "A fresh setting. Two virtual pages, one table. How many lookups to place both?"
  answer: 2
  tolerance: 0
  reference_answer: "One per page."
  difficulty: 2
- key: first
  concept: os-paging
  kind: end_check
  stage: apply
  dimension: application
  prompt: "A table has no entry for a page. What is that access?"
  reference_answer: "No entry means not mapped."
  difficulty: 2
  format: choice
  options:
  - text: "A miss"
    correct: true
  - text: "A hit"
    note: "No entry means not mapped."
- key: sequence
  concept: os-paging
  kind: end_check
  dimension: application
  format: order
  prompt: Put the reasoning in order, starting with the given data.
  items:
  - Split into pages
  - Map each in the table
  - Look up on each access
  reference_answer: Split into pages → Map each in the table → Look up on each access
  difficulty: 2
  stage: apply
---

## Paging and page tables {#prediction}
<!-- locator: Paging and page tables -->
<!-- concept: os-paging -->
<!-- short -->

An AI says memory is one block. How is it actually split?

### Try it
An AI says memory is one block. How is it actually split?

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: os-paging -->
<!-- short -->

Memory is split into pages. A page table maps each virtual page to a physical one.

### A closer look
<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: os-paging -->
<!-- short -->

**An AI says memory is one block. Which step fails?**

Test the claim against the smallest example you can construct. Which step fails first?

What would change your mind: a single counterexample, or a number the claim left out.

<!-- task: repair -->

### Why the repair works
Pages, and a table. Not one block.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
What does a missing table entry mean?

## Paging and page tables {#read}
<!-- locator: Full text -->

**An AI says memory is one block. How is it actually split?** Memory is split into pages. A page table maps each virtual page to a physical one.

1. Split into pages
2. Map each in the table
3. Look up on each access

**A table with 4 entries. How many pages does it map?** One each.

Pages, and a table. Not one block.

**What does a page table map?** virtual pages to physical ones

### Compare the outcomes
One block would need no table. Pages need the table.

**Watch for this mistake.** An AI says memory is one block. Which step fails?

**Think back.** What does a missing table entry mean?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?
