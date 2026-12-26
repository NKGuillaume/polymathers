---
slug: the-full-practice-interview
title: The full practice interview
objectives:
- Choose a story for each question, so that you do not run out of stories
- Turn an interview into two lines that help you with the next one
concepts:
- spreading-your-stories
- after-the-interview
exercises:
- key: spreading-your-stories-recall-1
  concept: spreading-your-stories
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: Two of your stories fit the question, and both are free. Which one do you take?
  typed: true
  text: The one that shows the {{fewest}} other things. The other one I may still {{need}} later.
  decoys:
  - loudest
  - sell
  accept:
  - - Fewest
    - Least
    - Smallest number of
    - least
    - smallest number of
  - - Need
    - Use
    - Want
    - use
    - want
  reference_answer: The quiet week shows only teamwork. So the tent stays free for "pressure".
  difficulty: 1
- key: spreading-your-stories-recall-2
  concept: spreading-your-stories
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: Which two questions in a normal interview need no story?
  typed: true
  text: '"Tell me about {{yourself}}." And: "Do you have any {{questions}} for us?"'
  decoys:
  - the weather
  - cookies
  accept:
  - - Yourself
  - - Question
    - Questions
    - question
  reference_answer: Now, before, next for the first one. Your own questions for the second one.
  difficulty: 1
- key: spreading-your-stories-apply-1
  concept: spreading-your-stories
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: '"Tell me about a time you learned something fast." It is the first question. Amara has: wet tent (teamwork,
    pressure), quiet week (teamwork), slow printer (a hard problem, learning), wrong key (a mistake), sign language
    (learning). Which one fits the rule?'
  options:
  - text: Sign language, because it shows only learning, and the printer stays free.
    correct: true
  - text: The slow printer, because it shows two things, and so it is stronger.
    note: It fits too. But for a hard problem, Amara has only the printer.
  - text: The wet tent, because it is Amara's favorite, and it has always gone well.
    note: It shows teamwork and pressure, and not learning.
  - text: The wrong key, because one always learns something from a mistake as well.
    note: It shows a mistake. They ask for a time you learned something *fast*.
  reference_answer: Two stories show learning. Sign language shows the fewest other things.
  difficulty: 2
- key: after-the-interview-recall-1
  concept: after-the-interview
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: You come out of an interview. When do you write your note, and what is in it?
  typed: true
  text: 'On the same {{day}}: what {{worked}}, and one thing that I will {{change}} next time.'
  decoys:
  - year
  - sing
  accept:
  - - Afternoon
    - Day
    - Evening
    - afternoon
    - evening
  - - Was good
    - Went well
    - Worked
    - was good
    - went well
  - - Change
    - Do better
    - Do differently
    - Improve
    - do better
    - do differently
    - improve
  reference_answer: Two lines, while you still remember what you said.
  difficulty: 1
- key: after-the-interview-recall-2
  concept: after-the-interview
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: '"I am bad at interviews." Why does this note not help you?'
  typed: true
  text: It names nothing that I {{did}}, and nothing that I could {{change}} next time.
  decoys:
  - ate
  - paint
  accept:
  - - Did
    - Have done
    - Said
    - have done
    - said
  - - Change
    - Do better
    - Do differently
    - Improve
    - Practice
    - Practise
    - do better
    - do differently
    - improve
    - practice
    - practise
  reference_answer: '"Today it was only praise. Next time I name one fact." With this, you can begin tomorrow.'
  difficulty: 1
- key: after-the-interview-apply-1
  concept: after-the-interview
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: Which note after an interview fits this lesson?
  options:
  - text: '"Worked: result first. Next time: I count the parts of the question."'
    correct: true
  - text: '"It was terrible. I am just not made for this, and I never will be."'
    note: This is a verdict on you. What did you do, and what will you change?
  - text: '"They did not like me. One of the two looked at the clock all the time."'
    note: This is what they may have thought. You cannot know it, or change it.
  - text: '"Next time, everything has to be better, above all each of my answers."'
    note: That is ten things at once. Choose one, and say what you will do.
  reference_answer: One thing to keep, one thing to change, and both are things that you did.
  difficulty: 2
