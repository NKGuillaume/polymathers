---
slug: a-weakness-and-your-turn
title: A weakness, and your turn
objectives:
- Name a real weakness together with a step that you already take
- Ask questions that help you to decide whether you want the job
concepts:
- real-weakness
- questions-for-them
exercises:
- key: real-weakness-recall-1
  concept: real-weakness
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: Marek names a real weakness. What has to come with it?
  typed: true
  text: A {{step}} against it that {{already}} runs.
  decoys:
  - joke
  - never
  accept:
  - - Action
    - Habit
    - Method
    - Rule
    - Step
    - action
    - habit
    - method
    - rule
  - - Already
    - Now
    - Really
    - now
    - really
  reference_answer: Since September, Marek writes down a small first step on the first day.
  difficulty: 1
- key: real-weakness-recall-2
  concept: real-weakness
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: '"Of middle size." What does that mean for a weakness?'
  typed: true
  text: It matters at {{work}}, but it is not the {{heart}} of this job.
  decoys:
  - home
  - end
  accept:
  - - The job
    - Work
    - the job
  - - Center
    - Core
    - Heart
    - Main part
    - Most important part
    - center
    - core
    - main part
    - most important part
  reference_answer: A driver should not say "I hate driving". "I begin too late" can be said, if a step runs.
  difficulty: 1
- key: real-weakness-apply-1
  concept: real-weakness
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: You would like to be a guide in a museum. "What is your weakness?" Which answer fits this lesson?
  options:
  - text: '"I forget names. Since May I write each one down, and it is better now."'
    correct: true
  - text: '"I give so much of myself to my work that I forget to take a break."'
    note: This is praise in disguise.
  - text: '"I am very much afraid to speak in front of a group, and I avoid it."'
    note: Speaking to groups is the heart of this job, and there is no step.
  - text: '"I forget names. Some day, I really want to do something about it."'
    note: It is true and of middle size. But the step is only a plan.
  reference_answer: True, of middle size, and the step has been running since May.
  difficulty: 2
- key: questions-for-them-recall-1
  concept: questions-for-them
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: Which questions are worth asking in the interview?
  typed: true
  text: Those that no {{web page}} can answer, and that help me to {{decide}}.
  decoys:
  - friend
  - sleep
  accept:
  - - Homepage
    - Page
    - Site
    - Web page
    - Web site
    - Website
    - homepage
    - page
    - site
    - web site
    - website
  - - Choose
    - Decide
    - Make a decision
    - Make up my mind
    - choose
    - make a decision
    - make up my mind
  reference_answer: '"Who would show me the work?" The number of offices is on the web page.'
  difficulty: 1
- key: questions-for-them-recall-2
  concept: questions-for-them
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: The interviewer has just answered your question. What do you ask next?
  typed: true
  text: A {{follow-up}} question, about the {{answer}} that I have just heard.
  decoys:
  - trick
  - weather
  accept:
  - - Follow up
    - Follow-up
    - Followup
    - follow up
    - followup
  - - Answer
    - Reply
    - Response
    - reply
    - response
  reference_answer: '"That would be Tomas." "And what does Tomas find important?"'
  difficulty: 1
- key: questions-for-them-apply-1
  concept: questions-for-them
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A web page names the products, the offices and the number of people. "Do you have any questions for us?"
    What fits this lesson?
  options:
  - text: '"What do new people here find hardest in their first month?"'
    correct: true
  - text: '"How many people work here, and where are your offices?"'
    note: This is on the web page.
  - text: '"No, thank you. You have already explained it all so well."'
    note: The chance is gone. What do you need to know to decide?
  - text: '"Can you tell me now whether I was better than the others?"'
    note: They cannot tell you yet. Ask when you will hear from them.
  reference_answer: No web page tells you that, and it helps you to decide.
  difficulty: 2
