---
slug: what-a-story-proves
title: What a story proves
objectives:
- Tell a question about your past from a question about what you know
- Name the quality that a question is looking for
concepts:
- behavioral-questions
- qualities-behind-questions
exercises:
- key: behavioral-questions-recall-1
  concept: behavioral-questions
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: What is a question called that starts with "Tell me about a time"?
  typed: true
  text: It is a {{behavioral}} question.
  decoys:
  - technical
  - medical
  accept:
  - - Behavioral
    - Behavioural
    - behavioural
  reference_answer: 'It asks about your behavior: what you did in a real situation.'
  difficulty: 1
- key: behavioral-questions-recall-2
  concept: behavioral-questions
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: '"I would stay calm and listen." Why is this no answer to a question about your past?'
  typed: true
  text: It is a {{plan}}, and nothing has happened yet.
  decoys:
  - story
  - fact
  accept:
  - - Guess
    - Idea
    - Intention
    - Plan
    - Prediction
    - Promise
    - Wish
    - guess
    - idea
    - intention
    - prediction
    - promise
    - wish
  reference_answer: '"I would" looks ahead. The question asks for something that took place.'
  difficulty: 1
- key: behavioral-questions-apply-1
  concept: behavioral-questions
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: '"Describe a situation in which you had too much to do." Which start answers it?'
  options:
  - text: '"In May I had two exams, and my laptop broke."'
    correct: true
  - text: '"I am good at handling a lot of work."'
    note: This is a claim about you. Nothing happens in it.
  - text: '"I would make a list and start at the top."'
    note: This is a plan. The question asks for something that took place.
  - text: '"Too much work is a problem in many teams."'
    note: This is an opinion about teams. You are not in it.
  reference_answer: A date and an event show that a real situation is coming.
  difficulty: 2
- key: qualities-behind-questions-recall-1
  concept: qualities-behind-questions
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: A question has a topic. What else does this lesson tell you to look for behind it?
  typed: true
  text: The topic is what the question talks about. The {{quality}} is what the interviewer wants to find out.
  decoys:
  - date
  - price
  accept:
  - - Ability
    - Competence
    - Competency
    - Quality
    - Skill
    - Strength
    - Trait
    - ability
    - competence
    - competency
    - skill
    - strength
    - trait
  reference_answer: It is something that the job needs, such as teamwork, honesty or learning.
  difficulty: 1
- key: qualities-behind-questions-recall-2
  concept: qualities-behind-questions
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: The interviewer asks Kim about a difficult teammate. Whose behavior do they want to learn about?
  typed: true
  text: They want to learn about the behavior of {{Kim}}.
  decoys:
  - the teammate
  - the manager
  accept:
  - - The applicant
    - The candidate
    - kim
    - the applicant
    - the candidate
  reference_answer: The teammate is the topic. What Kim did shows the quality.
  difficulty: 1
- key: qualities-behind-questions-apply-1
  concept: qualities-behind-questions
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: '"Tell me about a time you explained something hard to somebody." Which of Lee''s moments fits best?'
  options:
  - text: Showing an aunt how to back up her phone
    correct: true
  - text: Finding a hard bug alone late at night
    note: It was hard, but nobody got an explanation.
  - text: Reading a difficult book in one week
    note: This shows learning. Lee explained nothing.
  - text: Winning a chess game against a teacher
    note: This shows skill at chess. The quality here is explaining.
  reference_answer: The quality is explaining. A small moment that shows it beats a big one that does not.
  difficulty: 2
- key: qualities-behind-questions-connect-1
  concept: qualities-behind-questions
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: '"Tell me about a time you had to learn something fast." Which answer tells of a real event and also shows
    the quality?'
  options:
  - text: '"In May I learned enough Git in two days to join the lab."'
    correct: true
  - text: '"I learn quickly, and I enjoy new things."'
    note: The right quality, but no event. It is a claim.
  - text: '"In May a pipe broke, and our lab moved to a new room."'
    note: A real event, but it shows nothing about learning.
  - text: '"I would read the manual, then ask a friend to help me."'
    note: The right quality, but a plan. Nothing has happened.
  reference_answer: First find the quality, here learning. Then tell something that happened and shows it.
  difficulty: 3
