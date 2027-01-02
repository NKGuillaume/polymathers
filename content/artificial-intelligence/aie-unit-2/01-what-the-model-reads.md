---
slug: what-the-model-reads
title: The model only sees what you send
objectives:
- List what a model can and can’t know from a request
- Put rules, sources and questions in the right place
concepts:
- prompt-and-context-design
exercises:
- key: in-the-request
  concept: prompt-and-context-design
  kind: check
  dimension: application
  format: sort
  groups:
    It can use it:
    - A sentence on page 2 of the PDF
    - A word in the question
    It can’t:
    - The photo next to the PDF’s text
    - What the student asked yesterday
  replies:
  - piece: The photo next to the PDF’s text
    note: The program sent the text. Some models can read pictures, but only if they get them.
  - piece: What the student asked yesterday
    note: A new request starts empty. A program could send yesterday’s chat along. This one doesn’t.
  prompt: A program sends the rules, the text of a PDF and the student’s question. What can the model use?
  reference_answer: Only the *text* of the PDF was sent. The photo stayed behind.
  difficulty: 2
- key: in-the-request-2
  concept: prompt-and-context-design
  kind: check
  dimension: application
  format: sort
  groups:
    It can use it:
    - A line of the contract
    - Your question in the letter
    It can’t:
    - The email you forgot to put in
    - The face you made while writing
  replies:
  - piece: The email you forgot to put in
    note: Your friend can’t know that it exists. Only you can.
  prompt: You ask a friend for advice by letter. You put in a copy of the contract. What can your friend use?
  reference_answer: A request to a model is like a letter to someone who’s never met you.
  difficulty: 2
  case_of: in-the-request
- key: build-request
  concept: prompt-and-context-design
  kind: check
  dimension: application
  format: order
  items:
  - 'Rule: answer only from the notice'
  - 'Notice: “Fee form due May 8”'
  - 'Question: “When is the fee form due?”'
  decoys:
  - 'Note to the team: test this on Monday'
  replies:
  - piece: 'Note to the team: test this on Monday'
    note: The model would read that, too, and maybe answer it.
  - piece: 'Question: “When is the fee form due?”'
    before: 'Notice: “Fee form due May 8”'
    note: It often works that way round, too. But with long sources, the question does better at the end.
  prompt: Put this request together so that the model knows what’s a rule, what’s a source and what’s the question.
  reference_answer: Long material first and the question last is a good habit. And label the parts.
  difficulty: 2
- key: build-request-2
  concept: prompt-and-context-design
  kind: check
  dimension: application
  format: order
  items:
  - 'Rule: keep all names as they are'
  - 'Text: “Dear Ms. Bell, …”'
  - 'Request: please translate it into Spanish'
  decoys:
  - Your shopping list
  replies:
  - piece: Your shopping list
    note: Then you might get it back in Spanish.
  prompt: You write to a translator. Put the letter together.
  reference_answer: How to work, what to work on, and what you want.
  difficulty: 2
  case_of: build-request
- key: reads-recall-1
  concept: prompt-and-context-design
  kind: end_check
  stage: recall
  dimension: application
  format: blanks
  prompt: What’s the context of a request?
  reference_answer: If you aren’t sure, look at the request itself, not at the app.
  difficulty: 1
  text: 'Everything that’s {{sent}} along: rules, sources and the question. What stays on the {{screen}} isn’t part
    of it.'
  decoys:
  - stored
  - server
- key: reads-recall-2
  concept: prompt-and-context-design
  kind: end_check
  stage: recall
  dimension: application
  format: numeric
  prompt: A chat shows 9 files. The program sends the text of 3, and of one of these only the title. Of how many
    files can the model use the text?
  reference_answer: 3 − 1. What the app *shows* doesn’t count.
  difficulty: 2
  answer: 2
  tolerance: 0
  unit: files
- key: reads-apply-1
  concept: prompt-and-context-design
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: 'A tester reports: “It forgot my name from Monday!” What do you look at first?'
  reference_answer: An app with a “memory” saves notes and puts them into the next request.
  difficulty: 2
  options:
  - text: Whether Monday’s chat was sent along
    correct: true
  - text: Whether the model was trained again since
    note: Chatting doesn’t train it. And training isn’t where a name would be.
  - text: Whether the name is hard to remember
    note: It doesn’t memorize anything between two requests.
- key: reads-apply-2
  concept: prompt-and-context-design
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: Front Desk gives last year’s date. The request holds last year’s calendar. Where do you repair it?
  reference_answer: The model did its job. It was given the wrong page.
  difficulty: 3
  options:
  - text: Where the program picks the calendar
    correct: true
  - text: 'In the rules: “Always give the newest date”'
    note: It got only one calendar. How would it know of a newer one?
  - text: 'In the model: take a bigger one'
    note: The bigger one would read the same old calendar, only better.
