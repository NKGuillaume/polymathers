---
slug: goals-and-strengths
title: Goals and strengths
objectives:
- Talk about your goals without a title, and without a promise that you cannot keep
- Name a strength, and prove it with one real moment
concepts:
- honest-career-goals
- strengths-with-proof
exercises:
- key: honest-career-goals-recall-1
  concept: honest-career-goals
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: A goal names a direction. What does it say, in place of a job title?
  typed: true
  text: What you want to get {{better}} at, or want to {{learn}}.
  decoys:
  - louder
  - own
  accept:
  - - Better
    - Good
    - Stronger
    - good
    - stronger
  - - Be able to do
    - Learn
    - Practice
    - Practise
    - be able to do
    - practice
    - practise
  reference_answer: '"I want to get really good at testing" says more than "manager by 30".'
  difficulty: 1
- key: honest-career-goals-recall-2
  concept: honest-career-goals
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: Nobody knows what will be in five years. What do you do with the part that you do not know?
  typed: true
  text: I {{say}} it openly, in one {{sentence}}, next to my direction.
  decoys:
  - hide
  - hour
  accept:
  - - Admit
    - Mention
    - Name
    - Say
    - Tell
    - admit
    - mention
    - name
    - tell
  - - Line
    - Sentence
    - line
  reference_answer: '"Whether I will lead a team one day, I do not know yet."'
  difficulty: 1
- key: honest-career-goals-apply-1
  concept: honest-career-goals
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: '"Where do you see yourself in five years?" The job is at the help desk of a hospital. Which answer fits
    this lesson?'
  options:
  - text: '"I want to get good at explaining. Here, I could practise it every day."'
    correct: true
  - text: '"As the head of this hospital, with a big office up on the top floor."'
    note: This is a title. What do you want to get better at?
  - text: '"That is hard to say. Nobody can know what will be in five years'' time."'
    note: That is true, but it is not a direction. What would you like to learn?
  - text: '"Here at this desk. I promise you that I will never want to leave it."'
    note: Nobody can know that. And what would you like to learn?
  reference_answer: A direction, and the reason why this job is a step towards it.
  difficulty: 2
- key: strengths-with-proof-recall-1
  concept: strengths-with-proof
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: '"I am organized, reliable, and good with people." What is wrong with this answer?'
  typed: true
  text: These are only {{claims}}. What is missing is one real {{moment}}.
  decoys:
  - secrets
  - friend
  accept:
  - - Assertions
    - Claims
    - Statements
    - Words
    - assertions
    - statements
    - words
  - - Event
    - Example
    - Moment
    - Situation
    - Story
    - event
    - example
    - situation
    - story
  reference_answer: Priya's list of dates, and nobody in the wrong room.
  difficulty: 1
- key: strengths-with-proof-recall-2
  concept: strengths-with-proof
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: You have named a strength and told a moment. What do you say last?
  typed: true
  text: How the strength could {{help}} in this {{job}}.
  decoys:
  - hurt
  - song
  accept:
  - - Be of use
    - Be useful
    - Help
    - be of use
    - be useful
  - - Company
    - Job
    - Position
    - Role
    - Team
    - Work
    - company
    - position
    - role
    - team
    - work
  reference_answer: '"You plan 20 visits a week, so that could help you."'
  difficulty: 1
- key: strengths-with-proof-apply-1
  concept: strengths-with-proof
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A travel office needs somebody who finds mistakes in bookings. "What is your strength?" Which answer fits
    this lesson?
  options:
  - text: '"I spot mistakes. In our club''s calendar, I found 14 wrong dates."'
    correct: true
  - text: '"I am careful, exact and reliable, and I always finish what I start."'
    note: Four claims. Which moment shows one of them?
  - text: '"I swim well. In June I swam all the way across our lake in an hour."'
    note: There is proof. But how does it help in this job?
  - text: '"I spot every mistake. My friends say that nobody does it better."'
    note: Nobody can prove "every". What did you find, and where?
  reference_answer: One strength that the job needs, and one real moment.
  difficulty: 2
