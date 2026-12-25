---
slug: the-shape-of-a-story
title: The shape of a story
objectives:
- Put a story in the order situation, task, action, result
- Turn "I usually" into one event that happened
concepts:
- star-method
- one-real-moment
exercises:
- key: star-method-recall-1
  concept: star-method
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: What do the four letters of STAR stand for, in order?
  typed: true
  text: '{{Situation}}, {{task}}, {{action}}, {{result}}.'
  decoys:
  - story
  - reason
  - answer
  accept:
  - - Situations
    - situation
    - situations
  - - Task
    - Tasks
    - tasks
  - - Action
    - Actions
    - actions
  - - Result
    - Results
    - results
  reference_answer: First the scene, then your job in it, then what you did, then what changed.
  difficulty: 1
- key: star-method-recall-2
  concept: star-method
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: Which part of STAR says what you had to do, before you did anything?
  typed: true
  text: It is the {{task}}.
  decoys:
  - situation
  - action
  - result
  accept:
  - - Task
    - Task part
    - task part
  reference_answer: The task is what you had to do. The action is what you then did.
  difficulty: 1
- key: star-method-apply-1
  concept: star-method
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: '"At the food bank all lists were on paper. I had to make them searchable. I typed them into a sheet and
    showed two helpers how to use it." Which part of STAR is missing?'
  options:
  - text: The result
    correct: true
  - text: The situation
    note: 'It is there: a food bank with all its lists on paper.'
  - text: The task
    note: 'It is there: "I had to make them searchable."'
  - text: The action
    note: 'It is there: typing the lists and showing two helpers.'
  reference_answer: 'We do not hear what changed. For example: "Now a name is found in seconds."'
  difficulty: 2
- key: one-real-moment-recall-1
  concept: one-real-moment
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: What does it mean to tell one real moment?
  typed: true
  text: You tell a single {{event}} that you could put a {{date}} on.
  decoys:
  - habit
  - price
  accept:
  - - Event
    - Incident
    - Moment
    - Occasion
    - Story
    - incident
    - moment
    - occasion
    - story
  - - Date
    - Day
    - Time
    - day
    - time
  reference_answer: It happened once, and you can say when.
  difficulty: 1
- key: one-real-moment-recall-2
  concept: one-real-moment
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: '"Always" and "often" are warning words. Which other word from this lesson, or one like it, shows that
    you are telling a habit?'
  typed: true
  text: '"I {{usually}} help people in my course."'
  decoys:
  - once
  - yesterday
  accept:
  - - Frequently
    - Generally
    - Mostly
    - Normally
    - Regularly
    - Sometimes
    - Typically
    - Usually
    - frequently
    - generally
    - mostly
    - normally
    - regularly
    - sometimes
    - typically
  reference_answer: Such words say what you do in general. Go back and pick one time.
  difficulty: 1
- key: one-real-moment-recall-3
  concept: one-real-moment
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: You remember the event well, but not its date. What do you say?
  options:
  - text: Roughly when, such as "last spring"
    correct: true
  - text: A date that sounds about right
    note: That is made up. If they ask about it, the story starts to shake.
  - text: That it happens to you all the time
    note: Then you are back to a habit, and the moment is gone.
  reference_answer: You could put a rough time on it, and that is enough.
  difficulty: 1
- key: one-real-moment-apply-1
  concept: one-real-moment
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: |-
    How many of these five sentences tell one real moment?

    1. "I often stay late to help."
    2. "On Monday I stayed late to help Kai."
    3. "I would stay late for a friend."
    4. "In April I rewrote the rules of our chess club."
    5. "I am known for my clear notes."
  answer: 2
  tolerance: 0
  unit: sentences
  reference_answer: Numbers 2 and 4 happened once, and you can say when. Number 1 is a habit, 3 is a plan and 5
    is a claim.
  difficulty: 2
- key: one-real-moment-connect-1
  concept: one-real-moment
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: '"Situation: I am often in teams. Task: I usually organize things. Action: I make lists. Result: it mostly
    works." What is wrong with this answer?'
  options:
  - text: It has the four parts, but no single event.
    correct: true
  - text: The four parts are in the wrong order.
    note: 'The order is right: situation, task, action, result.'
  - text: The result is missing at the end.
    note: There is one, "it mostly works". It is a habit too.
  - text: Nothing, because every part is there.
    note: The labels are there, but nothing in it happened on any day.
  reference_answer: STAR puts a moment in order. Without a moment there is nothing to put in order.
  difficulty: 3
- key: star-method-do-1
  concept: star-method
  kind: check
  dimension: application
  format: order
  prompt: Put this story in STAR order.
  items:
  - Our chess club had no room for its final.
  - I had promised to find one by Friday.
  - I called the library and two schools.
  - The library gave us its hall for the day.
  reference_answer: Situation, task, action, result.
  difficulty: 2
