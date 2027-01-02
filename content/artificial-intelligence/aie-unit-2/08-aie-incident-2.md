---
slug: aie-incident-2
title: 'Incident: Perfect format, wrong date'
objectives:
- The value belongs to the wrong term
concepts:
- ai-fact-validation
exercises:
- key: case
  concept: ai-fact-validation
  kind: check
  format: steps
  dimension: analysis
  prompt: A student asked Front Desk when the fee is due. They came on the date it gave them, and were months off.
    This is the log. What happened?
  code:
  - Student requests fall
  - Saved Mar 6 for fall
  - Fall Oct 9, spring Mar 6
  - Schema accepted
  reference_answer: The stored value matches spring even though the user asked for fall.
  difficulty: 3
  solved:
  - The value belongs to the wrong term
  - Saved Mar 6 for fall
  - Compare the date with the row of the term that was asked for
  parts:
  - kind: choice
    ask: Which claim fits the evidence?
    right:
    - The value belongs to the wrong term
    wrong:
    - t: The record failed the format check
      note: Line 4 says that it was accepted.
    - t: The notice has the wrong dates in it
      note: Both terms have a date there. The mix-up came later.
    reply: The stored value matches spring even though the user asked for fall.
  - kind: line
    ask: Which line records the wrong step itself?
    isLog: true
    right: 2
    miss: Look for the moment when two things were put together.
    reply: “Saved Mar 6 for fall”. In the notice, March 6 stands next to spring.
  - kind: choice
    ask: What would you change and retest?
    right:
    - Compare the date with the row of the term that was asked for
    wrong:
    - t: 'Make the format check stricter: two digits for the day'
      note: “Mar 06” for fall would be just as wrong.
    - t: Ask the model to be more careful with dates
      note: Maybe it helps. But nothing would *notice* the next mix-up.
    reply: 'Then test both: a fall question must give October 9, and a spring question must give March 6.'
- key: retry-case
  concept: ai-fact-validation
  kind: check
  dimension: application
  difficulty: 2
  prompt: Which field distinguishes fall from spring?
  reference_answer: The term decides which row counts.
  format: choice
  options:
  - text: The term
    correct: true
  - text: How long the date is
    note: Both are about the same length.
  - text: The name of the form
    note: It’s the same form in both terms.
  case_of: case
- key: evidence
  concept: ai-fact-validation
  kind: end_check
  stage: apply
  dimension: application
  difficulty: 2
  prompt: How many of the two listed term dates match the saved date?
  reference_answer: March matches only spring.
  format: numeric
  answer: 1
  tolerance: 0
- key: challenge
  concept: ai-fact-validation
  kind: end_check
  stage: apply
  dimension: application
  difficulty: 2
  prompt: Both dates are valid strings. What input is needed to select the correct row?
  reference_answer: Both dates are correct. Only the question decides which one is *right*.
  format: choice
  options:
  - text: The term the student asked about
    correct: true
  - text: The date on which the student asked
    note: They may ask in June about spring.
  - text: The number of letters in the date
    note: That doesn’t pick a row.
---

## Perfect format, wrong date {#investigate}
<!-- locator: Investigation -->
<!-- short -->

Inspect the fictional Front Desk log. Pick a claim, point to the strongest evidence and decide how to test the repair.

<!-- task: case -->

## Perfect format, wrong date {#read}
<!-- locator: Full text -->

Front Desk saves a valid date that does not belong to the requested term.

- Student requests fall
- Saved Mar 6 for fall
- Fall Oct 9, spring Mar 6
- Schema accepted

**Finding.** The stored value matches spring even though the user asked for fall. Before saving, look up the row of the term that was asked for and compare the date. Then test both: a fall question must give October 9, and a spring question must give March 6.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Reduce hallucinations](https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations) on checking values against their source.