- key: strengths-with-proof-connect-1
  concept: strengths-with-proof
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: Which answer proves a strength, and also names a goal as a direction?
  options:
  - text: '"I explain well: 12 people use my guide. I want to learn to teach groups."'
    correct: true
  - text: '"I explain well, as all my friends say. I want to learn to teach groups."'
    note: The goal is a direction. But which moment proves the strength?
  - text: '"I explain well: 12 people use my guide. In five years, I am the boss."'
    note: The strength has proof. But "boss" is only a title.
  - text: '"I explain well, as all my friends say. In five years, I am the boss."'
    note: There is no proof, and "boss" is only a title.
  reference_answer: Twelve people use the guide, and "teach groups" is something to get better at.
  difficulty: 3
- key: honest-career-goals-do-1
  concept: honest-career-goals
  kind: check
  dimension: application
  format: sort
  prompt: Is it a direction, or only a title?
  groups:
    A direction:
    - I want to learn how to plan big databases
    - I want to speak to groups without notes
    Only a title:
    - I want to be a manager by 30
    - I want to have "senior" on my card
  replies:
  - piece: I want to learn how to plan big databases
    note: This is something to get better at.
  - piece: I want to speak to groups without notes
    note: This is something to get better at.
  - piece: I want to be a manager by 30
    note: What would you like to be able to do by then?
  - piece: I want to have "senior" on my card
    note: What would you like to be able to do by then?
  reference_answer: 'Ask: what does the person want to be able to do?'
  difficulty: 2
- key: honest-career-goals-do-2
  concept: honest-career-goals
  kind: check
  dimension: application
  format: order
  prompt: 'Use this order: direction, what you have done so far, this job, what is open.'
  items:
  - I want to get good at making maps for phones.
  - So far, I have made one with all the benches in our park.
  - Your team makes maps for hikers, so I could learn it here.
  - Whether I will do it all my life, I do not know yet.
  reference_answer: The last line is honest, and it does not take the direction away.
  difficulty: 2
- key: honest-career-goals-solve-3
  concept: honest-career-goals
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: '"Where do you see yourself in five years?" The job: the front desk of an animal clinic. One line is only
    a title. Find it and fix it.'
  lines:
  - In five years, I will be the head of this clinic.
  - At our sports club, I already plan ten matches a week.
  - You see 40 animals a day, so I could learn a lot here.
  - I do not know yet whether I will lead a team one day.
  wrong: 0
  fix: I want to get good at planning a busy day.
  decoys:
  - I would like to be happy, and successful too.
  - I have never really thought about that.
  replies:
  - piece: I would like to be happy, and successful too.
    note: That is true for everybody. What do you want to get better at?
  - piece: I have never really thought about that.
    note: But the next line shows a direction. Which one?
  reference_answer: 'Now the ten matches fit: they are what you have done for it so far.'
  difficulty: 2
- key: strengths-with-proof-do-1
  concept: strengths-with-proof
  kind: check
  dimension: application
  format: sort
  prompt: Is there a real moment that proves the strength?
  groups:
    With proof:
    - 'I stay calm: in a fire alarm, I led 30 guests out'
    - 'I learn fast: after three days, I gave my first tour'
    Without proof:
    - I have a very good memory, as people often tell me
    - I was simply born to solve problems
  replies:
  - piece: 'I stay calm: in a fire alarm, I led 30 guests out'
    note: This happened, and 30 people saw it.
  - piece: 'I learn fast: after three days, I gave my first tour'
    note: This happened, and other people saw it.
  - piece: I have a very good memory, as people often tell me
    note: This is praise from others. What did you remember, and when?
  - piece: I was simply born to solve problems
    note: This is a claim. Which problem did you solve?
  reference_answer: 'Ask: did something happen that somebody else could have seen?'
  difficulty: 2
- key: strengths-with-proof-do-2
  concept: strengths-with-proof
  kind: check
  dimension: application
  format: blanks
  prompt: 'The job: the front desk of a hotel. Complete the answer: strength, moment, help.'
  text: I {{listen well}}. On our club's phone, I {{let a caller finish, and heard the real problem}}. That could
    help you {{when guests are upset}}.
  decoys:
  - am the best listener of all
  - have many friends
  replies:
  - piece: am the best listener of all
    note: Nobody can prove "the best". Name the strength in simple words.
  - piece: have many friends
    note: This may be true, but what does it show about listening?
  reference_answer: One strength, one moment, and how it helps at this desk.
  difficulty: 2