- key: questions-for-them-connect-1
  concept: questions-for-them
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: 'In which line are both parts right: a real weakness with a step, and a question that no web page can
    answer?'
  options:
  - text: '"I talk too fast, so I pause after each point. Who gives me feedback here?"'
    correct: true
  - text: '"I talk too fast, so I pause after each point. What do you make here?"'
    note: The weakness has a step. But what they make is on the web page.
  - text: '"I am too good at many things. Who would give me feedback here?"'
    note: The question is good. But the weakness is praise in disguise.
  - text: '"I am too good at many things. What does your company make here?"'
    note: Praise in disguise, and a question for the web page.
  reference_answer: A weakness with a step that runs, and a question that helps you to decide.
  difficulty: 3
- key: real-weakness-do-1
  concept: real-weakness
  kind: check
  dimension: application
  format: sort
  prompt: Does the step already run, or is it only a plan?
  groups:
    Already runs:
    - Since March, I read each email aloud before I send it
    - Each Friday, a friend looks at my numbers
    Only a plan:
    - I would like to be more patient in future
    - Next year, I will perhaps take a course
  replies:
  - piece: Since March, I read each email aloud before I send it
    note: It has a beginning, and somebody could have heard it.
  - piece: Each Friday, a friend looks at my numbers
    note: The friend has seen it.
  - piece: I would like to be more patient in future
    note: This is a wish. What do you do about it today?
  - piece: Next year, I will perhaps take a course
    note: This is a plan. What do you do about it today?
  reference_answer: 'Ask: could somebody have seen it last week?'
  difficulty: 2
- key: real-weakness-do-2
  concept: real-weakness
  kind: check
  dimension: application
  format: blanks
  prompt: 'Complete the answer in this order: the weakness, since when, the step, what is better now.'
  text: I {{say yes too quickly}}. Since {{April}}, I {{ask for a day to think}}. Last month, I {{had to cancel
    only once}}.
  decoys:
  - next year
  - will try my best
  replies:
  - piece: next year
    note: Then it is only a plan. Since when does the step run?
  - piece: will try my best
    note: Nobody can see that. What do you do?
  reference_answer: True, of middle size, and with a step that runs.
  difficulty: 2
- key: real-weakness-solve-3
  concept: real-weakness
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: '"What is your weakness?" One line is praise in disguise. Find it, and put a real weakness in its place.'
  lines:
  - I have too many good ideas for one person.
  - Since January, I say one sentence first, and then I wait.
  - If somebody asks, I tell the rest.
  - My last talk took ten minutes, and not thirty.
  wrong: 0
  fix: When I explain something, I talk for too long.
  decoys:
  - People say that I am almost too reliable.
  - To be honest, I cannot think of one.
  replies:
  - piece: People say that I am almost too reliable.
    note: This is praise in disguise again. What do you do too much of in the next line?
  - piece: To be honest, I cannot think of one.
    note: But the next line has a step. What is it for?
  reference_answer: Now the step in the next line has something to work against.
  difficulty: 2
- key: questions-for-them-do-1
  concept: questions-for-them
  kind: check
  dimension: application
  format: sort
  prompt: Do you ask them, or can you look it up before?
  groups:
    Ask them:
    - What would a good first month look like for you?
    - What is the team working on this week?
    Look it up:
    - What does your company sell?
    - In which cities do you have offices?
  replies:
  - piece: What would a good first month look like for you?
    note: Only a person can tell you that, and it helps you to decide.
  - piece: What is the team working on this week?
    note: Only a person can tell you that, and it helps you to decide.
  - piece: What does your company sell?
    note: This is on the web page.
  - piece: In which cities do you have offices?
    note: This is on the web page.
  reference_answer: The web page has the last two. Only a person can tell you the first two.
  difficulty: 2
- key: questions-for-them-do-2
  concept: questions-for-them
  kind: check
  dimension: application
  format: order
  prompt: Put the end of the interview in order. Each line answers the one before it.
  items:
  - '"Do you have any questions for us?"'
  - '"Yes. Who would I learn from in the first weeks?"'
  - '"From Rosa. The two of you would share a desk."'
  - '"And what does Rosa do first when somebody is new?"'
  - '"Rosa lets them test our app for a day."'
  reference_answer: The second question is a follow-up. It only makes sense after the name.
  difficulty: 2
