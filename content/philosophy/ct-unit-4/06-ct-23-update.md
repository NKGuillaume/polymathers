---
slug: ct-23-update
title: Changing your mind well
objectives:
- A source retracts the only quote behind a headline. What should change first?
concepts:
- ct-update
exercises:
- key: ct-recall
  concept: ct-update
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: Where does “Independent witness confirms location” belong?
  typed: false
  text: Choose {{Justifies an update}}.
  decoys:
  - Adds no new evidence
  reference_answer: “Independent witness confirms location” belongs under “Justifies an update”. Update the claim
    touched by the evidence. Explain your prior view, what changed and what remains uncertain. Correct the public
    record when other people may still rely on it.
  difficulty: 2
- key: ct-apply
  concept: ct-update
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: Classify “A duplicate screenshot”.
  typed: false
  text: Choose {{Adds no new evidence}}.
  decoys:
  - Justifies an update
  reference_answer: “A duplicate screenshot” belongs under “Adds no new evidence”. Update the claim touched by the
    evidence. Explain your prior view, what changed and what remains uncertain. Correct the public record when other
    people may still rely on it.
  difficulty: 1
- key: ct-groups
  concept: ct-update
  kind: check
  dimension: application
  format: sort
  prompt: Separate the two kinds of statements.
  groups:
    Justifies an update:
    - Original file contradicts date
    Adds no new evidence:
    - A louder retelling
  reference_answer: “Original file contradicts date” belongs under “Justifies an update”. “A louder retelling” belongs
    under “Adds no new evidence”.
  difficulty: 2
- key: ct-argument-practice
  concept: ct-update
  kind: check
  dimension: application
  format: fix
  prompt: Which sentence needs repair?
  lines:
  - A report corrects one date but confirms the location.
  - Everything is false.
  wrong: 1
  fix: Correct the date only.
  decoys:
  - Ignore the correction.
  replies:
  - piece: Ignore the correction.
    note: Revise the affected claim and retain independently supported details.
  reference_answer: Revise the affected claim and retain independently supported details.
  difficulty: 2
- key: ct-argument
  kind: end_check
  concept: ct-update
  dimension: analysis
  format: fix
  difficulty: 3
  prompt: Which part of this argument needs repair?
  lines:
  - The organizer corrects the start time.
  - All the event details must be wrong.
  - The venue independently confirms the room.
  wrong: 1
  fix: Revise the time and retain the verified room.
  decoys:
  - Keep the old time because the room is right.
  reference_answer: A targeted correction changes the time. It does not overturn independent evidence about the
    venue.
  replies:
  - piece: Keep the old time because the room is right.
    note: A targeted correction changes the time. It does not overturn independent evidence about the venue.
  stage: apply
- key: ct-argument-guided
  kind: end_check
  concept: ct-update
  dimension: analysis
  format: fix
  difficulty: 1
  prompt: Compare the two sentences. Which claim goes beyond its support?
  lines:
  - The only supporting document was withdrawn.
  - That makes the claim more certain.
  wrong: 1
  fix: Reduce confidence pending verification.
  decoys:
  - The claim is definitely false.
  reference_answer: Losing support weakens a case without proving the opposite.
  replies:
  - piece: The claim is definitely false.
    note: Losing support weakens a case without proving the opposite.
  stage: apply
- key: ct-contrast
  concept: ct-update
  kind: end_check
  stage: distinguish
  dimension: application
  format: choice
  prompt: A critic repeats a known objection in stronger language. Must confidence fall again?
  options:
  - text: 'No'
    correct: true
  - text: 'Yes'
    note: The strength of the wording adds no new observation.
  reference_answer: The strength of the wording adds no new observation.
  difficulty: 3
- key: ct-transfer
  concept: ct-update
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: A test disproves a public recommendation you gave yesterday. What response helps people who already saw
    it?
  options:
  - text: Publish a visible correction with the new evidence
    correct: true
  - text: Edit only your private notes
    note: The update must reach people who might rely on the earlier recommendation.
  reference_answer: The update must reach people who might rely on the earlier recommendation.
  difficulty: 4
---

## What follows? {#predict}
<!-- locator: Prediction -->
<!-- concept: ct-update -->
<!-- short -->

<!-- figure: 1 -->

### Change one condition
<!-- figure: 2 -->

## Changing your mind well {#idea}
<!-- locator: Rule -->
<!-- short -->

Update the claim touched by the evidence. Explain your prior view, what changed and what remains uncertain. Correct the public record when other people may still rely on it.

<!-- task: ct-groups -->

<!-- task: ct-argument-practice -->

### Test the limit
Revise the affected claim and retain independently supported details.

## Changing your mind well {#read}
<!-- locator: Full text -->

**A source retracts the only quote behind a headline. What should change first?** Confidence in that headline.

Update the claim touched by the evidence. Explain your prior view, what changed and what remains uncertain. Correct the public record when other people may still rely on it.

- Single quote → Provisional story → Wait
- Independent record → Corroboration → Raise confidence
- Record corrected → Check scope → Revise

**What can we conclude?** A report corrects one date but confirms the location. Correct the date only. Revise the affected claim and retain independently supported details.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Thought experiments](https://plato.stanford.edu/entries/thought-experiment/)