- key: prompt-and-context-design-distinguish-1
  concept: prompt-and-context-design
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: A shop assistant has a system prompt, which is the same for every request, and a user prompt, which holds
    one request. Following the usual split, where does each part go?
  groups:
    System prompt:
    - Answer in at most three sentences
    - If unsure, offer to ask a colleague
    User prompt:
    - The question this customer just typed
    - The photo description sent with it
  replies:
  - piece: Answer in at most three sentences
    note: This rule holds for every customer.
  - piece: If unsure, offer to ask a colleague
    note: This is what to do in every case of doubt.
  - piece: The question this customer just typed
    note: The next customer asks something else.
  - piece: The photo description sent with it
    note: It belongs to this one request only.
  reference_answer: Fixed rules go into the system prompt. What changes from request to request goes into the user
    prompt.
  difficulty: 3
- key: reads-transfer-1
  concept: prompt-and-context-design
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: 'A doctor on the phone asks: “Does it look red?” What’s the doctor doing that a model often doesn’t?'
  reference_answer: 'That’s a good rule for your prompt, too: “If something is missing, ask for it.”'
  difficulty: 4
  options:
  - text: Asking for what can’t be seen from there
    correct: true
  - text: Testing whether the patient tells the truth
    note: You ask because you can’t see it yourself.
  - text: Saving time by guessing the usual case
    note: 'It’s the opposite: the question *replaces* the guess.'
- key: reads-connect-1
  concept: prompt-and-context-design
  kind: end_check
  stage: connect
  dimension: synthesis
  format: fix
  prompt: One line of this bug report blames the wrong thing. Fix it.
  reference_answer: Before you change the model, read what it was given.
  difficulty: 3
  lines:
  - The student asked about “this form”
  - The request held no form
  - So the model is too weak
  wrong: 2
  fix: So we must send the form along
  decoys:
  - So the student must ask politely
  - So we must ask it three times
  replies:
  - piece: So the student must ask politely
    note: A polite question has no form in it either.
  - piece: So we must ask it three times
    note: Three guesses don’t make a form.
retired:
- prompt-and-context-design-recall-1
- prompt-and-context-design-recall-2
- prompt-and-context-design-apply-1
- prompt-injection-recall-1
- prompt-injection-recall-2
- prompt-injection-apply-1
- prompt-and-context-design-connect-1
- prompt-and-context-design-do-1
- prompt-and-context-design-do-2
- prompt-and-context-design-solve-3
- prompt-injection-do-1
- prompt-injection-do-2
- prompt-injection-solve-3
- prompt-and-context-design-transfer-1
- prompt-injection-distinguish-1
- prompt-injection-transfer-1
---

## “When is this form due?” {#part-1}
<!-- locator: Idea 1 -->
<!-- concept: prompt-and-context-design -->
<!-- short -->

Front Desk runs in an app. The app shows a lot: a form, a calendar, old chats. What of all that gets to the model?

<!-- figure: 1 -->

### Change what it gets
<!-- figure: 2 -->

<!-- task: in-the-request -->

### Who writes which part?
A request usually has two parts. The **system prompt** comes from the people who built the app. It’s the same for everyone: “You’re Front Desk. Answer only from the notice.” The **user prompt** is what changes each time: the question, and the page that goes with it.

<!-- task: build-request -->

### Tell a friend
If the answer is odd, don’t ask “What’s wrong with the model?” Ask: “What did it get to read?”

## A worked example {#full-1}
<!-- locator: Full text -->

A student writes: “I’m in the same program as my sister. Can I use her form?” Front Desk answers: “Yes, you can use the same form.” Is that right? Look at the request:

1. **System prompt:** “You’re Front Desk. Answer from the notice. If something is missing, ask.”
2. **Source:** “Form B is for students in their first year.”
3. **User prompt:** the question.

What year is the student in? It isn’t in there. And the sister’s year isn’t either. So the only honest answer is a question: “Are you in your first year?”

The rule to ask was there, and the model still guessed. That happens. That’s why you test such cases, as you learned in the last unit. But without the rule and the source, it would have had no chance at all.

## Does a chat remember? {#full-2}
<!-- locator: Full text -->

It looks as if it does. You write “And in the spring?”, and it knows that you mean the fee deadline.

The trick is simple. With each message, the app sends **the whole chat so far**, from the first line on. The model reads it all again, every time.

Two things follow. A long chat gets slower and costs more with each message. And if the app cuts off the beginning because it has become too long, the model has never heard of what was in there. It won’t say so. It simply carries on.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Effective context engineering for AI agents](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents) on choosing what a model gets to read.
