---
slug: aie-02-grounding
title: Confident wrong answers
objectives:
- Tell repeated answers from checked answers
- Decide what to say when there’s no source
concepts:
- ai-grounding
exercises:
- key: agree-or-check
  concept: ai-grounding
  kind: check
  dimension: application
  format: sort
  groups:
    Shows that it’s consistent:
    - Asking again in other words
    - Asking a second time tomorrow
    Checks the fact:
    - Opening the fee table
    - Calling the fee office
  replies:
  - piece: Asking again in other words
    note: You’d test its wording. The source is still missing.
  - piece: Calling the fee office
    note: They set the fee. That’s independent of the model.
  prompt: 'Front Desk says: “The fee is $40.” What does each of these do?'
  reference_answer: A check needs something that doesn’t come from the model.
  difficulty: 2
- key: agree-or-check-2
  concept: ai-grounding
  kind: check
  dimension: application
  format: sort
  groups:
    Shows that it’s consistent:
    - Your friend says it again, louder
    - Your friend’s brother heard it from your friend
    Checks the fact:
    - The time on the ticket
    - The website of the concert hall
  replies:
  - piece: Your friend’s brother heard it from your friend
    note: Two people, one source.
  prompt: 'A friend says: “The concert starts at 8.” What does each of these do?'
  reference_answer: The brother sounds like a second source. He only passes on the first.
  difficulty: 2
  case_of: agree-or-check
- key: what-may-you-say
  concept: ai-grounding
  kind: check
  dimension: application
  format: steps
  code:
  - The library closes at 10 pm.
  - It opens at 8 am.
  - I used today’s notice.
  solved:
  - Go through the answer claim by claim. Which one can you find in the notice?
  - If something’s missing in the source, say so. Don’t fill the gap.
  parts:
  - kind: line
    ask: Tap the line that has nothing behind it.
    right: 2
    miss: Look for it in the notice. Is it there?
    reply: The notice says nothing about the morning.
  - kind: choice
    ask: What should stand there instead?
    right:
    - “The notice gives no opening time”
    wrong:
    - t: “It probably opens at 8 am, like most do”
      note: “Probably” makes a guess sound careful. It’s still a guess.
    - t: “It opens 14 hours before it closes”
      note: A sum can’t find a time that nobody wrote down.
    reply: The reader now knows what to ask the library.
  prompt: 'The notice says: “The library closes at 10 pm.” Front Desk writes the answer below.'
  reference_answer: One true line doesn’t vouch for the next one.
  difficulty: 3
- key: what-may-you-say-2
  concept: ai-grounding
  kind: check
  dimension: application
  format: steps
  code:
  - Line 4 stops at the hospital.
  - I used the bus notice.
  - It runs every 10 minutes.
  solved:
  - Go through the answer claim by claim. Which one can you find in the notice?
  - If something’s missing in the source, say so. Don’t fill the gap.
  parts:
  - kind: line
    ask: Tap the line that has nothing behind it.
    right: 3
    miss: Look for it in the notice. Is it there?
    reply: The notice doesn’t say how often.
  - kind: choice
    ask: What should stand there instead?
    right:
    - “The notice doesn’t say how often it runs”
    wrong:
    - t: “It runs often enough for most visitors”
      note: Who says so? That’s vaguer, and still made up.
    - t: “It runs every 10 to 20 minutes or so”
      note: A wider guess is still a guess.
    reply: An honest gap is more useful than a wrong bus time.
  prompt: 'The bus notice says: “Line 4 stops at the hospital.” An assistant writes the answer below.'
  reference_answer: Check each claim by itself.
  difficulty: 3
  case_of: what-may-you-say
- key: grounding-recall-1
  concept: ai-grounding
  kind: end_check
  stage: recall
  dimension: application
  format: blanks
  prompt: Why isn’t a repeated answer a checked answer?
  reference_answer: Ten copies of a newspaper don’t make a story truer.
  difficulty: 1
  text: All runs come from the {{same model}}. A check needs a source that’s {{independent}} of it.
  decoys:
  - same source list
  - longer
- key: grounding-recall-2
  concept: ai-grounding
  kind: end_check
  stage: recall
  dimension: application
  format: sort
  prompt: There’s no source for a claim. Which reactions are honest?
  reference_answer: The reader has to be able to see where the knowledge ends.
  difficulty: 2
  groups:
    Honest:
    - Say what’s missing
    - Name who would know
    Hides the gap:
    - Add the word “probably”
    - Give a typical value
  replies:
  - piece: Add the word “probably”
    note: It softens the sentence, but the reader still takes the guess home.
