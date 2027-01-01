---
slug: dsa-03-big-o-comparing-growth
title: 'Big-O: comparing growth'
objectives:
- One worker checks every order. Another checks every ordered pair including self. Which suffers more when
  demand doubles?
- Which has the tighter usual bound for 8n + 4 operations?
concepts:
- dsa-growth-rates
exercises:
- key: trace
  concept: dsa-growth-rates
  kind: check
  dimension: application
  format: order
  prompt: Reconstruct the worked example from its starting state to its result.
  items:
  - Count n choices for the first order
  - Pair each with n choices
  - Multiply to get n² comparisons
  reference_answer: Count n choices for the first order → Pair each with n choices → Multiply to get n² comparisons
  difficulty: 2
- key: measure
  concept: dsa-growth-rates
  kind: check
  dimension: application
  format: numeric
  prompt: For exact work n², by what factor does cost grow when n triples?
  answer: 9
  tolerance: 0
  reference_answer: Both factors triple.
  difficulty: 2
- key: repair
  concept: dsa-growth-rates
  kind: check
  dimension: application
  prompt: Find the faulty line and replace it. Which change fixes the reasoning?
  reference_answer: Only nesting a full scan per item multiplies these counts.
  difficulty: 2
  format: fix
  lines:
  - Call two consecutive scans quadratic
  - Big-O gives an upper bound on growth
  - Fixed factors matter for a small run, but a squared term eventually dominates any fixed multiple of n
  wrong: 0
  fix: Add their costs to get linear growth
  decoys:
  - Multiply the costs of consecutive scans
  replies:
  - piece: Multiply the costs of consecutive scans
    note: Only nesting a full scan per item multiplies these counts.
- key: decision
  concept: dsa-growth-rates
  kind: check
  dimension: application
  prompt: Which has the tighter usual bound for 8n + 4 operations?
  reference_answer: Divide by n. The ratio approaches eight.
  difficulty: 2
  format: blanks
  text: My decision is {{O(n)}}.
  decoys:
  - O(n²)
  replies:
  - piece: O(n²)
    note: Divide by n. The ratio approaches eight.
- key: new-case
  concept: dsa-growth-rates
  kind: check
  dimension: application
  prompt: A hall compares every pair of distinct guests once. How many pairs for 6 guests?
  reference_answer: Six times five counts each pair twice.
  difficulty: 2
  format: numeric
  answer: 15
  tolerance: 0
- key: another-trace
  concept: dsa-growth-rates
  kind: check
  dimension: application
  prompt: One worker checks every order. Another checks every ordered pair including self. Which suffers more
    when demand doubles?
  reference_answer: Both dimensions of the pair grid grow.
  difficulty: 2
  format: choice
  options:
  - text: The pair checker
    correct: true
  - text: The single scan
    note: Both dimensions of the pair grid grow.
  case_of: trace
- key: another-measure
  concept: dsa-growth-rates
  kind: check
  dimension: application
  prompt: A linear scan reads 200 items. How many reads after a fivefold expansion?
  reference_answer: Multiply the size by five.
  difficulty: 2
  format: numeric
  answer: 1000
  tolerance: 0
  case_of: measure
- key: another-repair
  concept: dsa-growth-rates
  kind: check
  dimension: application
  prompt: Which has the tighter usual bound for 8n + 4 operations?
  reference_answer: Divide by n. The ratio approaches eight.
  difficulty: 2
  format: choice
  options:
  - text: O(n)
    correct: true
  - text: O(n²)
    note: Divide by n. The ratio approaches eight.
  case_of: repair
- key: another-decision
  concept: dsa-growth-rates
  kind: check
  dimension: application
  prompt: For exact work n², by what factor does cost grow when n triples?
  reference_answer: Both factors triple.
  difficulty: 2
  format: numeric
  answer: 9
  tolerance: 0
  case_of: decision
