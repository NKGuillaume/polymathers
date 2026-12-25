---
slug: set-the-scene-fast
title: Set the scene fast
objectives:
- Cut the opening of a story to what the listener needs
- Say your own task in one sentence with "I"
concepts:
- just-enough-situation
- your-own-task
exercises:
- key: just-enough-situation-recall-1
  concept: just-enough-situation
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: What does the listener need to know after the situation?
  typed: true
  text: They know when it was, {{where}} it was, and what was {{wrong}}.
  decoys:
  - how old
  - blue
  accept:
  - - Where
  - - Broken
    - Going wrong
    - Not working
    - The matter
    - The problem
    - Wrong
    - broken
    - going wrong
    - not working
    - the matter
    - the problem
  reference_answer: When, where and what was wrong. Then the story goes on.
  difficulty: 1
- key: just-enough-situation-recall-2
  concept: just-enough-situation
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: With which question do you test each detail of the scene?
  typed: true
  text: Would the rest of the {{story}} still make {{sense}} without it?
  decoys:
  - room
  - money
  accept:
  - - Answer
    - Story
    - answer
  - - Sense
  reference_answer: If the answer is yes, you can cut the detail.
  difficulty: 1
- key: just-enough-situation-recall-3
  concept: just-enough-situation
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: About how long should the situation usually be?
  options:
  - text: Two or three sentences
    correct: true
  - text: One third of the whole answer
    note: We found no solid source for a fixed share, and a third is a lot of scene.
  - text: As long as it takes to name everybody
    note: The listener needs the problem, not the whole group.
  reference_answer: It is a rule of thumb. If they want more, they will ask.
  difficulty: 1
- key: just-enough-situation-apply-1
  concept: just-enough-situation
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: '"Tell me about a hard fault that you found." Which opening gives just enough situation?'
  options:
  - text: '"In June our bus app showed wrong times, two days before a demo."'
    correct: true
  - text: '"Our bus app has a map, a search, a timetable and a dark mode."'
    note: A list of features. We hear no problem and no time.
  - text: '"It is a long story, so let me start with how our group first met."'
    note: The listener has to wait for the problem.
  - text: '"There was a fault in something that we had made."'
    note: Too little. We do not know what, where or when.
  reference_answer: One sentence tells when, where, what was wrong, and why it was urgent.
  difficulty: 2
- key: just-enough-situation-apply-2
  concept: just-enough-situation
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: An answer has 150 words. 90 of them describe the situation. What percentage of the answer is that?
  answer: 60
  tolerance: 0
  unit: percent
  reference_answer: $90 / 150 = 0.6$, so 60%. More than half of the answer is over before anybody does anything.
  difficulty: 2
- key: your-own-task-recall-1
  concept: your-own-task
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: With which word does a clear task sentence begin?
  typed: true
  text: '"{{I}} had to make the sign-up form work by Friday."'
  decoys:
  - We
  - Somebody
  - They
  accept:
  - - i
  reference_answer: With "we", nobody can tell which part was yours.
  difficulty: 1
- key: your-own-task-recall-2
  concept: your-own-task
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: '"We wanted more members." Why is this not your own task?'
  typed: true
  text: It is the goal of the {{group}}. It does not say what {{I}} had to do.
  decoys:
  - result
  - audience
  accept:
  - - Club
    - Film club
    - Group
    - Team
    - Whole club
    - Whole group
    - Whole team
    - club
    - film club
    - team
    - whole club
    - whole group
    - whole team
  - - You
    - i
    - you
  reference_answer: Say what the group wanted, if it helps. Then say what you had to do.
  difficulty: 1
- key: your-own-task-apply-1
  concept: your-own-task
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: '"We had to get the app ready for the fair." Which sentence says your own task?'
  options:
  - text: '"I had to make the map work on old phones by Saturday."'
    correct: true
  - text: '"We all had to work very hard on the app that week."'
    note: Still "we". Your part cannot be heard.
  - text: '"I was one of the two designers in our app team."'
    note: This is a role. What did you have to do?
  - text: '"I opened the map file and rewrote the slow part."'
    note: This is an action. It comes after the task.
  reference_answer: It has "I", what had to be done, and a limit.
  difficulty: 2