- key: star-method-do-2
  concept: star-method
  kind: check
  dimension: application
  format: sort
  prompt: Which part of STAR is each sentence?
  groups:
    Task:
    - My job was to test the login page
    - I had to find a speaker by May
    Action:
    - I tried ten wrong passwords
    - I wrote to three local firms
    Result:
    - Two faults were gone before the demo
    - Forty people came to the talk
  replies:
  - piece: My job was to test the login page
    note: '"My job was" says what had to be done. Nothing is tested yet.'
  - piece: I had to find a speaker by May
    note: '"I had to" points to the task.'
  - piece: I tried ten wrong passwords
    note: This is a step that somebody took.
  - piece: I wrote to three local firms
    note: This is a step. We do not know yet what came of it.
  - piece: Two faults were gone before the demo
    note: This is what was different afterwards.
  - piece: Forty people came to the talk
    note: This is what came of the work.
  reference_answer: The task is what you had to do, the action is what you did, the result is what changed.
  difficulty: 2
- key: star-method-solve-3
  concept: star-method
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: One part of this STAR answer has the wrong content. Find it and fix it.
  lines:
  - 'Situation: our bake sale had no price list.'
  - 'Task: I had to make one before noon.'
  - 'Action: the queue got shorter.'
  - 'Result: nobody had to ask what things cost.'
  wrong: 2
  fix: 'Action: I wrote ten prices on a board.'
  decoys:
  - 'Action: we needed better prices.'
  - 'Action: selling was hard that day.'
  replies:
  - piece: 'Action: we needed better prices.'
    note: This says what was missing. It belongs to the situation.
  - piece: 'Action: selling was hard that day.'
    note: This is an opinion about the day. No step is named.
  reference_answer: A shorter queue is something that changed, so it is a result. An action is something you did.
  difficulty: 2
- key: one-real-moment-do-1
  concept: one-real-moment
  kind: check
  dimension: application
  format: sort
  prompt: One moment, or a habit?
  groups:
    One moment:
    - In May I found a fault in our timetable
    - Last week I showed Lee how to use the 3D printer
    A habit:
    - I always check my work twice
    - People often come to me with questions
  replies:
  - piece: In May I found a fault in our timetable
    note: It happened once, in May.
  - piece: Last week I showed Lee how to use the 3D printer
    note: It happened once, last week.
  - piece: I always check my work twice
    note: '"Always" is a warning word.'
  - piece: People often come to me with questions
    note: '"Often" is a warning word.'
  reference_answer: Could you put a date on it? Then it is a moment.
  difficulty: 2
- key: one-real-moment-do-2
  concept: one-real-moment
  kind: check
  dimension: application
  format: fix
  prompt: '"Tell me about a time you made something easier for others." One line tells a habit. Find it and fix
    it.'
  lines:
  - Last autumn our study group shared one big folder.
  - Nobody could find the notes in it.
  - I usually keep things tidy.
  - After that, nobody asked me where a file was.
  wrong: 2
  fix: One Sunday I sorted 60 files by week.
  decoys:
  - I am a very organized person.
  - I would sort it if somebody asked me.
  replies:
  - piece: I am a very organized person.
    note: This is a claim about you. Nothing happens in it.
  - piece: I would sort it if somebody asked me.
    note: This is a plan. It has not happened.
  reference_answer: '"One Sunday" happened once. Now the listener can picture it.'
  difficulty: 2
- key: star-method-distinguish-1
  concept: star-method
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: '"Tell me about a time you repaired something." You repaired the sign-up form of a food bank. What belongs
    in a STAR answer, and what only in a diary?'
  groups:
    A part of STAR:
    - The form lost every second name
    - I had to repair it that same night
    - I tested it with twenty names
    Only in a diary:
    - It was raining when I walked home
    - Later we all had pizza at Kai's place
  replies:
  - piece: The form lost every second name
    note: This is the situation, the thing that was wrong.
  - piece: I had to repair it that same night
    note: This is your task.
  - piece: I tested it with twenty names
    note: This is one of your actions.
  - piece: It was raining when I walked home
    note: True, perhaps, but it is no part of the repair.
  - piece: Later we all had pizza at Kai's place
    note: It came after the story and changes nothing in it.
  reference_answer: A diary keeps the whole evening. STAR keeps the situation, your task, your actions and the result.
  difficulty: 3
- key: star-method-transfer-1
  concept: star-method
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: order
  prompt: A sponsor asks what your robot club did with last year's money. Write the reply in STAR order. One sentence
    does not belong.
  items:
  - Our club had one old kit for 20 people.
  - We had promised building time for everyone.
  - We bought four kits and made a timetable.
  - Now each member builds once a week.
  decoys:
  - We hope to get even more money next year.
  replies:
  - piece: We hope to get even more money next year.
    note: This is a wish for the future. It is no part of what happened.
  reference_answer: What was going on, what had to be done, what was done, what changed. STAR also helps outside
    interviews.
  difficulty: 3
- key: one-real-moment-distinguish-1
  concept: one-real-moment
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Is it one moment, or a whole period that you still have to pick an event from?
  groups:
    One moment:
    - The evening our club website went down
    - The day I gave my first talk
    A whole period:
    - My year in the robot club
    - The summer I worked at the pool
  replies:
  - piece: The evening our club website went down
    note: It is one evening. You can start telling.
  - piece: The day I gave my first talk
    note: It is one day.
  - piece: My year in the robot club
    note: A year holds many events. Which one?
  - piece: The summer I worked at the pool
    note: A summer is long. Pick one day at the pool.
  reference_answer: A period tells the listener where to look. A moment gives them something to see.
  difficulty: 3