- key: after-the-interview-connect-1
  concept: after-the-interview
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: Amara told the wet tent for teamwork, and then had to tell it again for pressure. The quiet week shows
    only teamwork, and was never told. Which note names the right change?
  options:
  - text: '"Next time: the quiet week for teamwork, so that the tent stays free."'
    correct: true
  - text: '"Next time: the tent for teamwork again, and for pressure the quiet week."'
    note: The quiet week does not show pressure. Only the tent does.
  - text: '"I am bad at choosing stories. I always notice it only when it is late."'
    note: This is a verdict. Which story will you take next time?
  - text: '"They were bored by the tent the second time. I saw it in their faces."'
    note: This is what they may have thought. What will you do differently?
  reference_answer: 'One thing to change, and it follows the rule: the story that shows the fewest other things.'
  difficulty: 3
- key: spreading-your-stories-do-1
  concept: spreading-your-stories
  kind: check
  dimension: application
  format: sort
  prompt: What does the question need?
  groups:
    A story:
    - Tell me about a time you were wrong
    - Describe a week when all came at once
    A plan:
    - What would you do if the wifi failed?
    - How would you calm an angry guest?
    Neither of them:
    - Tell me about yourself
    - Do you have any questions for us?
  replies:
  - piece: Tell me about a time you were wrong
    note: '"A time" asks for something that happened.'
  - piece: Describe a week when all came at once
    note: They want something that happened.
  - piece: What would you do if the wifi failed?
    note: '"What would you do if" asks for a plan.'
  - piece: How would you calm an angry guest?
    note: '"How would you" asks for a plan.'
  - piece: Tell me about yourself
    note: 'Now, before, next: that is all it needs.'
  - piece: Do you have any questions for us?
    note: Here you ask, and they answer.
  reference_answer: Hear first what is asked. Only then look for a story.
  difficulty: 2
- key: spreading-your-stories-do-2
  concept: spreading-your-stories
  kind: check
  dimension: application
  format: blanks
  prompt: 'Six questions, five stories: lost bus (planning, pressure), choir list (planning), band name (a disagreement),
    old radio (a hard problem), wrong date (a mistake). Use the rule, and tell no story twice.'
  text: |-
    1. Tell me about yourself: now, before, next
    2. Something you planned: {{choir list}}
    3. A disagreement: {{band name}}
    4. A time under pressure: {{lost bus}}
    5. A hard problem: {{old radio}}
    6. Any questions for us? My own three
  decoys:
  - wrong date
  replies:
  - piece: lost bus
    gap: 1
    note: It fits. But it also shows pressure, and you will need it for that. Which one shows only planning?
  - piece: wrong date
    note: It shows a mistake, and nobody asked about one. It stays free, in case they do.
  reference_answer: The choir list shows only planning. So the lost bus is still free for question 4.
  difficulty: 2
- key: spreading-your-stories-solve-3
  concept: spreading-your-stories
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: 'Four stories: cold soup (teamwork, pressure), school radio (teamwork), new timetable (planning), red
    bike (a mistake). One line tells a story twice, although another one is free. Find it and fix it.'
  lines:
  - 'Teamwork: school radio'
  - 'Pressure: cold soup'
  - 'Planning: school radio again'
  - 'A mistake: red bike'
  wrong: 2
  fix: 'Planning: new timetable'
  decoys:
  - 'Planning: cold soup'
  - 'Planning: red bike'
  replies:
  - piece: 'Planning: cold soup'
    note: It shows teamwork and pressure, and you tell it for pressure already.
  - piece: 'Planning: red bike'
    note: It shows a mistake, and you need it in the next line.
  reference_answer: Now each story is told once, and each one fits.
  difficulty: 2
- key: after-the-interview-do-1
  concept: after-the-interview
  kind: check
  dimension: application
  format: sort
  prompt: You read your notes in the evening. What is each line?
  groups:
    Worked:
    - I gave the result first, and then the story
    - I said "I do not know", and then my first step
    Next time:
    - I forgot one part, so I will count the parts
    - My story had no number, so I will look one up
    Not a note yet:
    - It was all a bit strange
    - I am just not good at this
  replies:
  - piece: I gave the result first, and then the story
    note: You did this, and you want to keep it.
  - piece: I said "I do not know", and then my first step
    note: You did this, and you want to keep it.
  - piece: I forgot one part, so I will count the parts
    note: This names what you will do.
  - piece: My story had no number, so I will look one up
    note: This names what you will do.
  - piece: It was all a bit strange
    note: What was strange, and what did you do?
  - piece: I am just not good at this
    note: This is a verdict on you. What did you do?
  reference_answer: A note names something that you did, or something that you will do.
  difficulty: 2