- key: your-own-task-connect-1
  concept: your-own-task
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: Which opening has just enough situation and also your own task?
  options:
  - text: '"In March our game crashed at level two, a week before the demo. I had to find out why."'
    correct: true
  - text: '"In March our game crashed at level two, a week before the demo. We had to do something."'
    note: The scene is good, but your own task is missing.
  - text: '"Our game has 12 levels, three heroes and a shop. I had to find out why it crashed."'
    note: The task is there. The scene lists things that the story does not need.
  - text: '"I had to find out why. It took me three evenings and a lot of tea, but in the end I did it."'
    note: The task has no scene. Find out why what happened?
  reference_answer: When, where, what was wrong, then "I had to".
  difficulty: 3
- key: just-enough-situation-do-1
  concept: just-enough-situation
  kind: check
  dimension: application
  format: sort
  prompt: You repaired a scanner in the library just before exam week. What stays in the situation?
  groups:
    Keep:
    - The scanner failed two days before the exams
    - Forty students needed it every day
    Cut:
    - The library was built in 1974
    - The scanner was grey and quite heavy
  replies:
  - piece: The scanner failed two days before the exams
    note: It says what was wrong and when.
  - piece: Forty students needed it every day
    note: It shows why the repair mattered.
  - piece: The library was built in 1974
    note: Would the story make sense without it? Yes.
  - piece: The scanner was grey and quite heavy
    note: Its color and weight change nothing later on.
  reference_answer: The first two explain why it mattered. The story works without the other two.
  difficulty: 2
- key: just-enough-situation-do-2
  concept: just-enough-situation
  kind: check
  dimension: application
  format: fix
  prompt: '"Tell me about a problem at work." This is only the opening. One line does not help the listener. Find
    it and fix it.'
  lines:
  - Last autumn I worked in the campus cafe.
  - The cafe has had four owners since 2010.
  - I was alone at the till, with 15 people waiting.
  wrong: 1
  fix: One day at noon, the card reader stopped working.
  decoys:
  - The cafe has green chairs and a nice view.
  - The owner once lived in Spain for a year.
  replies:
  - piece: The cafe has green chairs and a nice view.
    note: This describes the place. We still hear no problem.
  - piece: The owner once lived in Spain for a year.
    note: This is about the owner and has nothing to do with the problem.
  reference_answer: Now the listener knows when, where and what was wrong.
  difficulty: 2
- key: your-own-task-do-1
  concept: your-own-task
  kind: check
  dimension: application
  format: sort
  prompt: The choir needs money for a trip. What does each sentence tell?
  groups:
    Your own task:
    - I had to sell 50 tickets by May
    - My part was to find a hall by Friday
    The group's goal:
    - We wanted to sing in Lisbon
    - Our choir needed 900 dollars
    An action:
    - I called three schools about their halls
    - I sold tickets at the station
  replies:
  - piece: I had to sell 50 tickets by May
    note: '"I had to", and a limit.'
  - piece: My part was to find a hall by Friday
    note: '"My part was" says what was yours to do.'
  - piece: We wanted to sing in Lisbon
    note: This is what the whole choir wanted.
  - piece: Our choir needed 900 dollars
    note: This is what the choir needed. Nobody's part is named.
  - piece: I called three schools about their halls
    note: This was already done. It is a step.
  - piece: I sold tickets at the station
    note: '"Sold" says that you did it. "Had to sell" would be the task.'
  reference_answer: The group wants something, you have to do something, and then you do it.
  difficulty: 2
- key: your-own-task-do-2
  concept: your-own-task
  kind: check
  dimension: application
  format: blanks
  prompt: Turn the group's goal into your own task.
  text: Our theatre group wanted a full house. {{I}} had to {{put up 30 posters}} by {{the first of June}}.
  decoys:
  - We
  - hope for the best
  - some day
  reference_answer: I, what had to be done, and a limit.
  difficulty: 2
