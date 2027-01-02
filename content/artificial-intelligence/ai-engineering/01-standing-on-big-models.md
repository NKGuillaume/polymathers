---
slug: standing-on-big-models
title: Predicting the next piece of text
objectives:
- Say what a token’s probability measures, and what it doesn’t
- Predict which tokens top-k and top-p leave in the draw
concepts:
- token-sampling
exercises:
- key: who-stays
  concept: token-sampling
  kind: check
  dimension: application
  format: steps
  code:
  - open    0.70
  - closed  0.20
  - on      0.06
  - in      0.04
  solved:
  - Sort the tokens from likely to unlikely first.
  - Top-k counts tokens. Top-p adds up chances.
  - 'Smaller case: 0.6, 0.3, 0.1 and p = 0.8. 0.6 isn’t enough, 0.6 + 0.3 is. Two stay.'
  parts:
  - kind: number
    ask: Top-k with k = 3. How many tokens stay in the draw?
    right: 3
    slips:
    - t: 4
      note: k says how many stay. The fourth is out.
    - t: 1
      note: That would be “always the top one”.
    reply: open, closed and on.
  - kind: number
    ask: Top-p with p = 0.6. How many stay now?
    right: 1
    slips:
    - t: 2
      note: Is the first one enough by itself?
    - t: 3
      note: That was k. Now you add up chances.
    reply: “open” has 0.7, which already reaches 0.6.
  prompt: After “The office is”, the model gives these chances.
  reference_answer: Top-k always keeps the same number. Top-p keeps few when the model is sure.
  difficulty: 2
- key: who-stays-2
  concept: token-sampling
  kind: check
  dimension: application
  format: steps
  code:
  - blue    0.35
  - green   0.30
  - red     0.20
  - black   0.15
  solved:
  - Sort the tokens from likely to unlikely first.
  - Top-k counts tokens. Top-p adds up chances.
  - 'Smaller case: 0.6, 0.3, 0.1 and p = 0.8. 0.6 isn’t enough, 0.6 + 0.3 is. Two stay.'
  parts:
  - kind: number
    ask: Top-k with k = 2. How many tokens stay in the draw?
    right: 2
    slips:
    - t: 4
      note: k says how many stay.
    - t: 1
      note: That would be “always the top one”.
    reply: blue and green.
  - kind: number
    ask: Top-p with p = 0.8. How many stay now?
    right: 3
    slips:
    - t: 2
      note: 0.35 + 0.3 = 0.65. Is that 0.8?
    - t: 4
      note: 'Three are enough: 0.35 + 0.3 + 0.2 = 0.85.'
    reply: 0.65 is too little, 0.85 is enough.
  prompt: After “My favorite color is”, the model gives these chances.
  reference_answer: Here the model is unsure, so top-p lets more tokens in.
  difficulty: 2
  case_of: who-stays
- key: text-or-world
  concept: token-sampling
  kind: check
  dimension: application
  format: sort
  groups:
    The probabilities:
    - Which word is likely to come next
    - How sure the model is of its wording
    Something else:
    - Whether the office is open today
    - Whether the deadline moved
  replies:
  - piece: How sure the model is of its wording
    note: Sure of the wording, yes. It can be sure and wrong.
  - piece: Whether the deadline moved
    note: The model’s training ended before that. Somebody has to send it the notice.
  prompt: Which of these can the model’s probabilities tell you, and which need something else?
  reference_answer: Probabilities describe text. Facts about the campus need a source.
  difficulty: 2
- key: text-or-world-2
  concept: token-sampling
  kind: check
  dimension: application
  format: sort
  groups:
    The suggestion:
    - What people often write after “see you”
    - Which ending fits your sentence
    Something else:
    - When your friend will really arrive
    - Whether the café still exists
  replies:
  - piece: When your friend will really arrive
    note: “Soon” is a likely word. Your friend may be stuck in traffic.
  prompt: A phone suggests the next word while you type. What can its suggestion tell you?
  reference_answer: The phone knows how people write, not what your friend is doing.
  difficulty: 2
  case_of: text-or-world
- key: token-recall-1
  concept: token-sampling
  kind: end_check
  stage: recall
  dimension: application
  format: blanks
  prompt: How does a model write a whole sentence?
  reference_answer: One piece at a time. Each pick changes what’s likely next.
  difficulty: 1
  text: It gives each possible next {{token}} a probability, picks {{one}}, adds it to the text and {{repeats}}.
  decoys:
  - fact
  - all of them
  - stops
- key: token-recall-2
  concept: token-sampling
  kind: end_check
  stage: recall
  dimension: application
  format: order
  prompt: Put one round of writing in order.
  reference_answer: Then the next round starts with a text that’s one token longer.
  difficulty: 2
  items:
  - Read the text so far
  - Give each next token a probability
  - Leave out the unlikely tokens
  - Draw one of the rest
  - Add it to the text
- key: token-apply-1
  concept: token-sampling
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: The chances are 0.4, 0.3, 0.2 and 0.1. Top-p uses p = 0.65. How many tokens stay in the draw?
  reference_answer: 0.4 is too little. 0.4 + 0.3 = 0.7 reaches 0.65.
  difficulty: 2
  answer: 2
  tolerance: 0
  unit: tokens
