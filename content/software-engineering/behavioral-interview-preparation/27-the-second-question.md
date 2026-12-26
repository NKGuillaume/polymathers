---
slug: the-second-question
title: The second question
objectives:
- Hear which part of your story a follow-up question is about, and answer that part
- Say honestly that you do not know something, and how you would find out
concepts:
- follow-up-questions
- saying-you-dont-know
exercises:
- key: follow-up-questions-recall-1
  concept: follow-up-questions
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: '"What did you do yourself?" They ask this after your story. What does your answer look like?'
  typed: true
  text: I speak only about the {{part}} that they asked about, in two or three sentences, and then I {{stop}}.
  decoys:
  - price
  - begin again
  accept:
  - - Bit
    - Part
    - Piece
    - Point
    - bit
    - piece
    - point
  - - Am quiet
    - Am silent
    - End
    - Finish
    - Pause
    - Stop
    - Wait
    - am quiet
    - am silent
    - end
    - finish
    - pause
    - wait
  reference_answer: Teo names two things that Teo did, and stops.
  difficulty: 1
- key: follow-up-questions-recall-2
  concept: follow-up-questions
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: They ask for a number from your story, and it is gone from your head. What do you do?
  typed: true
  text: I say that I do not {{remember}} it any more. I never {{invent}} one.
  decoys:
  - like
  - measure
  accept:
  - - Have
    - Know
    - Recall
    - Remember
    - have
    - know
    - recall
  - - Fake
    - Invent
    - Make up
    - fake
    - make up
  reference_answer: '"I do not remember the number. It was about half." The story is still true.'
  difficulty: 1
- key: follow-up-questions-apply-1
  concept: follow-up-questions
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: You said, "We cut the queue at our cafe in half." They ask, "What did you do yourself?" Which answer fits
    this lesson?
  options:
  - text: '"I moved the till to the door. The short menu was Jo''s idea."'
    correct: true
  - text: '"Well, our cafe opened in 2019, and there was always a queue."'
    note: This starts the story again. They asked for one part of it.
  - text: '"As I said, the queue is only half as long now. That was us."'
    note: This is the result once more. What did *you* do?
  - text: '"Oh, we did everything together. That is how we like to work."'
    note: This hides your part, and that was the question.
  reference_answer: One thing that you did, and one fair word about Jo. Then stop.
  difficulty: 2
- key: saying-you-dont-know-recall-1
  concept: saying-you-dont-know
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: You have said, "I have not used it." Which two parts come after that?
  typed: true
  text: Something {{near}} that I do know, and my first {{step}} to find out.
  decoys:
  - expensive
  - joke
  accept:
  - - Close
    - Close to it
    - Near
    - Near it
    - Nearby
    - Related
    - Similar
    - close
    - close to it
    - near it
    - nearby
    - related
    - similar
  - - Action
    - Move
    - Step
    - action
    - move
  reference_answer: '"I know Python well. I would begin with the free book."'
  difficulty: 1
- key: saying-you-dont-know-recall-2
  concept: saying-you-dont-know
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: Why do you not just say yes, if you only know the name of a tool?
  typed: true
  text: It is not {{true}}, and the next {{question}} will show it.
  decoys:
  - cheap
  - winter
  accept:
  - - Correct
    - Honest
    - Right
    - The truth
    - 'True'
    - correct
    - honest
    - right
    - the truth
  - - Follow-up
    - Follow-up question
    - One
    - Question
    - follow-up
    - follow-up question
    - one
  reference_answer: '"What did you build with it?" Then the thread tears.'
  difficulty: 1
- key: saying-you-dont-know-apply-1
  concept: saying-you-dont-know
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: '"How would you make our search faster?" You have never done such a thing. Which answer fits this lesson?'
  options:
  - text: '"I have not done that yet. I would first measure which step is slow."'
    correct: true
  - text: '"You need more servers. That is always the reason with every search."'
    note: You do not know that. This sells a guess as a fact.
  - text: '"I do not know. That was never a topic in any course that I took."'
    note: This is honest, but it ends there. What would your first step be?
  - text: '"I have done that many times, and it was never very hard for me."'
    note: This is not true, and the next question will show it.
  reference_answer: Said plainly, and with a first step.
  difficulty: 2
