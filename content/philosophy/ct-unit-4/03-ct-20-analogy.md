---
slug: ct-20-analogy
title: Analogies
objectives:
- A team treats a shared document like a printed flyer. Which difference matters for correcting a mistake?
concepts:
- ct-analogy
exercises:
- key: ct-recall
  concept: ct-analogy
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: Where does “Does a copy update automatically?” belong?
  typed: false
  text: Choose {{Relevant to reuse}}.
  decoys:
  - Surface resemblance
  reference_answer: “Does a copy update automatically?” belongs under “Relevant to reuse”. An analogy supports an
    inference only through relevant similarities. Name the mechanism that makes the source case work. Check whether
    it also operates in the target.
  difficulty: 2
- key: ct-apply
  concept: ct-analogy
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: Classify “Matching typeface”.
  typed: false
  text: Choose {{Surface resemblance}}.
  decoys:
  - Relevant to reuse
  reference_answer: “Matching typeface” belongs under “Surface resemblance”. An analogy supports an inference only
    through relevant similarities. Name the mechanism that makes the source case work. Check whether it also operates
    in the target.
  difficulty: 1
- key: ct-groups
  concept: ct-analogy
  kind: check
  dimension: application
  format: sort
  prompt: Separate the two kinds of statements.
  groups:
    Relevant to reuse:
    - Can users edit the original?
    Surface resemblance:
    - Matching border color
  reference_answer: “Can users edit the original?” belongs under “Relevant to reuse”. “Matching border color” belongs
    under “Surface resemblance”.
  difficulty: 2
- key: ct-argument-practice
  concept: ct-analogy
  kind: check
  dimension: application
  format: fix
  prompt: Which sentence needs repair?
  lines:
  - A city is like a household because both spend money.
  - Their borrowing rules match.
  wrong: 1
  fix: Compare their borrowing powers.
  decoys:
  - Their incomes are identical.
  replies:
  - piece: Their incomes are identical.
    note: Sharing one feature does not transfer all financial constraints.
  reference_answer: Sharing one feature does not transfer all financial constraints.
  difficulty: 2
- key: ct-argument
  kind: end_check
  concept: ct-analogy
  dimension: analysis
  format: fix
  difficulty: 3
  prompt: Which part of this argument needs repair?
  lines:
  - A tent and a house both provide shelter.
  - The same heating design must work in both.
  - Their walls use different materials.
  wrong: 1
  fix: Compare insulation before choosing a heater.
  decoys:
  - Equal floor area guarantees equal heat loss.
  reference_answer: Heat retention depends on insulation. Sharing a purpose is insufficient.
  replies:
  - piece: Equal floor area guarantees equal heat loss.
    note: Heat retention depends on insulation. Sharing a purpose is insufficient.
  stage: apply
- key: ct-argument-guided
  kind: end_check
  concept: ct-analogy
  dimension: analysis
  format: fix
  difficulty: 1
  prompt: Compare the two sentences. Which claim goes beyond its support?
  lines:
  - Two cities share a name.
  - Their bus networks must work equally well.
  wrong: 1
  fix: Compare routes and demand.
  decoys:
  - Their populations must match.
  reference_answer: A name has no mechanism for moving passengers.
  replies:
  - piece: Their populations must match.
    note: A name has no mechanism for moving passengers.
  stage: apply
- key: ct-contrast
  concept: ct-analogy
  kind: end_check
  stage: distinguish
  dimension: application
  format: choice
  prompt: Two programs use the same logo. Does a failure in one predict a failure in the other?
  options:
  - text: Only if a relevant component is shared
    correct: true
  - text: Yes, the branding connects them
    note: A shared cause could transfer risk. A symbol alone supplies none.
  reference_answer: A shared cause could transfer risk. A symbol alone supplies none.
  difficulty: 3
- key: ct-transfer
  concept: ct-analogy
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: A successful outdoor queue design is moved indoors. Which difference matters for crowding?
  options:
  - text: Available waiting space
    correct: true
  - text: The event name
    note: The design depends on how many people can wait safely in the space.
  reference_answer: The design depends on how many people can wait safely in the space.
  difficulty: 4
---

## What follows? {#predict}
<!-- locator: Prediction -->
<!-- concept: ct-analogy -->
<!-- short -->

<!-- figure: 1 -->

### Change one condition
<!-- figure: 2 -->

## Analogies {#idea}
<!-- locator: Rule -->
<!-- short -->

An analogy supports an inference only through relevant similarities. Name the mechanism that makes the source case work. Check whether it also operates in the target.

<!-- task: ct-groups -->

<!-- task: ct-argument-practice -->

### Test the limit
Sharing one feature does not transfer all financial constraints.

## Analogies {#read}
<!-- locator: Full text -->

**A team treats a shared document like a printed flyer. Which difference matters for correcting a mistake?** Who can see later edits.

An analogy supports an inference only through relevant similarities. Name the mechanism that makes the source case work. Check whether it also operates in the target.

- Shared link → Edit original → Readers see change
- Paper copy → Edit original → Copies stay old
- Downloaded file → Separate copy → Check distribution

**What can we conclude?** A city is like a household because both spend money. Compare their borrowing powers. Sharing one feature does not transfer all financial constraints.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Thought experiments](https://plato.stanford.edu/entries/thought-experiment/)