- key: grounding-apply-1
  concept: ai-grounding
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: Front Desk gives a different phone number in each of three runs. What do you do?
  reference_answer: Different answers are a useful warning. They don’t tell you which one is right.
  difficulty: 2
  options:
  - text: Look up the number in the directory
    correct: true
  - text: Take the number that came up most often
    note: Two out of three guesses can still be guesses.
  - text: Ask ten more times and then compare
    note: You’d learn more about the model, and nothing about the number.
- key: grounding-apply-2
  concept: ai-grounding
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A reply makes 9 claims. The source supports 4 and contradicts 2. How many claims must you mark as “not
    in the source”?
  reference_answer: 9 − 4 − 2. These are the dangerous ones, since nothing looks wrong about them.
  difficulty: 2
  answer: 3
  tolerance: 0
  unit: claims
- key: grounding-distinguish-1
  concept: ai-grounding
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: choice
  prompt: Two summaries name the same wrong year. Both of them cite the same article. What have you found?
  reference_answer: A claim with a source can be wrong, too. But now you know where to look.
  difficulty: 3
  options:
  - text: One source with a mistake in it
    correct: true
  - text: Two sources that confirm each other
    note: They both copied from one place.
  - text: A hallucination in both of the summaries
    note: They do have a source. It’s the source that’s wrong.
- key: grounding-transfer-1
  concept: ai-grounding
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: 'A student paper gets a tip: the same rumor from four people. What should the editor ask first?'
  reference_answer: Count sources, not voices.
  difficulty: 4
  options:
  - text: “Who did each of you hear it from?”
    correct: true
  - text: “How sure is each of you about it?”
    note: All four can be sure, and all four can have it from one person.
  - text: “Could a fifth person confirm it?”
    note: Only if that one didn’t hear it from the other four.
- key: grounding-connect-1
  concept: ai-grounding
  kind: end_check
  stage: connect
  dimension: synthesis
  format: fix
  prompt: One line of this rule for Front Desk lets guesses through. Fix it.
  reference_answer: The rule for the *missing* case decides how honest your assistant is.
  difficulty: 3
  lines:
  - Answer from the notice you were given
  - If it’s missing, give a likely value
  - Name the notice you used
  wrong: 1
  fix: If it’s missing, say so
  decoys:
  - If it’s missing, try three times
  - If it’s missing, sound less sure
  replies:
  - piece: If it’s missing, try three times
    note: Three guesses that agree are still a guess.
  - piece: If it’s missing, sound less sure
    note: Then the reader gets a shy guess.
---

## Three times the same answer {#part-1}
<!-- locator: Idea 1 -->
<!-- concept: ai-grounding -->
<!-- short -->

Front Desk sounds friendly and sure. That’s a problem, as it sounds just as sure when it’s wrong.

<!-- figure: 1 -->

### What do you know now?
<!-- figure: 2 -->

<!-- task: agree-or-check -->

### When there’s nothing to check with
Sometimes there’s no list and no notice. Then the best answer is a short one: say **what’s missing**, and **who would know**.

<!-- task: what-may-you-say -->

### Tell a friend
Asking again tells you whether a model is *consistent*. Only an independent source tells you whether it’s *right*.

## A worked example {#full-1}
<!-- locator: Full text -->

A student asks: “When does the pool open on Sunday, and what does it cost?” Front Desk has one page: “Pool: Sunday 9 am to 5 pm.”

1. **Split the question.** There are two claims to make: a time and a price.
2. **Look for each one.** The time is on the page. The price isn’t.
3. **Answer what you have, and name the gap.** “On Sunday, the pool opens at 9 am. The page doesn’t give a price. The sports office can tell you.”

The tempting answer is “9 am, and it costs $5”. Half of it is true, and that’s what makes the other half so easy to believe.

## Why do models guess at all? {#full-2}
<!-- locator: Full text -->

A model learns to continue text. In its training texts, a question is nearly always followed by an answer, and rarely by “I don’t know”.

Tests make it worse. If a test gives a point for a right answer and nothing for “I don’t know”, then guessing pays. It’s like an exam without penalties: you never leave a question blank. Researchers at OpenAI argue that this is one reason why models keep guessing.

You can push back in two ways. Give the model the source, and count an honest “I don’t know” as better than a wrong answer when you test it. The next lessons show how.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Why language models hallucinate](https://openai.com/index/why-language-models-hallucinate/) explains how tests can reward guessing.