- key: saying-you-dont-know-connect-1
  concept: saying-you-dont-know
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: You said that you know some SQL, a language for databases. They ask, "What did you do with it?" Which
    answer speaks about that part, and is honest about what is missing?
  options:
  - text: '"I wrote a search for our club. I have never changed data with it."'
    correct: true
  - text: '"I wrote a search for our club. All the rest I know very well too."'
    note: The first half answers the question. But "all the rest" is a bluff.
  - text: '"Our club began in 2015. I have never changed any data with SQL."'
    note: This is honest. But what did you do with it? That was the question.
  - text: '"Our club began in 2015. I can do more or less anything with SQL."'
    note: This does not answer the question, and it is a bluff.
  reference_answer: One thing that you did, and one that you have not done yet.
  difficulty: 3
- key: follow-up-questions-do-1
  concept: follow-up-questions
  kind: check
  dimension: application
  format: sort
  prompt: Which part of your story does the follow-up question ask about?
  groups:
    Situation:
    - What had led to the trouble?
    - How long had it been like that?
    Action:
    - What did you do first?
    - Why did you ask Rosa, and not Jan?
    Result:
    - How do you know that it worked?
    - What was different a month later?
  replies:
  - piece: What had led to the trouble?
    note: This asks about the time before you did something.
  - piece: How long had it been like that?
    note: This asks about the time before you did something.
  - piece: What did you do first?
    note: This asks about your steps.
  - piece: Why did you ask Rosa, and not Jan?
    note: This asks for the reason behind a step.
  - piece: How do you know that it worked?
    note: This asks about the time after your steps.
  - piece: What was different a month later?
    note: This asks about the time after your steps.
  reference_answer: Before, what you did, or after. Then you know which part to speak about.
  difficulty: 2
- key: follow-up-questions-do-2
  concept: follow-up-questions
  kind: check
  dimension: application
  format: fix
  prompt: They ask, "What did you do yourself for the reading night?" One line does not answer this. Find it and
    fix it.
  lines:
  - Our school has had a reading night since 2011.
  - The books and the tea were Mai's part.
  - I asked the readers in May, as June is full of exams.
  wrong: 0
  fix: I found six readers, and I made the plan.
  decoys:
  - As I said, 80 guests came, and all were happy.
  - We all did a little bit of everything.
  replies:
  - piece: As I said, 80 guests came, and all were happy.
    note: This is the result. They asked what you did.
  - piece: We all did a little bit of everything.
    note: This hides your part. They asked for it.
  reference_answer: The first sentence answers, the others add a detail, and then you stop.
  difficulty: 2
- key: follow-up-questions-solve-3
  concept: follow-up-questions
  kind: end_check
  stage: apply
  dimension: application
  format: order
  prompt: Put the talk in order. Each line takes up the one before it.
  items:
  - '"At our flea market, we had 40 tables and no quarrel."'
  - '"How did you avoid a quarrel about the tables?"'
  - '"I let people choose, in the order of their emails."'
  - '"And would you go by the emails again?"'
  - '"No. Next time I would draw lots. That is fairer."'
  reference_answer: 'Table, quarrel, emails: each question pulls on a word from the answer.'
  difficulty: 2
- key: saying-you-dont-know-do-1
  concept: saying-you-dont-know
  kind: check
  dimension: application
  format: sort
  prompt: You have only read the name of a tool. "Do you know it?" Is the answer honest, or a bluff?
  groups:
    Honest:
    - I know the name, but I have never used it
    - No. What do you use it for?
    A bluff:
    - Sure, I work with it all the time
    - Yes, they are all more or less the same
  replies:
  - piece: I know the name, but I have never used it
    note: This is exactly how it is.
  - piece: No. What do you use it for?
    note: This is true, and it shows that you want to know.
  - piece: Sure, I work with it all the time
    note: You have only read the name. What will you say to the next question?
  - piece: Yes, they are all more or less the same
    note: You cannot know that. You have only read the name.
  reference_answer: A bluff ends with the next question. An honest answer can go on.
  difficulty: 2