- key: strengths-with-proof-solve-3
  concept: strengths-with-proof
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: '"What are your strengths?" One line has claims where the proof should be. Find it and fix it.'
  lines:
  - One of my strengths is that I finish what I begin.
  - I am also punctual, friendly and strong.
  - It took three weeks, and now each box is found at once.
  - You have a cellar full of boxes, so that could help you.
  wrong: 1
  fix: In May, I put labels on 400 boxes at our theatre.
  decoys:
  - Everybody knows that they can count on me.
  - There is nobody who is more reliable than I am.
  replies:
  - piece: Everybody knows that they can count on me.
    note: This is still a claim. And what took three weeks?
  - piece: There is nobody who is more reliable than I am.
    note: Nobody can prove that. And what took three weeks?
  reference_answer: Now we know what took three weeks, and the strength has its proof.
  difficulty: 2
- key: honest-career-goals-distinguish-1
  concept: honest-career-goals
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Both kinds leave something open. Is there still a direction, or is there none?
  groups:
    A direction, and something open:
    - I want to teach, but I do not know yet at which school
    - I want to build robots, large ones or small ones
    No direction:
    - I take things as they come, and then I will see
    - I am open to everything, just tell me what you need
  replies:
  - piece: I want to teach, but I do not know yet at which school
    note: We know what the person wants to do.
  - piece: I want to build robots, large ones or small ones
    note: We know what the person wants to do.
  - piece: I take things as they come, and then I will see
    note: What would this person like to learn? We do not know.
  - piece: I am open to everything, just tell me what you need
    note: What would this person like to learn? We do not know.
  reference_answer: Something may stay open, as long as we hear in which direction you want to go.
  difficulty: 3
- key: honest-career-goals-transfer-1
  concept: honest-career-goals
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: choice
  prompt: You begin to learn the guitar. The teacher asks for your goal. Which answer fits this lesson?
  options:
  - text: '"I want to play along with friends. Which songs, I do not know yet."'
    correct: true
  - text: '"I want to be a famous star in five years, and play in the biggest hall."'
    note: This is like a title. What do you want to be able to do?
  - text: '"I have no goal. I will just see what happens, and then we can go on."'
    note: Now the teacher does not know where to begin. What would you like to play?
  - text: '"On the third of May at noon, I will be able to play exactly 52 songs."'
    note: Nobody can know that. A direction is enough.
  reference_answer: A direction, and in one sentence what is still open.
  difficulty: 3
- key: strengths-with-proof-distinguish-1
  concept: strengths-with-proof
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: You say, "I stay calm when things go wrong." Does the moment prove this strength, or another one?
  groups:
    Proves that I stay calm:
    - The power went out, and I went to get candles
    - A guest fell, and I asked one person to call for help
    Proves another strength:
    - I learned 300 words of Italian in a month
    - I drew the poster for our concert in one evening
  replies:
  - piece: The power went out, and I went to get candles
    note: Something went wrong, and you did the next useful thing.
  - piece: A guest fell, and I asked one person to call for help
    note: Something went wrong, and you did the next useful thing.
  - piece: I learned 300 words of Italian in a month
    note: Nothing went wrong here. It shows that you can learn.
  - piece: I drew the poster for our concert in one evening
    note: Nothing went wrong here. It shows that you can draw, and work fast.
  reference_answer: A good moment is not enough. It has to show the strength that you have named.
  difficulty: 3
- key: strengths-with-proof-transfer-1
  concept: strengths-with-proof
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: choice
  prompt: You sell your old bike. Which sentence shows a strength of the bike with proof?
  options:
  - text: '"The brakes are good. In May I rode it down the steep hill every day."'
    correct: true
  - text: '"The brakes are really great. Believe me, you are going to love this bike."'
    note: This is only a claim. What could the buyer check?
  - text: '"It is blue, it has a bell, and I have had it for just over three years."'
    note: These are facts. But which strength do they show?
  - text: '"It is the best bike in the whole town, and all of my friends say so too."'
    note: Nobody can prove "the best".
  reference_answer: One strength, and a moment that shows it.
  difficulty: 3