- key: questions-for-them-solve-3
  concept: questions-for-them
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: 'The web page says: "We are 40 people, and we make apps for dentists." One of your questions is already
    answered there. Find it, and put a better one in its place.'
  lines:
  - What is the hardest part of this job?
  - For whom do you make your apps?
  - Who would help me in the first weeks?
  - When will I hear from you?
  wrong: 1
  fix: How do you find out what dentists need?
  decoys:
  - How many people work here at the moment?
  - Is it true that dentists earn a lot?
  replies:
  - piece: How many people work here at the moment?
    note: 'The web page says it: 40.'
  - piece: Is it true that dentists earn a lot?
    note: This does not help you to decide about this job.
  reference_answer: Your new question begins where the web page ends.
  difficulty: 2
- key: real-weakness-distinguish-1
  concept: real-weakness
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: You would like to write texts for a web page. Is the weakness of middle size, or is it the heart of this
    job?
  groups:
    Middle size:
    - I am slow when I have to make a table
    - I find it hard to say no to extra work
    The heart of this job:
    - Nearly every sentence of mine has mistakes in it
    - I do not like to write, so I put it off
  replies:
  - piece: I am slow when I have to make a table
    note: It can matter at work, but the job is about writing.
  - piece: I find it hard to say no to extra work
    note: It can matter at work, but the job is about writing.
  - piece: Nearly every sentence of mine has mistakes in it
    note: Writing is what you would do all day.
  - piece: I do not like to write, so I put it off
    note: Writing is what you would do all day.
  reference_answer: Ask what you would do all day in this job. The weakness should not be about that.
  difficulty: 3
- key: real-weakness-transfer-1
  concept: real-weakness
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: choice
  prompt: You move in with two others. They ask, "Is there anything about you that we should know?" What fits this
    lesson?
  options:
  - text: '"I forget the dishes, so an alarm now rings at nine each evening."'
    correct: true
  - text: '"I am almost too tidy. I do hope that you can live with that."'
    note: This is praise in disguise.
  - text: '"I forget the dishes. But then, nobody is perfect, as you know."'
    note: It is true. But which step do you take?
  - text: '"No, there is nothing. I am a very easy person to live with."'
    note: They will find out soon. A weakness with a step is easier to trust.
  reference_answer: True, of middle size, and the alarm already rings.
  difficulty: 3
- key: questions-for-them-distinguish-1
  concept: questions-for-them
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: 'The interviewer says: "In the first month, you would mostly test our app." Is it a follow-up question,
    or a new topic?'
  groups:
    Follow-up:
    - What do testers look at first?
    - Who reads the faults that I find?
    New topic:
    - How did you come to this company?
    - When will I hear from you?
  replies:
  - piece: What do testers look at first?
    note: It takes up "test our app".
  - piece: Who reads the faults that I find?
    note: It takes up "test our app".
  - piece: How did you come to this company?
    note: A good question, but it does not take up the answer.
  - piece: When will I hear from you?
    note: A good question, but it does not take up the answer.
  reference_answer: Both kinds are fine. But only a follow-up shows that you have listened.
  difficulty: 3
- key: questions-for-them-transfer-1
  concept: questions-for-them
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: choice
  prompt: You look at a room in a shared flat. The ad names the size and the rent. What do you ask the people who
    live there?
  options:
  - text: '"How do you decide who cleans what?"'
    correct: true
  - text: '"How big is it, and what is the rent?"'
    note: This is in the ad.
  - text: '"Nothing, thanks. I am sure it is fine."'
    note: Then you find out after you have moved in. What do you need to know?
  - text: '"Am I the nicest one you met today?"'
    note: They cannot tell you yet, and it does not help you to decide.
  reference_answer: The ad does not say it, and it helps you to decide.
  difficulty: 3
---

## Which knot do you check twice? {#real-weakness}
<!-- locator: Idea 1 -->
<!-- concept: real-weakness -->
<!-- level: beginner -->