- key: another-new-case
  concept: dsa-growth-rates
  kind: check
  dimension: application
  prompt: One worker checks every order. Another checks every ordered pair including self. Which suffers more
    when demand doubles?
  reference_answer: Both dimensions of the pair grid grow.
  difficulty: 2
  format: choice
  options:
  - text: The pair checker
    correct: true
  - text: The single scan
    note: Both dimensions of the pair grid grow.
  case_of: new-case
- key: count
  concept: dsa-growth-rates
  kind: end_check
  stage: recall
  dimension: recall
  prompt: A linear scan reads 200 items. How many reads after a fivefold expansion?
  reference_answer: Multiply the size by five.
  difficulty: 2
  format: blanks
  typed: true
  text: Answer {{1000}}
- key: reason
  concept: dsa-growth-rates
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: Which has the tighter usual bound for 8n + 4 operations?
  reference_answer: Divide by n. The ratio approaches eight.
  difficulty: 3
  format: choice
  options:
  - text: O(n)
    correct: true
  - text: O(n²)
    note: Divide by n. The ratio approaches eight.
- key: elsewhere
  concept: dsa-growth-rates
  kind: end_check
  stage: transfer
  dimension: application
  prompt: A hall compares every pair of distinct guests once. How many pairs for 6 guests?
  reference_answer: Six times five counts each pair twice.
  difficulty: 3
  format: numeric
  answer: 15
  tolerance: 0
- key: first
  concept: dsa-growth-rates
  kind: end_check
  stage: apply
  dimension: application
  prompt: One worker checks every order. Another checks every ordered pair including self. Which suffers more
    when demand doubles?
  reference_answer: Both dimensions of the pair grid grow.
  difficulty: 2
  format: choice
  options:
  - text: The pair checker
    correct: true
  - text: The single scan
    note: Both dimensions of the pair grid grow.
- key: sequence
  concept: dsa-growth-rates
  kind: end_check
  dimension: application
  format: order
  prompt: Reconstruct the worked example from its starting state to its result.
  items:
  - Count n choices for the first order
  - Pair each with n choices
  - Multiply to get n² comparisons
  reference_answer: Count n choices for the first order → Pair each with n choices → Multiply to get n² comparisons
  difficulty: 2
  stage: apply
---

## Big-O: comparing growth {#prediction}
<!-- locator: Big-O: comparing growth -->
<!-- concept: dsa-growth-rates -->
<!-- short -->

<!-- figure: 1 -->

## The rule {#principle}
<!-- locator: The rule -->
<!-- concept: dsa-growth-rates -->
<!-- short -->

Big-O gives an upper bound on growth. Compare tight bounds for the same input measure. Fixed factors matter for a small run, but a squared term eventually dominates any fixed multiple of n.

<!-- task: trace -->

### Follow the changes
<!-- figure: 2 -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: dsa-growth-rates -->
<!-- short -->

**One worker checks every order. Another checks every ordered pair including self. Which suffers more when demand doubles?**

Test the proposed solution against the smallest example you can construct. Which step fails first?

<!-- task: repair -->

### Why the repair works
Add their costs to get linear growth. Only nesting a full scan per item multiplies these counts.

<!-- task: decision -->

<!-- task: new-case -->

### Take it with you
Divide by n. The ratio approaches eight.

**Check your result.** A hall compares every pair of distinct guests once. How many pairs for 6 guests? 15. Six times five counts each pair twice.

## Big-O: comparing growth {#read}
<!-- locator: Full text -->

**One worker checks every order. Another checks every ordered pair including self. Which suffers more when demand doubles?** Both dimensions of the pair grid grow.

Big-O gives an upper bound on growth. Compare tight bounds for the same input measure. Fixed factors matter for a small run, but a squared term eventually dominates any fixed multiple of n.

1. Count n choices for the first order
2. Pair each with n choices
3. Multiply to get n² comparisons

**For exact work n², by what factor does cost grow when n triples?** Both factors triple.

Add their costs to get linear growth. Only nesting a full scan per item multiplies these counts.

**Which has the tighter usual bound for 8n + 4 operations?** Divide by n. The ratio approaches eight.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [MIT 6.006 lecture notes](https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/pages/lecture-notes/)
- [Open Data Structures](https://opendatastructures.org/ods-python/)
