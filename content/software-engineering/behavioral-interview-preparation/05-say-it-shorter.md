---
slug: say-it-shorter
title: Say it shorter
objectives:
- Begin an answer with one sentence that already answers the question
- Cut what the listener would not miss
concepts:
- answer-first
- cutting-details
exercises:
- key: answer-first-recall-1
  concept: answer-first
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: What does your first sentence do when you answer first?
  typed: true
  text: It already {{answers}} the {{question}}, in short.
  decoys:
  - repeats
  - weather
  accept:
  - - Addresses
    - Answers
    - Responds to
    - addresses
    - responds to
  - - Question
  reference_answer: The story then shows how it happened.
  difficulty: 1
- key: answer-first-recall-2
  concept: answer-first
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: Which two parts of STAR go into a good first sentence?
  typed: true
  text: What you did, the {{action}}, and what came of it, the {{result}}.
  decoys:
  - situation
  - task
  accept:
  - - Action
    - Actions
    - actions
  - - Outcome
    - Result
    - Results
    - outcome
    - results
  reference_answer: '"I put a sign on our lab door, and people stopped knocking during tests."'
  difficulty: 1
- key: answer-first-apply-1
  concept: answer-first
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: '"Tell me about a time you helped a group finish on time." Which first sentence answers first?'
  options:
  - text: '"I split our last report into four parts, and we were a day early."'
    correct: true
  - text: '"That is a long story, so let me go back to the start of the year."'
    note: The listener still has to wait for the answer.
  - text: '"I am somebody who finishes things on time, in every single group."'
    note: This is a claim about you. No action, no result.
  - text: '"Our last report was about old bridges, and it had four long parts."'
    note: This is about the report. What did you do for the group?
  reference_answer: It has your action and the result. Now the story can follow.
  difficulty: 2
- key: cutting-details-recall-1
  concept: cutting-details
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: Which question do you ask about each sentence before you cut it?
  typed: true
  text: Would the listener {{miss}} it?
  decoys:
  - like
  - believe
  accept:
  - - Miss
    - Need
    - need
  reference_answer: If not, the sentence can go, even if it is true.
  difficulty: 1
- key: cutting-details-recall-2
  concept: cutting-details
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: Some small details should stay. Which two kinds does this lesson name?
  typed: true
  text: A {{number}}, and the {{reason}} for a step.
  decoys:
  - color
  - friend
  accept:
  - - Figure
    - Number
    - figure
  - - Reason
    - Why
    - why
  reference_answer: '"300 numbers by hand" is short, and it lets the listener see the problem.'
  difficulty: 1
- key: cutting-details-apply-1
  concept: cutting-details
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: You speak about 120 words a minute. Your answer has 300 words, and you want to be done in two minutes.
    How many words have to go?
  answer: 60
  tolerance: 0
  unit: words
  reference_answer: Two minutes hold $2 \times 120 = 240$ words, and $300 - 240 = 60$.
  difficulty: 2
- key: cutting-details-connect-1
  concept: cutting-details
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: '"Tell me about a time you made something faster." Which start answers first and has nothing to cut?'
  options:
  - text: '"I put our sign-up online, and the queue was gone. Before, 80 people signed on paper."'
    correct: true
  - text: '"Before, 80 people signed on paper, and there was a queue. So I put it online."'
    note: Nothing to cut, but the answer comes last.
  - text: '"I put our sign-up online, and the queue was gone. The club room has a blue door."'
    note: A good first sentence. But who would miss the blue door?
  - text: '"The club room has a blue door. Before, 80 people signed on paper in there."'
    note: The blue door can go, and we still have no answer.
  reference_answer: First the action and the result, then a number that shows the problem.
  difficulty: 3
- key: answer-first-do-1
  concept: answer-first
  kind: check
  dimension: application
  format: order
  prompt: '"Tell me about a time you repaired something." Put the answer in order, with the answer first.'
  items:
  - I got our club's printer running just before the fair.
  - That morning it had stopped, with 40 posters to go.
  - So I had to get it working before the doors opened.
  - I took out a torn page and printed a test.
  - After that, all 40 posters came out.
  reference_answer: First the answer, then the story in STAR order.
  difficulty: 2
- key: answer-first-do-2
  concept: answer-first
  kind: check
  dimension: application
  format: fix
  prompt: '"Tell me about a time you learned something for a group." One line does not answer anything yet. Find
    it and fix it.'
  lines:
  - Well, there is a lot that I could say about that.
  - Last spring nobody in the club could do it.
  - I had to make a two minute film by May.
  - I took a short course and made a test film first.
  wrong: 0
  fix: I learned to edit video, so our club could show its first film.
  decoys:
  - I have always enjoyed learning new things.
  - It all began when our club was founded.
  replies:
  - piece: I have always enjoyed learning new things.
    note: This is a claim about you. It names no action and no result.
  - piece: It all began when our club was founded.
    note: This is history. The listener still waits for the answer.
  reference_answer: The first sentence now has an action and a result.
  difficulty: 2