- key: token-apply-2
  concept: token-sampling
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: You ask the same question five times and get three different answers. Nothing was changed. What’s the
    most likely reason?
  reference_answer: Set it to always take the top token, and the answers hardly change. They don’t get truer, though.
  difficulty: 2
  options:
  - text: The next token is drawn by chance
    correct: true
  - text: The model learned from your first question
    note: Asking doesn’t train it. Its numbers stay the same.
  - text: The model looked up newer facts each time
    note: It has no connection to look anything up here.
- key: token-sampling-distinguish-1
  concept: token-sampling
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: blanks
  prompt: At step A, four tokens have the probabilities 0.9, 0.05, 0.03 and 0.02. At step B they have 0.3, 0.25,
    0.25 and 0.2. Compare top-k with k = 3 and top-p with p = 0.85.
  text: Top-k keeps {{3}} tokens at each of the two steps. Top-p keeps {{1}} at step A and {{4}} at step B.
  decoys:
  - '2'
  - '0.85'
  replies:
  - piece: '1'
    gap: 1
    note: That is top-p at step A. Top-k keeps k tokens, however likely they are.
  - piece: '3'
    gap: 2
    note: Top-p has no fixed number. The first token alone already reaches 0.85.
  - piece: '3'
    gap: 3
    note: The first three add up to 0.8, which is still below 0.85.
  - piece: '2'
    gap: 3
    note: The first two add up to only 0.55.
  reference_answer: Top-k keeps a fixed number. Top-p keeps few tokens when one is very likely, and more when the
    probabilities are close together.
  difficulty: 3
- key: token-transfer-1
  concept: token-sampling
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: A weather app shows “70% rain”. A language model gives “rain” 70% after “Tomorrow we expect”. What’s the
    difference?
  reference_answer: 'Always ask: 70% *of what*? One counts days like tomorrow, the other counts sentences.'
  difficulty: 4
  options:
  - text: Only the app’s number is about the sky
    correct: true
  - text: Only the model’s number can be trusted
    note: The model has never measured any weather.
  - text: There’s none, as both of them say 70%
    note: The same number can measure two different things.
- key: token-connect-1
  concept: token-sampling
  kind: end_check
  stage: connect
  dimension: synthesis
  format: fix
  prompt: One line in this team note draws the wrong conclusion. Fix it.
  reference_answer: 90% is a fact about the sentence. For the deadline, you need the notice.
  difficulty: 3
  lines:
  - “May” has a 90% chance as next token
  - So the deadline is in May
  - We send no calendar to the model
  wrong: 1
  fix: So “May” fits the sentence well
  decoys:
  - So 9 of 10 calendars say May
  - So the model checked the date
  replies:
  - piece: So 9 of 10 calendars say May
    note: No calendar was read at all.
  - piece: So the model checked the date
    note: Line 3 says it had nothing to check with.
retired:
- building-on-foundation-models-recall-1
- building-on-foundation-models-recall-2
- building-on-foundation-models-apply-1
- token-sampling-recall-1
- token-sampling-recall-2
- token-sampling-apply-1
- building-on-foundation-models-connect-1
- building-on-foundation-models-do-1
- building-on-foundation-models-do-2
- building-on-foundation-models-solve-3
- token-sampling-do-1
- token-sampling-do-2
- token-sampling-solve-3
- building-on-foundation-models-distinguish-1
- building-on-foundation-models-transfer-1
- token-sampling-transfer-1
---

## What 50% means {#part-1}
<!-- locator: Idea 1 -->
<!-- concept: token-sampling -->
<!-- short -->

Front Desk is the assistant of a made-up campus. It answers questions about forms, fees and opening hours. You’ll build it in this pathway.

<!-- figure: 1 -->

### Who stays in the draw?
Always taking the top token gives the same text every time. Drawing at random gives variety, but now and then a silly word. So most programs cut off the unlikely tokens first. There are two common ways to do that.

<!-- figure: 2 -->

<!-- task: who-stays -->

<!-- task: text-or-world -->

### Tell a friend
A model doesn’t say how likely something is to be *true*. It says how likely a piece of text is to come *next*.

## A worked example {#full-1}
<!-- locator: Full text -->

The text so far is “The library closes at”. Say the model gives these chances: “ten” 0.45, “nine” 0.35, “noon” 0.15, “once” 0.05.

1. **Always the top one:** “ten”, every time. If the library closes at nine, you’ll get the same mistake every time.
2. **Top-k with k = 2:** “ten” and “nine” stay. Their chances are scaled up so that they add to 1 again. 0.45 of 0.80 is about 56%, so “ten” comes up in a little more than half of the draws.
3. **Top-p with p = 0.9:** 0.45 + 0.35 = 0.80 isn’t enough. With “noon”, it’s 0.95. Three tokens stay.

None of the three rules knows when the library closes. They only change how much *variety* you get.

## Temperature, the third knob {#full-2}
<!-- locator: Full text -->

Many programs also have a **temperature**. A low one makes likely tokens even more likely, so the text gets predictable. A high one brings the chances closer together, so rare words turn up more often.

A low temperature is useful when you want the same wording again and again. Don’t use it to get *correct* answers. A model that’s wrong at a high temperature is often wrong at a low one, too. Only more evenly so.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [How to generate text](https://huggingface.co/blog/how-to-generate) shows top-k, top-p and temperature with real examples.