- key: your-own-task-do-3
  concept: your-own-task
  kind: check
  dimension: application
  format: sort
  prompt: 'Now mark somebody else''s opening with the three checks: "Last May our theatre group lost its lighting
    plan, five days before the show. We had to save the show. The theatre has 200 red seats."'
  groups:
    Passes:
    - It is one moment
    Fails:
    - A stranger can point to the writer's task
    - There is nothing left to cut
  replies:
  - piece: It is one moment
    note: Last May, five days before the show. That is one event.
  - piece: A stranger can point to the writer's task
    note: '"We had to save the show" does not say what the writer had to do.'
  - piece: There is nothing left to cut
    note: Does the story need the 200 red seats?
  reference_answer: '"We had to save the show" is the group''s goal, and the red seats can go. Now put the same
    three checks to your own lines on paper, and change one thing.'
  difficulty: 2
- key: your-own-task-solve-4
  concept: your-own-task
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: One line of this story should name your own task, but it does not. Find it and fix it.
  lines:
  - In April our class was making a quiz for a school fair.
  - We had to get everything done in time.
  - I asked two teachers which topics to use.
  - On Monday the quiz had 34 questions.
  wrong: 1
  fix: I had to write 30 questions by Monday.
  decoys:
  - Everything had to be perfect.
  - I was the writer of our group.
  replies:
  - piece: Everything had to be perfect.
    note: This names nobody. Whose job was what?
  - piece: I was the writer of our group.
    note: This is a role. It does not say what had to be done, or by when.
  reference_answer: '"I", what had to be done, and by when. Now the next line makes sense.'
  difficulty: 2
- key: just-enough-situation-distinguish-1
  concept: just-enough-situation
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Three people open a story about lost data. Is it just enough, too much or too little?
  groups:
    Just enough:
    - In May our lab lost a week of data, just before exams.
    Too much:
    - Our lab has nine desks, two printers and a coffee club.
    - The lab opened in 2003, and I joined after a long summer.
    Too little:
    - Something got lost once.
    - It was a hard day for us all.
  replies:
  - piece: In May our lab lost a week of data, just before exams.
    note: When, where, what was wrong, and why it mattered.
  - piece: Our lab has nine desks, two printers and a coffee club.
    note: Many facts, and none of them is the problem.
  - piece: The lab opened in 2003, and I joined after a long summer.
    note: History. The lost data has not come up yet.
  - piece: Something got lost once.
    note: What, where and when?
  - piece: It was a hard day for us all.
    note: We do not know what happened.
  reference_answer: Too much hides the problem. Too little never names it.
  difficulty: 3
- key: just-enough-situation-transfer-1
  concept: just-enough-situation
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: choice
  prompt: You write to a tutor for help with your code. Which opening gives just enough situation?
  options:
  - text: In exercise 4 my loop never ends. It began when I changed line 12.
    correct: true
  - text: I have been coding since I was ten, and I really enjoy your class.
    note: Friendly, but the tutor still does not know the problem.
  - text: My program does not work, and I do not know what to do.
    note: Too little. Which program, and what does it do wrong?
  - text: First I installed Python. Then I made a folder. Then I opened the file.
    note: Too much history. The problem has not come up yet.
  reference_answer: Where it is, what is wrong, and when it began. The tutor can ask for the rest.
  difficulty: 3
- key: your-own-task-distinguish-1
  concept: your-own-task
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Is it a role that you had, or a task in one story?
  groups:
    A role:
    - I was the tester in our group
    - I was treasurer of the chess club that year
    A task:
    - I had to test the login page by Tuesday
    - I had to find out where 40 dollars had gone
  replies:
  - piece: I was the tester in our group
    note: It names your place in the group. What had to be tested?
  - piece: I was treasurer of the chess club that year
    note: It lasted a whole year. No single thing had to be done.
  - piece: I had to test the login page by Tuesday
    note: One thing to do, and a limit.
  - piece: I had to find out where 40 dollars had gone
    note: One thing that had to be done.
  reference_answer: A role tells who you were. A task tells what you had to do in this story.
  difficulty: 3