- key: answer-first-solve-3
  concept: answer-first
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: You cleaned up a shared folder, and nobody asks for files any more. Build the first sentence, then start
    the story.
  text: '"I {{sorted our shared folder}}, and since then {{nobody asks me for files}}. It began {{last March}},
    when ..."'
  decoys:
  - am very tidy
  - I hope for the best
  reference_answer: Action, result, and then the scene.
  difficulty: 2
- key: cutting-details-do-1
  concept: cutting-details
  kind: check
  dimension: application
  format: sort
  prompt: '"Tell me about a time you found an error." You found old prices on the list of a shop. What stays?'
  groups:
    Keep:
    - 12 of the 90 prices were old
    - I compared each price with the till
    Cut:
    - The list was printed on green paper
    - The shop next door sells shoes
  replies:
  - piece: 12 of the 90 prices were old
    note: A small number, and it shows how big the problem was.
  - piece: I compared each price with the till
    note: This is your action. Without it, there is no story.
  - piece: The list was printed on green paper
    note: The color changes nothing later on.
  - piece: The shop next door sells shoes
    note: It has nothing to do with the error.
  reference_answer: 'Ask: would the listener miss it?'
  difficulty: 2
- key: cutting-details-do-2
  concept: cutting-details
  kind: check
  dimension: application
  format: fix
  prompt: '"Tell me about a time you helped somebody new." The listener would not miss one of these lines. Find
    it, and put something useful in its place.'
  lines:
  - In October a new student, Jo, could not open the lab files.
  - Jo had come by bus that day.
  - I sat down with Jo, and we set up a new password.
  - Jo handed in the report at eight.
  wrong: 1
  fix: Jo had to hand in a report that evening.
  decoys:
  - Jo also plays the guitar quite well.
  - The lab has 30 chairs and big windows.
  replies:
  - piece: Jo also plays the guitar quite well.
    note: True, perhaps, but nobody would miss it here.
  - piece: The lab has 30 chairs and big windows.
    note: This describes the room. It changes nothing in the story.
  reference_answer: The new line explains the hurry, so it would be missed.
  difficulty: 2
- key: answer-first-distinguish-1
  concept: answer-first
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: '"Tell me about a time you repaired something." Does the first sentence answer the question, or does it
    only get ready to?'
  groups:
    It answers:
    - I repaired a bike, so a friend got to an exam
    - I fixed our login page the night before the demo
    It only gets ready:
    - Good question, let me think back for a moment
    - My uncle has a workshop full of tools
  replies:
  - piece: I repaired a bike, so a friend got to an exam
    note: It has an action and a result.
  - piece: I fixed our login page the night before the demo
    note: You repaired something. The story can follow.
  - piece: Good question, let me think back for a moment
    note: This is polite, but it says nothing about a repair.
  - piece: My uncle has a workshop full of tools
    note: This is background. Nothing has been repaired yet.
  reference_answer: 'Ask yourself: if I stopped now, would they have an answer?'
  difficulty: 3
- key: answer-first-transfer-1
  concept: answer-first
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: choice
  prompt: You were ill and write to a teacher. Which first line uses the idea of answering first?
  options:
  - text: Could I hand in exercise 5 on Monday? I was ill this week.
    correct: true
  - text: I hope you are well. I have been in your class since autumn.
    note: Polite, but the teacher does not know yet what you want.
  - text: First I had a cold, and then there was the thing with the bus.
    note: The story comes first, and the request has to wait.
  - text: I have a question about something in your class.
    note: This only says that a question is coming.
  reference_answer: The most important sentence comes first. The reason follows.
  difficulty: 3
- key: cutting-details-distinguish-1
  concept: cutting-details
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: 'You have a detour in your story: "First I tried one tool, then another, then the first again." For which
    questions does it stay?'
  groups:
    The detour stays:
    - Tell me about a time you changed your mind
    - How did you choose between two tools?
    The detour goes:
    - Tell me about a time you saved others work
    - Tell me about a result you are proud of
  replies:
  - piece: Tell me about a time you changed your mind
    note: The detour shows how you changed your mind, twice.
  - piece: How did you choose between two tools?
    note: Trying both is the answer to this question.
  - piece: Tell me about a time you saved others work
    note: Here the saved work counts, not your way to the tool.
  - piece: Tell me about a result you are proud of
    note: Here the result counts. The detour only delays it.
  reference_answer: The question decides what the listener would miss.
  difficulty: 3
