---
slug: pr-05-negating-a-claim
title: Negating a claim
objectives:
- What is the real opposite of for-all?
- What is the real opposite of there-exists?
concepts:
- negating-quantifiers
exercises:
- key: trace
  concept: negating-quantifiers
  kind: check
  dimension: application
  format: order
  prompt: Build the example in order. Start with the given data, then make the change and find the result.
  items:
  - Name the quantifier
  - Swap it
  - Negate the inside
  reference_answer: Name the quantifier → Swap it → Negate the inside
  difficulty: 2
- key: measure
  concept: negating-quantifiers
  kind: check
  dimension: application
  format: numeric
  prompt: "Not every student passed. How many failures does that need at minimum?"
  answer: 1
  tolerance: 0
  reference_answer: "One failure is enough."
  difficulty: 2
- key: repair
  concept: negating-quantifiers
  kind: check
  dimension: application
  prompt: Find the faulty line and replace it. Which change fixes the reasoning?
  reference_answer: "Not every means at least one failure"
  difficulty: 2
  format: fix
  lines:
  - "Not every means none"
  - "Not every means at least one failure"
  - The rule still needs a check
  wrong: 0
  fix: "Not every means at least one failure"
  decoys:
  - "Not some means at least one"
  replies:
  - piece: "Not some means at least one"
    note: "An AI turns for-all into none. Which step fails?"
- key: decision
  concept: negating-quantifiers
  kind: check
  dimension: application
  prompt: "What denies for-all?"
  reference_answer: "one counterexample"
  difficulty: 2
  format: blanks
  text: "The answer is {{one counterexample}}."
  decoys:
  - "every case fails"
  replies:
  - piece: "every case fails"
    note: "An AI turns for-all into none. Which step fails?"
- key: new-case
  concept: negating-quantifiers
  kind: check
  dimension: application
  format: numeric
  prompt: "Not some student scored 100. How many must have failed to score 100?"
  answer: 0
  tolerance: 0
  reference_answer: "For-all failed means zero scored 100."
  difficulty: 2
- key: another-trace
  concept: negating-quantifiers
  kind: check
  dimension: application
  format: choice
  case_of: trace
  prompt: "The report says every backup ran. Which denial is the real opposite?"
  reference_answer: "At least one backup did not run"
  difficulty: 2
  options:
  - text: "At least one backup did not run"
    correct: true
  - text: "No backup ran"
    note: "An AI turns for-all into none. Which step fails?"
- key: another-measure
  concept: negating-quantifiers
  kind: check
  dimension: application
  format: numeric
  case_of: measure
  prompt: "Smaller case. Not every student passed. How many failures does that need at minimum?"
  answer: 1
  tolerance: 0
  reference_answer: "One failure is enough."
  difficulty: 2
- key: another-repair
  concept: negating-quantifiers
  kind: check
  dimension: application
  format: numeric
  case_of: repair
  prompt: "A repaired count. Not some student scored 100. How many must have failed to score 100?"
  answer: 0
  tolerance: 0
  reference_answer: "For-all failed means zero scored 100."
  difficulty: 2
- key: another-decision
  concept: negating-quantifiers
  kind: check
  dimension: application
  format: numeric
  case_of: decision
  prompt: "Apply the decision. Not some student scored 100. How many must have failed to score 100?"
  answer: 0
  tolerance: 0
  reference_answer: "For-all failed means zero scored 100."
  difficulty: 2
- key: another-new-case
  concept: negating-quantifiers
  kind: check
  dimension: application
  format: numeric
  case_of: new-case
  prompt: "Not some student scored 100. How many must have failed to score 100?"
  answer: 0
  tolerance: 0
  reference_answer: "For-all failed means zero scored 100."
  difficulty: 2
- key: count
  concept: negating-quantifiers
  kind: end_check
  stage: recall
  dimension: recall
  prompt: "Not every student passed. Minimum failures?"
  reference_answer: "One failure is enough."
  difficulty: 2
  format: blanks
  typed: true
  text: "Answer {{1}}"
- key: reason
  concept: negating-quantifiers
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: "Which is the negation of for-all?"
  reference_answer: "One counterexample is the opposite."
  difficulty: 2
  format: choice
  options:
  - text: "There exists a failure"
    correct: true
  - text: "Every case fails"
    note: "One counterexample is the opposite."
- key: elsewhere
  concept: negating-quantifiers
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: "A fresh setting. Not some student scored 100. How many must have failed to score 100?"
  answer: 0
  tolerance: 0
  reference_answer: "For-all failed means zero scored 100."
  difficulty: 2
- key: first
  concept: negating-quantifiers
  kind: end_check
  stage: apply
  dimension: application
  prompt: "Someone says a student scored 100. Which denial ends that?"
  reference_answer: "There-exists dies only when every case fails."
  difficulty: 2
  format: choice
  options:
  - text: "No student scored 100"
    correct: true
  - text: "One student did not"
    note: "There-exists dies only when every case fails."
- key: sequence
  concept: negating-quantifiers
  kind: end_check
  dimension: application
  format: order
  prompt: Put the reasoning in order, starting with the given data.
  items:
  - Name the quantifier
  - Swap it
  - Negate the inside
  reference_answer: Name the quantifier → Swap it → Negate the inside
  difficulty: 2
  stage: apply
---

## Negating a claim {#prediction}
<!-- locator: Negating a claim -->
<!-- concept: negating-quantifiers -->
<!-- short -->

An AI denies every student passed by saying no student passed. What is the real opposite?

### Try it
An AI denies every student passed by saying no student passed. What is the real opposite?

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: negating-quantifiers -->
<!-- short -->

The negation of for-all is there exists a counterexample. The negation of there-exists is for-all, it fails.

### A closer look
<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: negating-quantifiers -->
<!-- short -->

**An AI turns for-all into none. Which step fails?**

Test the claim against the smallest example you can construct. Which step fails first?

What would change your mind: a single counterexample, or a number the claim left out.

<!-- task: repair -->

### Why the repair works
Not every is not the same as none. One counterexample is enough.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
Which denial is weaker than the AI wrote, and still ends the claim?

## Negating a claim {#read}
<!-- locator: Full text -->

**An AI denies every student passed by saying no student passed. What is the real opposite?** The negation of for-all is there exists a counterexample. The negation of there-exists is for-all, it fails.

1. Name the quantifier
2. Swap it
3. Negate the inside

**Not every student passed. How many failures does that need at minimum?** One failure is enough.

Not every is not the same as none. One counterexample is enough.

**What denies for-all?** one counterexample

### Compare the outcomes
Not every is one failure. The AI wrote none, which is stronger and may be false.

**Watch for this mistake.** An AI turns for-all into none. Which step fails?

**Think back.** Which denial is weaker than the AI wrote, and still ends the claim?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?