- key: one-real-moment-transfer-1
  concept: one-real-moment
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: choice
  prompt: The heating in your building is bad. Which message to the landlord uses the idea of one real moment?
  options:
  - text: On Tuesday at 9 pm the heater in room 4 was cold.
    correct: true
  - text: The heating in this building is always bad.
    note: '"Always" is a general claim. The landlord does not know where to look.'
  - text: I am usually cold when I sit in my room at night.
    note: This is a habit. It names no time and no heater.
  - text: Somebody should look after this building better.
    note: This is an opinion. No event is named.
  reference_answer: One evening, one room, one heater. It can be checked, and somebody can act on it.
  difficulty: 3
---

## Four parts, in order {#star-method}
<!-- locator: Idea 1 -->
<!-- concept: star-method -->
<!-- level: beginner -->

Omar is asked about a group project that went wrong. First try:

"It was a mess, but we passed. Ben never wrote back. I made a list. Oh, it was a quiz app."

Second try:

- **Situation:** "A week before the deadline, the parts of our quiz app did not fit together."
- **Task:** "I had agreed to join them."
- **Action:** "I listed what was missing and asked each person for one piece by Tuesday."
- **Result:** "On Thursday the app ran, and we handed it in on time."

**STAR** is a way to put a true story in order, in four parts: situation, task, action, result.

<!-- level: intermediate -->

Each part answers one question of the listener:

1. **Situation:** when and where was it, and what was going on?
2. **Task:** what did *you* have to do?
3. **Action:** what did you do?
4. **Result:** what changed because of it?

STAR also shows what is missing. Omar's first try has no task: nobody can tell what Omar had to do.

It works like a good bug report: where it was, what should happen, what was done, what came out. Where that stops: a bug report has no "you" in it. Your story needs one.

And STAR is not a diary, which keeps everything that happened. STAR keeps only what belongs to one of the four parts.

<!-- level: advanced -->

STAR is a common habit, not a law. The UK careers service teaches it by name. A US guide for government interviewers asks for much the same: situation or task, actions, and their effect. A Canadian textbook adds a last part: what you learned, and whether you would do the same again.

In a study of 62 real job interviews, only 23% of the answers to such questions were stories. Those said more about the situation than about the task, actions or result. Stories went with better hiring ratings: a link in a small study, not a promise.

We found no solid source for a fixed share of time per part. Our own advice: spend most of it on the action.


## One day, not every day {#one-real-moment}
<!-- locator: Idea 2 -->
<!-- concept: one-real-moment -->
<!-- level: beginner -->

Two answers to "Tell me about a time you helped somebody":

- "I usually help people in my course."
- "One evening in March, Ana's program would not start. We read the error together, and Ana found the wrong file name."

The first may well be true, but it is a **habit**. The listener cannot picture it. The second happened once.

**One real moment** means that you tell a single event that you could put a date on, instead of what you do in general.

Words such as "usually", "always" and "often" are a warning. They tell you that you have not picked a moment yet.

<!-- level: intermediate -->

Three questions turn a habit into a moment. Start with "I am good at explaining things."

1. **When was the last time?** Two weeks ago, in the lab.
2. **Who was there?** A new student.
3. **What did I do first?** I drew the loop on paper.

Now you have: "Two weeks ago a new student was stuck on a loop. I drew it on paper."

"My summer job" is a **period**, not a moment. Pick one event in it.

A habit is like a weather report for the year, a moment like a photo of one day. Where that stops: one photo does not prove the year. So you may add: "I do this often."

Forgot the date? Say "last spring". Do not make one up.

<!-- level: advanced -->

The guide of the US personnel office tells interviewers to use words such as "most", "last" or "worst" in their questions, because these lead people to one event. You can use the same trick on yourself: the *last* time I helped, the *worst* bug of the year.

In the study of 62 interviews, answers that only described the person ("I am organized") went with lower hiring ratings, and answers in story form with higher ones.

Must it be one day? No. A project of four weeks can be one story if it has one problem and one end. What matters is that it happened once and that you can say when.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [The STAR method](https://nationalcareers.service.gov.uk/careers-advice/interview-advice/the-star-method), UK National Careers Service (Open Government Licence 3.0): the four parts, with three example answers.
- [Structured interviews: a practical guide (PDF)](https://www.opm.gov/policy-data-oversight/assessment-and-selection/structured-interviews/guide.pdf), US Office of Personnel Management: what interviewers are told to ask for.
- [Storytelling in the selection interview?](https://libra.unine.ch/handle/123456789/4309), Bangerter and others, 2014: the study of 62 real interviews (summary).
- [Job interviews](https://pressbooks.library.torontomu.ca/cmn279/chapter/10-3-job-interviews-and-follow-up-messages/), in Communication at Work by Jordan Smith (CC BY 4.0): a Canadian version with a different fourth part.
