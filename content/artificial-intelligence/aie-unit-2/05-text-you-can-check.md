---
slug: text-you-can-check
title: Structured output
objectives:
- Say what a format check catches and what it lets through
- Decide what a program does with a reply that fails
concepts:
- structured-model-output
exercises:
- key: who-catches-it
  concept: structured-model-output
  kind: check
  dimension: application
  format: sort
  groups:
    It catches it:
    - room is missing
    - room is "upstairs"
    It lets it through:
    - room is 12 instead of 21
    - date is "yesterday"
  replies:
  - piece: date is "yesterday"
    note: The schema only asks for text. “Yesterday” is text.
  - piece: room is "upstairs"
    note: That’s text, and a whole number was wanted.
  prompt: 'The schema wants: date (text) and room (whole number), both required. What does the format check catch?'
  reference_answer: It looks at the *kind* of value. 12 is as good a number as 21.
  difficulty: 2
- key: who-catches-it-2
  concept: structured-model-output
  kind: check
  dimension: application
  format: sort
  groups:
    It catches it:
    - A phone number with 7 digits
    - An email without @
    It lets it through:
    - Somebody else’s phone number
    - An email with a typo in the name
  replies:
  - piece: An email with a typo in the name
    note: There’s an @ in it. That’s all the form asks.
  prompt: An online form wants a phone number (10 digits) and an email (must contain @). What does the form catch?
  reference_answer: A form can’t know whose number it is.
  difficulty: 2
  case_of: who-catches-it
- key: what-to-do
  concept: structured-model-output
  kind: check
  dimension: application
  format: steps
  code:
  - '{'
  - '  "form": "fee form",'
  - '  "days": "a few"'
  - '}'
  solved:
  - What does the schema ask for? Compare name by name.
  - Don’t repair what you’d have to guess.
  parts:
  - kind: line
    ask: Tap the line that breaks the schema.
    right: 3
    miss: Which value has the wrong kind?
    reply: “a few” is text. And it isn’t a number you could work with.
  - kind: choice
    ask: What should the program do?
    right:
    - Ask again, with the error, at most twice
    wrong:
    - t: Turn “a few” into a 3 and carry on
      note: 3 is your guess. Nobody will see later that it was one.
    - t: Leave the days out and save the rest
      note: Then the next program trips over the gap.
    reply: 'The error message helps: “days must be a whole number”. After two tries, a human gets it.'
  prompt: The schema wants form (text) and days (whole number), both required. This reply comes in.
  reference_answer: Reject it loudly, rather than repairing it quietly.
  difficulty: 2
- key: what-to-do-2
  concept: structured-model-output
  kind: check
  dimension: application
  format: steps
  code:
  - '{'
  - '  "place": "North gate",'
  - '  "temp": "cold"'
  - '}'
  solved:
  - What does the schema ask for? Compare name by name.
  - Don’t repair what you’d have to guess.
  parts:
  - kind: line
    ask: Tap the line that breaks the schema.
    right: 3
    miss: Which value has the wrong kind?
    reply: “cold” is a feeling.
  - kind: choice
    ask: What should the program do?
    right:
    - Reject it and ask the station again
    wrong:
    - t: Enter 0, as that’s about what “cold” is
      note: In summer, 15 may be cold.
    - t: Enter yesterday’s temperature again
      note: Then the gap looks like a measurement.
    reply: A missing value that you can *see* is better than an invented one.
  prompt: A weather station sends place (text) and temp (number), both required. This message comes in.
  reference_answer: An honest gap can be filled. An invented value can’t even be found.
  difficulty: 2
  case_of: what-to-do
- key: struct-recall-1
  concept: structured-model-output
  kind: end_check
  stage: recall
  dimension: application
  format: blanks
  prompt: What does a schema fix?
  reference_answer: That needs its own check. It’s the next lesson.
  difficulty: 1
  text: Which {{names}} must be there and what {{kind}} of value each has. It doesn’t say whether the value is {{true}}.
  decoys:
  - pages
  - size
  - short
- key: struct-recall-2
  concept: structured-model-output
  kind: end_check
  stage: recall
  dimension: application
  format: order
  prompt: A reply comes in. Put the checks in order.
  reference_answer: From cheap to expensive. What isn’t JSON needs no further check.
  difficulty: 2
  items:
  - Read it as JSON
  - Are all the required names there?
  - Does each value have the right kind?
  - Is each value true and sensible?
  - Hand it to the next program
- key: struct-apply-1
  concept: structured-model-output
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: 'The prompt says: “Reply only in JSON.” It works in 97 of 100 cases. What should the program assume?'
  reference_answer: A prompt asks. A check makes sure.
  difficulty: 2
  options:
  - text: That some replies won’t be JSON
    correct: true
  - text: That all are, as the prompt says “only”
    note: 3 in 100 aren’t. With 1,000 requests, that’s 30.
  - text: That it’s fixed if “only” is in capitals
    note: Maybe it’s 98 then. The program must still be ready for the rest.
- key: struct-apply-2
  concept: structured-model-output
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: Of 200 replies, 10 aren’t JSON. Of the rest, 5 lack a required name. How many pass the format check?
  reference_answer: 200 − 10 − 5. How many of these are *true*, you don’t know yet.
  difficulty: 2
  answer: 185
  tolerance: 0
  unit: replies