- key: your-own-task-transfer-1
  concept: your-own-task
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: choice
  prompt: The notes of a club meeting say "We need to get the printer fixed." Which new line uses the idea of an
    own task?
  options:
  - text: Kai calls the repair shop by Wednesday.
    correct: true
  - text: We really need to get the printer fixed soon.
    note: Still "we". On Wednesday everybody will think that somebody else called.
  - text: Kai is in charge of machines this year.
    note: This is a role. It does not say what has to be done, or by when.
  - text: The printer matters to the whole club.
    note: This is a reason to act. Nobody is asked to do anything.
  reference_answer: One person, one thing to do, one limit.
  difficulty: 3
---

## Two or three sentences of scene {#just-enough-situation}
<!-- locator: Idea 1 -->
<!-- concept: just-enough-situation -->
<!-- level: beginner -->

Ida is asked about a problem with a website, and begins:

"Our film club started in 2009. We first met in the old library, then in room 12. We have had three websites, and a cousin of the first president built the first one. The newest is blue. We voted on that."

Forty-one words, and still no problem. Now the short version:

"Last spring our film club was getting a new website. One week before the launch, its sign-up form still did not work."

**Just enough situation** means: the listener knows when, where and what was wrong, and then the story goes on.

<!-- level: intermediate -->

Test each detail with one question: *would the rest of the story make sense without it?*

- "One week before the launch" explains the hurry. Keep it.
- "The newest is blue" changes nothing later on. Cut it.

Two or three sentences are usually enough. That is a rule of thumb, not a law. One vague sentence, such as "Something broke", is too little: nobody knows what, where or when.

It is like the line under a news photo: who, where, when. Then you look at the picture. Where that stops: you cannot ask a photo for more, but an interviewer can ask you. So you may leave things out. If they want to know more, they will ask.

<!-- level: advanced -->

The scene is where many answers get stuck. In the study of 62 real interviews, the stories said more about the situation than about the task, the actions or the result.

Why does it happen? Our guess is that the scene is the easiest part to remember and the safest to tell, because it has no choices of yours in it. For the same reason it says little about you.

Sometimes the scene needs a sentence more: when the listener does not know the field, or when the danger is not obvious. "The form also held medical notes" is worth its five seconds. Explain any word that an outsider would not know, or leave the word out.


## What was yours to do {#your-own-task}
<!-- locator: Idea 2 -->
<!-- concept: your-own-task -->
<!-- level: beginner -->

Ida goes on: "We had to get the site ready."

Who is "we"? The film club has five people. The listener still does not know what Ida had to do.

Better: "I had to make the sign-up form work by Friday."

**Your own task** is the one thing that you were responsible for in the story, said with "I".

Think of a relay race. The team wants the medal. You have to run the third leg. Both are true, but only the second one is your task. You can say both in this order: first what the group wanted, then what you had to do.

<!-- level: intermediate -->

A clear task has three pieces: **I**, **what had to be done**, and **a limit**, such as a date.

It is easy to say something else instead:

- The group's goal: "We wanted more members."
- A role: "I was the tester." To test what?
- An action: "I rewrote the form." That comes next.

Where the relay race stops: there, somebody gives you your leg. In a project you may have taken the task yourself. Then say so.

**Now on paper.** Pick one true moment. Write its situation and your task, in two or three sentences. Then check:

1. Is it one moment?
2. Can a stranger point to *your* task?
3. Is there nothing left to cut?

Nobody will see it but you.

<!-- level: advanced -->

Must the situation and the task be two sentences? No. The guide for US government interviewers asks for "a situation, task, or context" together. "Our cook was ill, so I had to make lunch for 40" holds both. What counts is that your part can be heard.

What if a group did everything together? Do not invent a task. Say that you worked together, and tell the part where you had to decide something.

It also helps to say how the task came to you. "My teacher asked me to" and "Nobody had it, so I took it" are both good. They only show different things about you.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [The STAR method](https://nationalcareers.service.gov.uk/careers-advice/interview-advice/the-star-method), UK National Careers Service (Open Government Licence 3.0): see how short the situation and the task are in its examples.
- [Structured interviews: a practical guide (PDF)](https://www.opm.gov/policy-data-oversight/assessment-and-selection/structured-interviews/guide.pdf), US Office of Personnel Management: the follow-up questions about the situation.
- [Storytelling in the selection interview?](https://libra.unine.ch/handle/123456789/4309), Bangerter and others, 2014: what people put into their stories (summary).