- key: behavioral-questions-do-1
  concept: behavioral-questions
  kind: check
  dimension: application
  format: sort
  prompt: What does each question ask for?
  groups:
    Something you did:
    - Tell me about a time you helped a classmate
    - Describe a mistake you made in a project
    Something you know:
    - What does a tester do?
    - What is the difference between a list and a set?
  replies:
  - piece: Tell me about a time you helped a classmate
    note: '"Tell me about a time" points to an event in your past.'
  - piece: Describe a mistake you made in a project
    note: '"You made" is in the past, so an event is needed.'
  - piece: What does a tester do?
    note: You can answer this without having done it.
  - piece: What is the difference between a list and a set?
    note: This asks for knowledge. Nothing has to have happened to you.
  reference_answer: The first two need an event from your past. The other two can be answered from a book.
  difficulty: 2
- key: behavioral-questions-do-2
  concept: behavioral-questions
  kind: check
  dimension: application
  format: fix
  prompt: 'Sam answers: "Tell me about a time you were late with something." One line is a plan and not something
    that happened. Find it and fix it.'
  lines:
  - In March I was making a poster for our club, due on a Friday.
  - On Wednesday I saw that I could not finish it.
  - I would always tell people early.
  - We printed a simpler poster on time.
  wrong: 2
  fix: I told the club that same evening.
  decoys:
  - I am an honest person.
  - People should plan their time better.
  replies:
  - piece: I am an honest person.
    note: This is a claim about Sam. It does not say what Sam did.
  - piece: People should plan their time better.
    note: This is an opinion. Nothing happens in it.
  reference_answer: '"I would" is a plan. "I told the club" happened.'
  difficulty: 2
- key: behavioral-questions-solve-3
  concept: behavioral-questions
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: You are the interviewer, and you want to hear about real events. One question will not get you one. Find
    it and fix it.
  lines:
  - Tell me about a time you helped a new member.
  - Describe a problem that you found in a project.
  - Are you good at working under pressure?
  - Give me an example of a plan that had to change.
  wrong: 2
  fix: Tell me about a time you worked under pressure.
  decoys:
  - How would you work under pressure?
  - What does the word pressure mean to you?
  replies:
  - piece: How would you work under pressure?
    note: This asks for a plan, so you would hear what they might do.
  - piece: What does the word pressure mean to you?
    note: This asks for a meaning, so no event is needed.
  reference_answer: '"Are you good at it?" only needs a yes. "Tell me about a time" needs an event.'
  difficulty: 2
- key: qualities-behind-questions-do-1
  concept: qualities-behind-questions
  kind: check
  dimension: application
  format: sort
  prompt: Which quality does each question look for?
  groups:
    Working with others:
    - Tell me about a time you helped a teammate
    - Describe a disagreement in your group
    Learning:
    - Tell me about a skill you had to pick up fast
    - Describe a course that you found hard at first
    Finding causes:
    - Describe a bug that was hard to track down
    - Tell me about a fault nobody could explain
  replies:
  - piece: Tell me about a time you helped a teammate
    note: Another person is at the center of it.
  - piece: Describe a disagreement in your group
    note: It shows how you deal with people who think otherwise.
  - piece: Tell me about a skill you had to pick up fast
    note: To pick up a skill is to learn it.
  - piece: Describe a course that you found hard at first
    note: '"At first" asks how you got better at it.'
  - piece: Describe a bug that was hard to track down
    note: To track something down is to look for its cause.
  - piece: Tell me about a fault nobody could explain
    note: It asks how you look for a reason.
  reference_answer: 'Ask yourself: "They want to know whether I can ..."'
  difficulty: 2