"What is your weakness?" Marek's first try:

"I work too fast for most people."

That is praise in disguise, as in lesson 18. Second try:

"I begin big tasks too late, because I do not know where to start. Since September, I write down one small first step on the day I get a task. My last two reports were ready three days early."

**A real weakness** means: it is true, it is of middle size, and you already do something against it.

Middle size: it matters at work, but it is not the heart of this job.

It is like climbing with a partner. You say which knot you always check twice. That makes you easier to trust.

<!-- level: intermediate -->

Three checks:

1. **True:** somebody who knows you would nod.
2. **Middle size:** it matters at work, but it is not the heart of this job. A driver should not say "I hate driving".
3. **A step that already runs:** since when, and what is better now? "I want to work on it" is only a plan.

One weakness is enough.

Where the climbing stops: your partner must know everything about the rope. Here, you choose. Your health and your family stay private.

**Now on paper.** Write one sentence for the weakness, and one for your step. Then make the three checks.

<!-- level: advanced -->

How do you find a weakness that is true? Think of a remark that you have heard twice, from two people.

The step does not have to be perfect: "I still begin too late sometimes, but not as often." That is easier to believe than "it is gone".

What if your weakness *is* the heart of the job? Take a baker who cannot get up early. Then ask yourself first whether this job is right for you.

One textbook advises never to end on the weakness. Our order does that too: the last thing they hear is your step.

You are asked for a second one? Have one ready, also with a step.


## It is your turn {#questions-for-them}
<!-- locator: Idea 2 -->
<!-- concept: questions-for-them -->
<!-- level: beginner -->

"Do you have any questions for us?" Marek's first try:

"No, thank you. It is all clear."

Now a chance is gone. Second try:

"Yes. Who would show me the work in the first weeks?" "That would be Tomas." "And what does Tomas find important when somebody is new?"

No web page can tell Marek that. The second question grew out of the answer. It is a **follow-up question**.

**Questions for the interviewer** means: ask what you need to know for your own decision, and what no web page can tell you.

It is like looking at a flat. The size is in the ad. You ask how loud it is at night.

<!-- level: intermediate -->

Prepare three questions that help you to decide:

1. **The work:** "What is hard about this job in the first month?"
2. **The people:** "Who would I learn from?"
3. **What comes next:** "When will I hear from you?"

Look at their web page before. What it says, you need not ask.

Listen to the answer, and then ask one follow-up question about it.

Do not ask "Was I good?" They cannot tell you yet.

Where the flat stops: a flat does not look back at you. Here, your questions also show how you think.

Job offers and pay are a topic of their own: the last link below is a place to begin.

<!-- level: advanced -->

In three studies from 2017, people talked with each other. Those who asked more questions were liked better, above all if they asked follow-up questions. But these were chats and speed dates, not job interviews.

The advice is not always the same. The UK career service suggests asking what a typical day is like. A Canadian textbook says that this can sound as if you did not understand the job. A way between the two: first say what you know. "I read that I would answer emails. How much of the day is that?"

You decide too. "What do you like less about working here?" is a fair question, if you ask it kindly.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [How to answer common interview questions](https://nationalcareers.service.gov.uk/careers-advice/top-10-interview-questions), UK National Careers Service (Open Government Licence 3.0): be honest about a weakness, and which questions you could ask.
- [Job interviews](https://pressbooks.library.torontomu.ca/cmn279/chapter/10-3-job-interviews-and-follow-up-messages/), in Communication at Work by Jordan Smith (CC BY 4.0): a weakness that you work on, and why it looks bad to ask nothing.
- [It doesn't hurt to ask](https://pubmed.ncbi.nlm.nih.gov/28447835/), Huang and others, 2017: what questions do in a conversation (summary, with a correction from 2025 that left the results as they were).
- [Negotiate an offer](https://careerservices.fas.harvard.edu/channels/negotiate-an-offer/), career service of Harvard University: a place to begin when you have an offer and want to talk about pay.
