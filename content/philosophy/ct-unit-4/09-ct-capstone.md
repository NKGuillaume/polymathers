---
slug: ct-capstone
title: 'Capstone: Run the editorial desk'
objectives:
- Decide which headline to publish as the evidence changes.
concepts:
- ct-update
exercises:
- key: ct-argument-headline
  kind: check
  concept: ct-update
  dimension: analysis
  format: fix
  difficulty: 3
  prompt: Which part of this argument needs repair?
  lines:
  - Our poll reached 40 cycling-club members.
  - Thirty favor closing Elm Street to cars.
  - Three quarters of all residents favor the closure.
  - The town votes on Friday.
  wrong: 2
  fix: Three quarters of the club respondents favor it.
  decoys:
  - Three quarters of voters oppose the plan.
  reference_answer: The sample covers club respondents. It cannot establish what the entire town thinks.
  replies:
  - piece: Three quarters of voters oppose the plan.
    note: The sample covers club respondents. It cannot establish what the entire town thinks.
- key: verify
  concept: ct-update
  kind: check
  dimension: application
  difficulty: 2
  prompt: Two newsletters repeat our survey. What did they add?
  reference_answer: Both copied the same forty responses.
  format: choice
  options:
  - text: Reach, with no new sample
    correct: true
  - text: Two independent samples
    note: Both copied the same forty responses.
- key: publish
  concept: ct-update
  kind: check
  dimension: application
  difficulty: 2
  prompt: The town clerk confirms the vote date. What can run now?
  reference_answer: The clerk verified a date. Only the club sample describes preferences.
  format: choice
  options:
  - text: Report the club result with its limits and the verified date
    correct: true
  - text: Declare a townwide majority for closure
    note: The clerk verified a date. Only the club sample describes preferences.
- key: press-0
  concept: ct-update
  kind: end_check
  stage: apply
  dimension: application
  difficulty: 2
  prompt: A correction reduces club support to 28 of 40. What percent should replace 75?
  reference_answer: 28 divided by 40 is 0.70.
  format: numeric
  answer: 70
  tolerance: 0
- key: press-1
  concept: ct-update
  kind: end_check
  stage: apply
  dimension: application
  difficulty: 2
  prompt: A poll is withdrawn after duplicate votes are discovered. What changes?
  reference_answer: A compromised count cannot support the published percentage.
  format: choice
  options:
  - text: Remove its estimate pending a recount
    correct: true
  - text: Keep the number if it is popular
    note: A compromised count cannot support the published percentage.
- key: press-2
  concept: ct-update
  kind: end_check
  stage: apply
  dimension: application
  difficulty: 2
  prompt: A separate town sample disagrees with the club. Can both correctly describe their respondents?
  reference_answer: The two populations can have different preferences.
  format: choice
  options:
  - text: 'Yes'
    correct: true
  - text: 'No'
    note: The two populations can have different preferences.
- key: press-3
  concept: ct-update
  kind: end_check
  stage: transfer
  dimension: application
  difficulty: 2
  prompt: What belongs in a correction visible to the original audience?
  reference_answer: Readers need the new information to adjust what they believe.
  format: choice
  options:
  - text: The revised figure and why it changed
    correct: true
  - text: Only an apology
    note: Readers need the new information to adjust what they believe.
---

## Would you publish? {#newsroom}
<!-- locator: Decision desk -->
<!-- short -->

You edit the town paper. A club poll lands ten minutes before deadline. Rate the headline before opening the notebook, then update your confidence.

<!-- task: ct-argument-headline -->

<!-- task: verify -->

<!-- task: publish -->

### Before you leave
Which finding changed your estimate most? Name one piece of evidence that could change it again.

## The editor’s call {#read}
<!-- locator: Full text -->

The cycling club reports 30 supporters among 40 respondents. Two newsletters copied the same poll. The town clerk confirms Friday’s vote. A club survey tells you about respondents. A townwide estimate needs a sample that represents the town.

A defensible headline is “30 of 40 cycling club respondents support Elm Street closure.” Report the sample and the source. Keep your confidence in that count separate from your confidence in a townwide majority.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Thought experiments](https://plato.stanford.edu/entries/thought-experiment/)