- key: after-the-interview-do-2
  concept: after-the-interview
  kind: check
  dimension: application
  format: sort
  prompt: Which lesson do you open again?
  groups:
    What you did, what changed:
    - I said "we" the whole time
    - My story had no result
    Why us, why this job:
    - My praise would fit any company
    - I knew no fact about them
    The second question:
    - I claimed to know a tool that I do not know
    - They asked for one part, and I told it all again
  replies:
  - piece: I said "we" the whole time
    note: That lesson puts the "I" back in.
  - piece: My story had no result
    note: That lesson shows how to end with a result.
  - piece: My praise would fit any company
    note: That lesson looks for what is true only of this company.
  - piece: I knew no fact about them
    note: That lesson looks for one fact about the company.
  - piece: I claimed to know a tool that I do not know
    note: That lesson shows how to say "I do not know" well.
  - piece: They asked for one part, and I told it all again
    note: That lesson is about answering only the part they ask for.
  reference_answer: One fault, one lesson. You need not begin again from the start.
  difficulty: 2
- key: after-the-interview-solve-3
  concept: after-the-interview
  kind: end_check
  stage: apply
  dimension: application
  format: order
  prompt: Put these lines in order, from the first interview to the note after the second one.
  items:
  - 'March 3, interview: I forget one part of a question.'
  - 'March 3, evening: "Next time: count the parts."'
  - In April, I practise counting with a friend.
  - 'May 5, interview: I count two parts, and answer both.'
  - 'May 5, evening: "Worked: I counted the parts."'
  reference_answer: One change, practised, and used the next time. Then the next one can begin.
  difficulty: 2
- key: spreading-your-stories-distinguish-1
  concept: spreading-your-stories
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: You have told the wet tent once, for pressure. Now they ask about teamwork, and no other story fits. Do
    you tell another part, or only the same thing again?
  groups:
    Another part:
    - Back to the tent, but now to how we shared the work
    - The tent again, and this time what Mai and I agreed
    The same again:
    - As I said, it rained, and we had ten minutes
    - Once more the tent, from the beginning
  replies:
  - piece: Back to the tent, but now to how we shared the work
    note: This says so, and it answers the new question.
  - piece: The tent again, and this time what Mai and I agreed
    note: This says so, and it answers the new question.
  - piece: As I said, it rained, and we had ten minutes
    note: This is the pressure once more. How did you work together?
  - piece: Once more the tent, from the beginning
    note: They know the beginning. Which part is about teamwork?
  reference_answer: A second time is fine if another part comes slowly, and if you say that you come back to it.
  difficulty: 3
- key: spreading-your-stories-transfer-1
  concept: spreading-your-stories
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: choice
  prompt: A summer camp has two helpers. Rosa can cook and drive. Jan can only cook. Lunch has to be made, and later
    somebody may have to drive. Who cooks?
  options:
  - text: Jan. Then Rosa is free if somebody has to drive.
    correct: true
  - text: Rosa. A person who can do more should begin first.
    note: Then nobody can drive while Rosa is cooking.
  - text: Both of them. Then lunch will be ready much sooner.
    note: Then nobody is free if somebody has to drive.
  - text: Rosa. Jan can take the car if it should be needed.
    note: Jan can only cook.
  reference_answer: Take the one who can do the fewest other things, and keep the other one free.
  difficulty: 3
- key: after-the-interview-distinguish-1
  concept: after-the-interview
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Does the line say what you did, or what you guess they thought?
  groups:
    What I did:
    - I spoke for three minutes without a stop
    - I asked two questions at the end
    What I guess they thought:
    - They found me too young for the job
    - The one on the left was bored
  replies:
  - piece: I spoke for three minutes without a stop
    note: You can check this, and you can change it.
  - piece: I asked two questions at the end
    note: You can check this, and you can keep it.
  - piece: They found me too young for the job
    note: You cannot know this, and you cannot change it.
  - piece: The one on the left was bored
    note: You cannot know this. What did you do at that moment?
  reference_answer: A note helps if it is about something that you can do again, or do differently.
  difficulty: 3
- key: after-the-interview-transfer-1
  concept: after-the-interview
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: choice
  prompt: You gave a talk in class today. Which note helps you with the next one?
  options:
  - text: '"The example worked. Next time: larger letters."'
    correct: true
  - text: '"I will never be a good speaker. It is no use."'
    note: This is a verdict on you. What will you do differently?
  - text: '"I think that most of them were rather bored."'
    note: This is what they may have thought. What did you do?
  - text: '"Next time: a much better talk, in all points."'
    note: That is all at once. Which one thing?
  reference_answer: One thing to keep, and one thing to change.
  difficulty: 3