---

## A direction, not a title {#honest-career-goals}
<!-- locator: Idea 1 -->
<!-- concept: honest-career-goals -->
<!-- level: beginner -->

"Where do you see yourself in five years?" Priya's first try:

"In your chair!"

That may be funny. But what does Priya want to learn? Second try:

"I want to get really good at testing. I have tested two apps for a course, and I liked it. Your team tests every day, so I can learn it here. Whether I will lead a team one day, I do not know yet."

**An honest goal** says what you want to get better at, why this job is a step towards it, and what you do not know yet.

It is like a map on a hike. You know that you walk north, but not at what minute you will arrive.

<!-- level: intermediate -->

Four parts:

1. **Direction:** something that you want to get better at. "Manager by 30" is only a title.
2. **So far:** one thing that you have already done for it.
3. **This job:** why it is a step in that direction.
4. **Open:** what you do not know yet, in one sentence.

"I do not know" alone is not an answer. Then ask yourself something smaller: what would I like to be able to do in one year?

Do not promise what you cannot know, such as "I will stay for ever".

Where the map stops: some jobs do need a fixed plan with dates. A pilot needs a license first, for example.

<!-- level: advanced -->

Why do they ask? One textbook says that employers hope for two things: that you will stay for a while, and that you want to grow. You can say both without a promise: "I would like to stay as long as I can learn here."

Do your plans lead somewhere else soon? Do not say the opposite of what is true. Ask yourself first whether this job fits your plans.

Has your goal changed? That makes it easier to believe: "A year ago, I wanted to make games. Then I noticed that I liked finding the faults more."

Do not invent a goal to please them. The next question may be: "What have you done for it so far?"


## One spoon of soup {#strengths-with-proof}
<!-- locator: Idea 2 -->
<!-- concept: strengths-with-proof -->
<!-- level: beginner -->

"What are your strengths?" Priya's first try:

"I am organized, reliable, and good with people."

Three claims, and no proof. Second try:

"I keep things in order. Last term, our course changed rooms four times. I kept one list with all the dates, and nobody went to the wrong room. You plan 20 visits a week, so that could help you."

**A strength with proof** means: name one strength, show it with one real moment, and say how it helps in this job.

It is like a cook who does not say "my soup is good", but gives you a spoon.

<!-- level: intermediate -->

Three parts:

1. **Strength:** one that this job needs. Look into the job post.
2. **Proof:** one real moment from your story bank, in two or three sentences.
3. **Help:** "That could help you, because ..."

How do you find your strengths? Think of what people ask you to help with.

Two strengths with proof are better than six without. That is our advice.

Leave out "always" and "the best". Nobody can prove them. "I am good at this, and here is a moment" is enough.

Where the spoon stops: every spoon comes from the same soup. One good moment does not show how you are every day. So keep a second moment ready.

<!-- level: advanced -->

Do we know our own strengths? A paper from 2014 put 22 large reviews together. They compared what people thought of their skills with tests, grades or the view of their boss. The two went together only in part. They fitted better when people judged something specific.

So say "I find mistakes in tables", and not "I am clever". It is easier to prove, and more likely to be true.

You are asked for three strengths? Name three, and prove the first: "I could tell you a moment for the others too."

Is it hard to praise yourself? Then tell only what happened: "I kept one list, and nobody went to the wrong room."


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [How to answer common interview questions](https://nationalcareers.service.gov.uk/careers-advice/top-10-interview-questions), UK National Careers Service (Open Government Licence 3.0): strengths that fit the job, with two or three examples.
- [Job interviews](https://pressbooks.library.torontomu.ca/cmn279/chapter/10-3-job-interviews-and-follow-up-messages/), in Communication at Work by Jordan Smith (CC BY 4.0): what employers hope to hear when they ask about the next five years.
- [Do people have insight into their abilities?](https://pubmed.ncbi.nlm.nih.gov/26173249/), Zell and Krizan, 2014: how well people judge their own skills (summary).