- key: cutting-details-transfer-1
  concept: cutting-details
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: choice
  prompt: You lost a bag and put up a note. Which note leaves out only what the reader would not miss?
  options:
  - text: 'Lost on Monday in room 12: a red bag with a blue strap. Call Kai at 555 0101.'
    correct: true
  - text: 'Lost: a red bag. It was a present from my sister. Call Kai at 555 0101.'
    note: Nobody needs the sister. But where and when was it lost?
  - text: 'Lost: a bag. If you find it, please be so kind and give it back.'
    note: Too much is cut. Which bag, and give it back to whom?
  - text: 'Lost on Monday, a grey and rainy day, in room 12: my bag. I miss it.'
    note: The weather can go. What the bag looks like cannot.
  reference_answer: When, where, what and whom to call. The reader would miss each of them.
  difficulty: 3
---

## The first sentence {#answer-first}
<!-- locator: Idea 1 -->
<!-- concept: answer-first -->
<!-- level: beginner -->

Zoe is asked: "Tell me about a time you saved your team some work." First try:

"So, in our second year there was this lab course, and every week we had a report, and the room was always full, and ..."

Half a minute later, nobody knows where this is going. Second try:

"I wrote a small program that saves our lab group two hours a week. Last autumn we still copied every number by hand ..."

**Answer first** means that your first sentence already answers the question, in short. The story then shows how it happened.

Now the listener knows where the story is going, and every detail has its place.

<!-- level: intermediate -->

You already have the pieces. Take the **action** and the **result** from STAR, and make one sentence of them:

- Action: I put a sign on the lab door.
- Result: people stopped knocking during tests.
- First sentence: "I put a sign on our lab door, and people stopped knocking during tests."

Then tell the story in STAR order, as before.

It is like the subject line of an email: you know what is coming before you open it. Where that stops: a subject line can stand alone. Your first sentence cannot. Until you tell the story, it is only a claim.

<!-- level: advanced -->

Does this spoil the ending? Yes, and that is fine. A film needs suspense. An interviewer who takes notes needs to know what to listen for.

The plain language guide of the US government gives the same advice for texts: begin with your purpose and the most important information. We carry it over to speaking. We found no study that tests it in interviews.

An argument can work like this too: first the conclusion, then the reasons.

If they ask about a mistake, your first sentence names the mistake: "I once sent the wrong file to 200 people, and I put it right within an hour." Do not hide it until the end. They asked for it.


## What nobody would miss {#cutting-details}
<!-- locator: Idea 2 -->
<!-- concept: cutting-details -->
<!-- level: beginner -->

Zoe's answer has 200 words. Here are seven of its sentences:

1. "I wrote a program that saves us two hours a week."
2. "We used to copy 300 numbers by hand."
3. "The lab is on the third floor."
4. "I had to find a faster way by November."
5. "My friend Max likes programming too."
6. "I tested the program on ten old reports."
7. "Now the table is ready in a minute."

All seven are true. But without 3 and 5 you would not notice a gap.

**Cutting** means that you take out everything the listener would not miss. In the end, Zoe's answer has 90 words.

<!-- level: intermediate -->

Ask about each sentence: *would the listener miss it?* These usually go:

- **Places and history** that change nothing: "on the third floor".
- **People** who do nothing in the story: "Max likes programming too".
- **Detours**: "First I tried one tool, then another, then the first again."

Two small kinds stay: a **number** ("300 numbers by hand") and the **reason** for a step.

The question decides. "Tell me about a time you changed your mind" needs the detour.

It is like packing for two days: take only what you will use. Where that stops: in a bag, small things hardly matter. In a story, a small number can matter a lot, because it lets the listener see the problem.

<!-- level: advanced -->

How long should an answer be? We found no solid number. The UK careers service says "short and to the point". Our own rule of thumb is one to two minutes. Then stop, and let them ask.

Say it aloud and time it. Reading in silence hides how long it takes.

Two warnings:

- **Do not cut people who did part of the work.** If Max wrote half of the program, that sentence has to stay. Without it, the story is no longer fair.
- **Do not learn the short version by heart.** The careers service also advises against sounding too rehearsed. Remember the order of the parts, and find the words again each time.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Organize the information](https://digital.gov/guides/plain-language/principles/organize) and [Short and simple](https://digital.gov/guides/plain-language/principles/short-simple), in the plain language guide of Digital.gov, US General Services Administration: the most important information first, and nothing that the reader does not need.
- [The STAR method](https://nationalcareers.service.gov.uk/careers-advice/interview-advice/the-star-method), UK National Careers Service (Open Government Licence 3.0): keep examples short, and do not sound too rehearsed.
- [Thinking Clearly](/pathways/thinking-clearly), lesson 1: a conclusion and the reasons for it.