---

## Keep the joker {#spreading-your-stories}
<!-- locator: Idea 1 -->
<!-- concept: spreading-your-stories -->
<!-- level: beginner -->

Amara has five stories. Beside each one stands what it shows:

- wet tent: teamwork, pressure
- quiet week: teamwork
- slow printer: a hard problem, learning
- wrong key: a mistake
- sign language: learning

"Tell me about a time you worked in a team." Two stories fit. The tent is Amara's favorite. But Amara takes the quiet week, because it shows only that.

Later: "When were you under pressure?" Only the tent shows that, and it is still free.

**Spreading your stories** means: of the stories that fit and are still free, take the one that shows the fewest other things.

It is like playing cards: you keep the joker while another card fits.

<!-- level: intermediate -->

For each question, go through this:

1. **Is a story needed?** "Tell me about yourself" and "Do you have any questions for us?" do not. "What would you do if" needs a plan.
2. **Which stories fit?**
3. **Which of these are still free?**
4. **Take the one that shows the fewest other things.** You may need the other one later.

All that fit have been told? Then use one a second time, tell another part, and say so: "Back to the tent, but now to how we shared the work." Never tell one a third time.

Where the cards stop: in many games, you can pass. Here, you cannot. If none fits, say so, and take the nearest one.

<!-- level: advanced -->

Look at the picture: six questions, and four of them need a story. Amara has five, so one is left over. That is good. The next question could be about learning, and sign language is still free.

What if two stories show equally many things? Then take the one that you tell better.

Do you talk to two people, one after the other? You may tell both the same story. But they may compare notes. If a second one fits, take that.

**A full practice round:** a friend picks six questions from these lessons, in any order. Before each answer, say only which story you take, and why. Then answer all six, with a clock. Swap roles afterwards.


## Two lines on the way home {#after-the-interview}
<!-- locator: Idea 2 -->
<!-- concept: after-the-interview -->
<!-- level: beginner -->

After the interview, Amara sits on the train and writes:

"That was awful. I am bad at interviews."

What could Amara do with this tomorrow? Nothing. Second try:

"Worked: I said the answer in my first sentence each time. Next time: when they ask 'Why us?', I name one fact about them. Today it was only praise."

Now Amara knows what to keep, and which lesson to open again: "Why us, why this job".

**Looking back after an interview** means: on the same day, write what worked, and one thing that you will do differently next time.

It is like a cook who writes beside the recipe: "Good. Less salt next time."

<!-- level: intermediate -->

Write what you *did*, and not what they may have thought. And change one thing, not ten.

Then open the lesson that helps:

- "We" all the time, or no result: "What you did, what changed"
- Only praise for the company: "Why us, why this job"
- A bluff, or the whole story again: "The second question"
- One part forgotten: "Practice: people and problems"
- Lost in your own sentence: "Failure and motivation"

Where the recipe stops: the cook can taste the soup. You often do not hear why it was a yes or a no. A no can have many reasons, and it is no verdict on you. You may ask kindly what you could do better.

<!-- level: advanced -->

Does looking back help? A paper from 2013 put the results of 46 groups together, 2,136 people in all. Those who looked back on their work in an orderly way did about 25 percent better than those who did not. These were teams and single people in training and at work. Job interviews are not named in the summary.

**A private exercise:** answer one question aloud, and record it on your own phone. Listen once, write your two lines, and delete it. This app never asks for a recording.

A Canadian textbook also advises a short message of thanks.

This was the last lesson. Your stories can grow: after each project, add one line to your list from lesson 6.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Interview tips](https://nationalcareers.service.gov.uk/careers-advice/interview-advice), UK National Careers Service (Open Government Licence 3.0): before, during and after the interview.
- [Job interviews](https://pressbooks.library.torontomu.ca/cmn279/chapter/10-3-job-interviews-and-follow-up-messages/), in Communication at Work by Jordan Smith (CC BY 4.0): a practice interview with a classmate, and a short message of thanks afterwards.
- [Do team and individual debriefs enhance performance?](https://pubmed.ncbi.nlm.nih.gov/23516804/), Tannenbaum and Cerasoli, 2013: many studies on looking back together or alone, taken together (summary).
- [System Design Interview](/pathways/system-design-interview), lesson 4: plans for practising over two weeks or two months.