- key: saying-you-dont-know-do-2
  concept: saying-you-dont-know
  kind: check
  dimension: application
  format: order
  prompt: '"Have you ever set up a server?" Use this order: say it plainly, something near, first step, and how
    you would check it.'
  items:
  - No, I have never set up a server.
  - I have put a page on one that was already running.
  - I would begin with the guide for your system.
  - Then I would restart it, and see if the page comes back.
  reference_answer: No long apology, and the listener knows what you would do.
  difficulty: 2
- key: saying-you-dont-know-solve-3
  concept: saying-you-dont-know
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: '"Why is our page slow for people in Brazil?" You do not know. One line sells a guess as a fact. Find
    it and fix it.'
  lines:
  - It is your server, that is always the reason.
  - I would open the page from there, and time each part.
  - If it is not that, I would look at the large pictures.
  wrong: 0
  fix: I do not know. My guess is the distance.
  decoys:
  - There can be a thousand reasons for a thing like that.
  - I am so sorry, I really should have known that.
  replies:
  - piece: There can be a thousand reasons for a thing like that.
    note: This is no guess at all. Which one would you check first?
  - piece: I am so sorry, I really should have known that.
    note: An apology does not help them. What is your guess?
  reference_answer: Now the guess is called a guess, and the next line checks it.
  difficulty: 2
- key: follow-up-questions-distinguish-1
  concept: follow-up-questions
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: 'They ask: "Why did you hold the market on a Sunday?" Does the answer give the reason, or does it only
    say again what you did?'
  groups:
    Gives the reason:
    - Most of our members work on Saturdays
    - The hall costs half as much on Sundays
    Says it again:
    - Yes, it was a Sunday in the middle of May
    - We met there on Sunday, at ten in the morning
  replies:
  - piece: Most of our members work on Saturdays
    note: This says why.
  - piece: The hall costs half as much on Sundays
    note: This says why.
  - piece: Yes, it was a Sunday in the middle of May
    note: This is the day once more. Why that day?
  - piece: We met there on Sunday, at ten in the morning
    note: This is the day once more. Why that day?
  reference_answer: The word "why" asks for a reason. The day itself they already know.
  difficulty: 3
- key: follow-up-questions-transfer-1
  concept: follow-up-questions
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: choice
  prompt: You told your landlord that the heating makes a noise. The landlord asks, "Since when?" You do not remember
    the day. Which answer fits this lesson?
  options:
  - text: '"I do not know the day. It was in the week of the big storm."'
    correct: true
  - text: '"Since March 3, at noon. I remember it as if it were today."'
    note: You do not remember it. Never invent a detail.
  - text: '"It is really loud, and at night we can hardly sleep at all."'
    note: This is another part. The landlord asked since when.
  - text: '"Well, we moved in two years ago, and all was fine at first."'
    note: This starts from the beginning. The landlord asked for one thing.
  reference_answer: It answers the part that was asked for, and says honestly what is missing.
  difficulty: 3
- key: saying-you-dont-know-distinguish-1
  concept: saying-you-dont-know
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: '"How many people take the bus here each day?" You have never looked it up. Do you call your guess a guess,
    or do you sell it as a fact?'
  groups:
    Called a guess:
    - Perhaps 20,000. I would ask the bus company
    - I do not know. I would guess more in winter
    Sold as a fact:
    - It is 20,000, as everybody here knows
    - More in winter, that is quite clear
  replies:
  - piece: Perhaps 20,000. I would ask the bus company
    note: The listener knows how sure you are.
  - piece: I do not know. I would guess more in winter
    note: The listener knows how sure you are.
  - piece: It is 20,000, as everybody here knows
    note: You have never looked it up.
  - piece: More in winter, that is quite clear
    note: You have never looked it up.
  reference_answer: The number may be the same. But only one of the two is honest about how sure you are.
  difficulty: 3
- key: saying-you-dont-know-transfer-1
  concept: saying-you-dont-know
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: choice
  prompt: A tourist asks you the way to the clock museum. You have never heard of it. Which answer fits this lesson?
  options:
  - text: '"I do not know it. There is a town map at the station. I would look there."'
    correct: true
  - text: '"Go straight on, and then left. You cannot miss it, it is quite large."'
    note: You have never heard of it. Now the tourist walks the wrong way.
  - text: '"I do not know. I am so sorry, I am bad at this, and I even live here."'
    note: This is honest, but the apology does not help. What could the tourist do now?
  - text: '"There is no clock museum in this town. Somebody must have told you wrong."'
    note: You only know that you have not heard of it. That is something else.
  reference_answer: Said plainly, then something near that you do know, and a first step.
  difficulty: 3