- key: qualities-behind-questions-do-2
  concept: qualities-behind-questions
  kind: check
  dimension: application
  format: blanks
  prompt: '"Tell me about a time you made a mistake that caused trouble for others." Complete the thinking before
    the answer.'
  text: The topic is a {{mistake}}. The quality is {{responsibility}}. So the longest part of the answer is {{how
    I put it right}}.
  decoys:
  - speed
  - whose fault it really was
  - a hobby
  reference_answer: The mistake is only the topic. What you did about it shows the quality.
  difficulty: 2
- key: behavioral-questions-distinguish-1
  concept: behavioral-questions
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Both kinds are used in interviews. Which questions ask about your past, and which ask what you would do?
  groups:
    What you did:
    - Have you ever had to start a task again?
    - When did you last change your mind?
    What you would do:
    - A user is angry. What is your first step?
    - Say two teammates stop talking. What then?
  replies:
  - piece: Have you ever had to start a task again?
    note: '"Have you ever" asks for something that happened.'
  - piece: When did you last change your mind?
    note: '"Last" points to one time in your past.'
  - piece: A user is angry. What is your first step?
    note: The angry user is imagined. You answer with a plan.
  - piece: Say two teammates stop talking. What then?
    note: '"Say" means "imagine". It has not happened.'
  reference_answer: Listen for whether it happened. For the first kind you need a story, for the second a first
    step and a reason.
  difficulty: 3
- key: behavioral-questions-transfer-1
  concept: behavioral-questions
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: choice
  prompt: You are looking for a new flatmate and want to know whether they clean up. Which question uses the idea
    of this lesson?
  options:
  - text: When did you last clean a shared kitchen?
    correct: true
  - text: Are you a tidy person?
    note: Almost everybody says yes. It asks for a claim.
  - text: Would you clean up after cooking?
    note: This asks for a plan, and a plan is easy to promise.
  - text: What do you think of dirty kitchens?
    note: This asks for an opinion. You learn nothing about what they do.
  reference_answer: It asks for something they really did, as a behavioral question does.
  difficulty: 3
- key: qualities-behind-questions-distinguish-1
  concept: qualities-behind-questions
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: '"Tell me about a time something broke just before a deadline." The quality is staying able to act. Which
    lines show it, and which only stay with the topic?'
  groups:
    Shows the quality:
    - I borrowed a laptop within the hour
    - I sent my group the half I had saved
    Only the topic:
    - The laptop was four years old
    - The repair shop was closed on Sundays
  replies:
  - piece: I borrowed a laptop within the hour
    note: You acted, and fast.
  - piece: I sent my group the half I had saved
    note: You found something that could still be done.
  - piece: The laptop was four years old
    note: This is about the laptop, not about you.
  - piece: The repair shop was closed on Sundays
    note: This is about the shop. What did you do then?
  reference_answer: The broken laptop is the topic. What you did about it shows the quality.
  difficulty: 3
- key: qualities-behind-questions-transfer-1
  concept: qualities-behind-questions
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: choice
  prompt: Your club needs a treasurer who is careful with money. You write one question for the people who want
    the job. Which one looks for that quality?
  options:
  - text: Tell me about a time you kept track of money.
    correct: true
  - text: Tell me about a time you spoke to a crowd.
    note: It asks for an event, but for a different quality.
  - text: Tell me why you want to be our treasurer.
    note: This asks for a reason. You learn nothing about their care.
  - text: Tell me about the last club you were in.
    note: This has a topic, but no quality that the job needs.
  reference_answer: Start from what the job needs, then ask for a time when they did it.
  difficulty: 3
---

## Tell me about a time {#behavioral-questions}
<!-- locator: Idea 1 -->
<!-- concept: behavioral-questions -->
<!-- level: beginner -->

Two questions from one interview:

- "What is a deadline?"
- "Tell me about a time you nearly missed a deadline."

A dictionary can answer the first. For the second, something must have happened. Rui says: "In October I saw that our lab report would be late. I told my group that day, and we cut one section."

