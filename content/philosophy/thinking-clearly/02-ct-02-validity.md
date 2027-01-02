---
slug: ct-02-validity
title: Valid and sound
objectives:
- All birds swim. A sparrow is a bird. Therefore a sparrow swims. Assume the first premise is false. What still
  works?
concepts:
- validity
exercises:
- key: ct-recall
  concept: validity
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: Where does “An unpaid person is outside” belong?
  typed: false
  text: Choose {{Guaranteed if all members pay}}.
  decoys:
  - Not guaranteed
  reference_answer: “An unpaid person is outside” belongs under “Guaranteed if all members pay”. Validity means
    no possible case has true premises and a false conclusion. Soundness adds true premises. Test the structure
    before investigating the facts.
  difficulty: 2
- key: ct-apply
  concept: validity
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: Classify “Nonmembers never pay”.
  typed: false
  text: Choose {{Not guaranteed}}.
  decoys:
  - Guaranteed if all members pay
  reference_answer: “Nonmembers never pay” belongs under “Not guaranteed”. Validity means no possible case has true
    premises and a false conclusion. Soundness adds true premises. Test the structure before investigating the facts.
  difficulty: 1
- key: ct-groups
  concept: validity
  kind: check
  dimension: application
  format: sort
  prompt: Separate the two kinds of statements.
  groups:
    Guaranteed if all members pay:
    - Member Jo pays
    Not guaranteed:
    - Every payer is a member
  reference_answer: “Member Jo pays” belongs under “Guaranteed if all members pay”. “Every payer is a member” belongs
    under “Not guaranteed”.
  difficulty: 2
- key: ct-argument-practice
  concept: validity
  kind: check
  dimension: application
  format: fix
  prompt: Which sentence needs repair?
  lines:
  - All finalists trained. Jo trained.
  - Jo must be a finalist.
  wrong: 1
  fix: Jo might be a finalist.
  decoys:
  - Jo cannot be a finalist.
  replies:
  - piece: Jo cannot be a finalist.
    note: Other people may train. Membership implies training in only one direction.
  reference_answer: Other people may train. Membership implies training in only one direction.
  difficulty: 2
- key: ct-argument
  kind: end_check
  concept: validity
  dimension: analysis
  format: fix
  difficulty: 3
  prompt: Which part of this argument needs repair?
  lines:
  - Every editor carries a pass.
  - Kai carries a pass.
  - Kai must be an editor.
  wrong: 2
  fix: Kai might be an editor.
  decoys:
  - Kai must manage the editors.
  reference_answer: A visitor could also have a pass. The rule says what editors carry, not who can carry it.
  replies:
  - piece: Kai must manage the editors.
    note: A visitor could also have a pass. The rule says what editors carry, not who can carry it.
  stage: apply
- key: ct-argument-guided
  kind: end_check
  concept: validity
  dimension: analysis
  format: fix
  difficulty: 1
  prompt: Compare the two sentences. Which claim goes beyond its support?
  lines:
  - Every athlete must be a swimmer.
  - Every swimmer is an athlete.
  wrong: 0
  fix: Some athletes may play other sports.
  decoys:
  - No athlete swims.
  reference_answer: Try a runner who does not swim. The original rule still holds.
  replies:
  - piece: No athlete swims.
    note: Try a runner who does not swim. The original rule still holds.
  stage: apply
- key: ct-contrast
  concept: validity
  kind: end_check
  stage: distinguish
  dimension: application
  format: choice
  prompt: No blue pass expires. This blue pass expires. Can both premises be true together?
  options:
  - text: 'No'
    correct: true
  - text: 'Yes'
    note: One named counterexample conflicts with the universal rule.
  reference_answer: One named counterexample conflicts with the universal rule.
  difficulty: 3
- key: ct-transfer
  concept: validity
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: A working sensor flashes. It flashes. Which alternative defeats the diagnosis?
  options:
  - text: A broken sensor can flash too
    correct: true
  - text: A working sensor flashes often
    note: One case with a flash and a broken sensor defeats the converse.
  reference_answer: One case with a flash and a broken sensor defeats the converse.
  difficulty: 4
---

## What follows? {#predict}
<!-- locator: Prediction -->
<!-- concept: validity -->
<!-- short -->

<!-- figure: 1 -->

### Change one condition
<!-- figure: 2 -->

## Valid and sound {#idea}
<!-- locator: Rule -->
<!-- short -->

Validity means no possible case has true premises and a false conclusion. Soundness adds true premises. Test the structure before investigating the facts.

<!-- task: ct-groups -->

<!-- task: ct-argument-practice -->

### Test the limit
Other people may train. Membership implies training in only one direction.

## Valid and sound {#read}
<!-- locator: Full text -->

**All birds swim. A sparrow is a bird. Therefore a sparrow swims. Assume the first premise is false. What still works?** The inference.

Validity means no possible case has true premises and a false conclusion. Soundness adds true premises. Test the structure before investigating the facts.

- All A are B → X is A → X is B
- Some A are B → X is A → Unknown
- All A are B → X is B → May be outside A

**What can we conclude?** All finalists trained. Jo trained. Jo might be a finalist. Other people may train. Membership implies training in only one direction.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Validity and soundness](https://iep.utm.edu/val-snd/)