- key: structured-model-output-distinguish-1
  concept: structured-model-output
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: 'Constrained decoding forces each reply to be exactly this: a JSON object with a text field "name" and
    a whole number field "age", both required, and nothing else. No range is set for age, and no reply is cut off.
    Which faults can still happen?'
  groups:
    The format rules it out:
    - A friendly sentence follows the object
    - The age field is missing
    - The age is the word "forty"
    It can still happen:
    - The age is 340
    - The name is that of another person
  replies:
  - piece: A friendly sentence follows the object
    note: Nothing but the object is allowed, so these tokens get probability zero.
  - piece: The age field is missing
    note: Both fields are required, so the object cannot be closed without it.
  - piece: The age is the word "forty"
    note: The field takes a whole number, not text.
  - piece: The age is 340
    note: It is a whole number, and no range was set.
  - piece: The name is that of another person
    note: Any text fits the field, right or wrong.
  reference_answer: A format limit decides the shape of the reply. Whether the values are true or sensible needs
    its own check.
  difficulty: 3
- key: struct-apply-3
  concept: structured-model-output
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: Some questions have no date at all. The schema makes “date” a required text. What will you get?
  reference_answer: Allow “no date” in the schema. Otherwise you’re forcing it to make one up.
  difficulty: 3
  options:
  - text: Invented dates
    correct: true
  - text: Empty replies
    note: It has to fill in something, otherwise it breaks the schema.
  - text: An error message for each of them
    note: The form is kept perfectly. That’s what makes it so treacherous.
- key: struct-transfer-1
  concept: structured-model-output
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: A form at the doctor’s has a field “Number of children”. Someone writes “two and a half”. What does a
    good form do?
  reference_answer: Ask again where the person still is. Later, nobody can tell what was meant.
  difficulty: 4
  options:
  - text: It asks again and accepts only whole numbers
    correct: true
  - text: It rounds the number up to three
    note: Then there’s a child on paper that doesn’t exist.
  - text: It accepts it, as it’s the patient’s own words
    note: Then the next program can’t count with it.
- key: struct-connect-1
  concept: structured-model-output
  kind: end_check
  stage: connect
  dimension: synthesis
  format: fix
  prompt: One line hides errors instead of catching them. Fix it.
  reference_answer: An error that’s visible gets repaired.
  difficulty: 3
  lines:
  - Read the reply as JSON
  - If a name is missing, put in a guess
  - If it’s all there, check the values
  wrong: 1
  fix: If a name is missing, reject it
  decoys:
  - If a name is missing, put in 0
  - If a name is missing, skip the check
  replies:
  - piece: If a name is missing, put in 0
    note: 0 is a guess, too. It only looks tidy.
  - piece: If a name is missing, skip the check
    note: Then everything after that is unchecked.
retired:
- structured-model-output-recall-1
- structured-model-output-recall-2
- structured-model-output-apply-1
- evaluating-open-answers-recall-1
- evaluating-open-answers-recall-2
- evaluating-open-answers-apply-1
- structured-model-output-connect-1
- structured-model-output-do-1
- structured-model-output-do-2
- structured-model-output-solve-3
- evaluating-open-answers-do-1
- evaluating-open-answers-do-2
- evaluating-open-answers-solve-3
- structured-model-output-transfer-1
- evaluating-open-answers-distinguish-1
- evaluating-open-answers-transfer-1
---

## “Sure! Here’s your data” {#part-1}
<!-- locator: Idea 1 -->
<!-- concept: structured-model-output -->
<!-- short -->

So far, people have read Front Desk’s answers. Now a **program** is going to read them and enter dates into a calendar. Programs are fussier readers.

<!-- figure: 1 -->

### Two gates
First: is it JSON at all? Then: does it fit the schema?

<!-- figure: 2 -->

<!-- task: who-catches-it -->

### Forcing the form
There’s a way to make sure that the form is always right: **constrained decoding**. You know that the model draws one token after the other. Here, every token that would break the form is struck out before the draw. So “Sure!” can’t come up. What’s *in* the fields is still drawn freely.

### If it fails all the same
<!-- task: what-to-do -->

### Tell a friend
The format check answers one question: can my program read this? Not: is it true?

## A worked example {#full-1}
<!-- locator: Full text -->

Front Desk is supposed to pull the date out of an email. The schema: “form” is a text, “due” is a date such as 2027-05-08 or *nothing*, and “sure” is yes or no.

The email: “Hi, the housing form is due in about two weeks I think. Bye, Ben.”

1. **Without “nothing”,** the model has to write a date. You’d get something like 2027-05-14. It looks perfect, and nobody ever wrote it.
2. **With “nothing”,** it can write: form “housing form”, due *nothing*, sure “no”. The program sees that, and asks a human.

The schema isn’t just a fence. It’s also the list of things that the model is *allowed to say*. If “I don’t know” isn’t on it, you won’t hear it.

## How constrained decoding works {#full-2}
<!-- locator: Full text -->

The reply so far is {"room": and the schema wants a whole number.

The model gives all tokens a probability, as always. “21” has 40%, “upstairs” 35%, “Room” 10%. Now the program looks at the schema and strikes out what doesn’t fit. “upstairs” and “Room” are gone. Of what’s left, one is drawn.

That way, the form can’t break. Two things can still go wrong. If the limit for the length is reached, the reply stops in the middle, and the JSON isn’t closed. And the *value* may be wrong: 12 fits just as well as 21.

Many providers offer this as “structured outputs”. Without it, you can still ask in the prompt and check afterward.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [JSON Schema, step by step](https://json-schema.org/learn/getting-started-step-by-step) build your first schema.
- [Structured outputs](https://developers.openai.com/api/docs/guides/structured-outputs) how one provider forces the form.