The second is a **behavioral question**: it asks what you did in a real situation in the past.

Think of a driving test. The theory paper shows what you know. The test on the road shows what you do.

<!-- level: intermediate -->

Listen for words that point to the past: "Tell me about a time", "Describe a situation in which", "Have you ever".

"Describe a time you dealt with somebody who was upset." Noor tries twice:

- "I would stay calm and listen." This is a **plan**. Nothing has happened yet.
- "At the cafe a customer got the wrong order. I said sorry and made a new one." This happened.

Some questions do want a plan: "What would you do if a customer got angry?"

Where the driving test stops: the examiner sees you drive. An interviewer only hears about it, so what you leave out stays unknown.

The people in these lessons are invented. Your own stories must be true.

<!-- level: advanced -->

The US personnel office gives the reason for such questions: past behavior is the best predictor of future behavior in similar circumstances.

Research supports this in part. A 2023 paper looks at structured interviews, where everybody gets the same questions and the same scoring. Their average link with job performance was 0.42, where 0 is no link and 1 is a perfect one. The range was wide, from about 0.18 to 0.66. One interview is not a verdict on you.

Are past questions better than "what would you do"? A 2021 article cites 0.18 for past questions and 0.23 for the others. The personnel office finds past questions stronger for very complex work. Prepare for both.


## What they want to find out {#qualities-behind-questions}
<!-- locator: Idea 2 -->
<!-- concept: qualities-behind-questions -->
<!-- level: beginner -->

An interviewer asks Kim: "Tell me about a time you worked with somebody difficult."

Kim could talk for two minutes about how annoying that person was. But the interviewer will not work with that person. They may work with Kim, so they want to learn how Kim treats people.

The **topic** is what the question talks about. The **quality** behind it is what the interviewer wants to find out: something the job needs, such as teamwork, honesty or learning.

So finish this sentence in your head before you answer: "They want to know whether I can ..." For Kim: "... work with all kinds of people."

<!-- level: intermediate -->

The US personnel office tells interviewers to start from the skills that a job needs, and to write each question to measure at least one. You work backwards, from question to skill.

"Tell me about a time a plan changed at the last minute."

- Topic: a plan.
- Quality: adapting to change.
- So show what you did *after* the change, not how good the old plan was.

It is like a doctor who asks how you sleep: they care about your health, not your bed. Where that stops: a doctor often says why they ask. An interviewer may not. If you cannot tell, ask: "Would you like an example from a team, or from my own work?"

<!-- level: advanced -->

Naming the quality is a good guess, not a secret code. One question can fit several: a missed deadline may be about planning, honesty or responsibility. The words around it help, and so does the job ad, which often names what the job needs.

Names differ too. One company says "ownership" where another says "responsibility". In the US, an association of colleges and employers lists eight qualities for people starting a career, among them teamwork, communication and critical thinking. Other countries and companies have their own lists.

And not every interviewer works from a list. Some just talk. A story that shows something the job needs is useful there as well.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Structured interviews](https://www.opm.gov/policy-data-oversight/assessment-and-selection/other-assessment-methods/structured-interviews/) and the longer [practical guide (PDF)](https://www.opm.gov/policy-data-oversight/assessment-and-selection/structured-interviews/guide.pdf), US Office of Personnel Management: how US government interviewers write and score questions.
- [Revisiting the design of selection systems](https://doi.org/10.1017/iop.2023.24), Sackett and others, 2023 (CC BY 4.0): how well interviews and other methods work.
- [The situational interview](https://www.frontiersin.org/articles/10.3389/fpsyg.2021.674815/full), Latham and Itzchakov, 2021 (CC BY): past questions next to "what would you do" questions.
- [Career readiness competencies](https://www.naceweb.org/career-readiness/competencies/career-readiness-defined/), National Association of Colleges and Employers: eight qualities, with sample behaviors.
- [System Design Interview Prep](/pathways/system-design-interview), lesson 4: more on why an interviewer can judge only what you say.