---

## Pull on the thread {#follow-up-questions}
<!-- locator: Idea 1 -->
<!-- concept: follow-up-questions -->
<!-- level: beginner -->

In lesson 4, Teo told how a slow class page became fast. Now the interviewer asks: "And what did you do yourself?" First try:

"Well, the page was slow, and there were three of us ..."

That is the whole story again. Second try:

"I timed each step, and I added an index, a sorted list for quick searches. The others tested it on phones."

"What would you do differently today?"

"I would time it before we go online, and not after."

**A follow-up question** takes up one part of your answer. Speak about that part, in two or three sentences. Then stop.

It is like somebody pulling on a loose thread. If the story is true, it holds.

<!-- level: intermediate -->

First hear which part they mean:

- **Situation:** "What had led to it?"
- **Action:** "What did you do first?" or "Why?"
- **Result:** "How do you know that it worked?"
- **Looking back:** "What would you do differently?"

Then answer in your first sentence, add one reason or one detail, and stop.

You need time? "May I think for a moment?" is a good sentence. Then think. Nobody expects you to talk while you do it.

Where the thread stops: you may have forgotten a detail, and the story is still true. So say it: "I do not remember the number. It was about half." Never invent one.

<!-- level: advanced -->

Is a follow-up question a sign that your answer was bad? Not by itself. The guide of the US personnel office tells interviewers that they may prepare such questions, to make an answer clearer or to hear enough.

You can prepare too. For each of your stories, answer three questions aloud:

1. What did you do yourself?
2. Why did you do it that way?
3. What would you do differently?

"Nothing, it was perfect" is a weak answer to the third one. One small thing is enough.

You did not understand the question? Ask them to say it again, or in another way. That is better than a good answer to a question that nobody asked.


## I do not know, but {#saying-you-dont-know}
<!-- locator: Idea 2 -->
<!-- concept: saying-you-dont-know -->
<!-- level: beginner -->

"Have you worked with Rust?" Rust is a programming language. Tunde has only heard of it. First try:

"Yes, sure."

"Great! What did you build with it?"

Now the thread has torn. Second try:

"No, I have not used Rust. I know Python well, and a little C. I would begin with the free Rust book, and write one small tool in the first week."

**Saying that you do not know** has three parts: say it plainly, name something near it that you do know, and name your first step.

It is like a fork in the path that you do not know. You say so, and take out the map.

<!-- level: intermediate -->

The three parts:

1. **Plainly:** "I have not used it." One sentence, and no long apology.
2. **Something near:** "I know Python well." Only if it is true.
3. **First step:** "I would begin with the free book."

They ask *why* something happens, and you do not know? Then call your guess a guess, and say how you would check it: "I do not know. My guess is the network. I would try it with a cable first."

Is there a word in the question that you do not know? Ask: "What do you mean by that?"

Where the path stops: on a hike, you can look at the map. Here, you often can only say how you would look.

<!-- level: advanced -->

Some people claim too much without wanting to lie. In a study from 2015, people were asked about terms, and some of these were made up. Those who thought that they knew a lot about a field claimed more often to know made-up ones. A warning did not change this.

So test yourself: could I explain it in two sentences? If not, say "I have only heard of it".

You know half of it? Then say which half: "I can read SQL, but I have never written a long query."

Is it in the job ad, and you do not know it? Then do not wait for the question. Read about it before, and say how far you are.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Structured interviews: a practical guide (PDF)](https://www.opm.gov/policy-data-oversight/assessment-and-selection/structured-interviews/guide.pdf), US Office of Personnel Management: a table with follow-up questions that interviewers may prepare.
- [Interview tips](https://nationalcareers.service.gov.uk/careers-advice/interview-advice), UK National Careers Service (Open Government Licence 3.0): you may ask them to repeat or explain a question, and take time to choose an example.
- [When knowledge knows no bounds](https://pubmed.ncbi.nlm.nih.gov/26174782/), Atir and others, 2015: why people claim to know things that do not exist (summary).
