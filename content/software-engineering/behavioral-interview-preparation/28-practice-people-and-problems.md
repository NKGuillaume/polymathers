---
slug: practice-people-and-problems
title: 'Practice: people and problems'
objectives:
- Hear how many parts a question has, and check your own answer against them
- Answer a "what would you do" question although it has never happened to you
concepts:
- reading-the-question
- what-would-you-do
exercises:
- key: reading-the-question-recall-1
  concept: reading-the-question
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: What do you do with a question before you begin to answer?
  typed: true
  text: I {{count}} its {{parts}}, so that none of them stays without an answer.
  decoys:
  - paint
  - friends
  accept:
  - - Count
  - - Parts
    - Pieces
    - Points
    - Questions
    - pieces
    - points
    - questions
  reference_answer: '"Tell me about a time you disagreed, and what you learned." That is two.'
  difficulty: 1
- key: reading-the-question-recall-2
  concept: reading-the-question
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: You check your own answer at the end. The first check is whether every part has an answer. What are the
    other three?
  typed: true
  text: Was it one real {{moment}}? Is there a {{step}} that I took? Is there a {{result}}?
  decoys:
  - price
  - song
  accept:
  - - Event
    - Moment
    - Occasion
    - Situation
    - Story
    - Time
    - event
    - occasion
    - situation
    - story
    - time
  - - Action
    - Part
    - Step
    - action
    - part
  - - An ending
    - Change
    - Ending
    - Outcome
    - Result
    - an ending
    - change
    - ending
    - outcome
  reference_answer: One real moment, your own step, and a result.
  difficulty: 1
- key: reading-the-question-apply-1
  concept: reading-the-question
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: '"Tell me about a time you taught somebody something, and what you would change today." Which answer has
    both parts?'
  options:
  - text: '"I showed Ali how to use the saw. Today I would let Ali try it sooner."'
    correct: true
  - text: '"I showed Ali how to use the saw. After an hour, Ali could do it alone."'
    note: This is a real moment with a result. But what would you change today?
  - text: '"I taught Ali the saw, Leo the drill, and in the end Mai came as well."'
    note: This gives three answers to the first part, and none to the second.
  - text: '"I would always let people try things sooner. That is how one learns."'
    note: This is only the second part. When did you teach somebody?
  reference_answer: One moment for the first part, and one change for the second.
  difficulty: 2
- key: what-would-you-do-recall-1
  concept: what-would-you-do
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: '"What would you do if ...?" One important fact is missing. What does your answer look like?'
  typed: true
  text: I {{ask}} for that fact. Then I name my first {{step}}, and I say {{why}}.
  decoys:
  - sing
  - last
  accept:
  - - Ask
  - - Action
    - Move
    - Step
    - action
    - move
  - - My reason
    - The reason
    - Why
    - my reason
    - the reason
  reference_answer: '"Do they have to work together this week? Then I would first speak to each of them alone, because
    ..."'
  difficulty: 1
- key: what-would-you-do-recall-2
  concept: what-would-you-do
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: In one answer you tell a plan and a memory. With which words does the listener hear which is which?
  typed: true
  text: For the plan I say "I {{would}}", and for the memory I say "I {{did}}".
  decoys:
  - should
  - hope
  accept:
  - - Would
  - - Did
    - Have done
    - have done
  reference_answer: '"I would speak to each of them alone." "In our choir, I did that."'
  difficulty: 1
- key: what-would-you-do-apply-1
  concept: what-would-you-do
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: '"What would you do if you found a fault in the work of a colleague who is away?" It has never happened
    to you. Which answer fits this lesson?'
  options:
  - text: '"Do users see it yet? Then I would tell the lead now, as it hurts them."'
    correct: true
  - text: '"I would write, call, look, test, wait, ask around, and write once more."'
    note: This is a list. Which is your first step, and why?
  - text: '"That happened to me last year. I repaired it in one night, all alone."'
    note: It has never happened to you. Never turn a plan into a memory.
  - text: '"I would do the right thing, of course. One has to be a good colleague."'
    note: What is the right thing here? Name your first step.
  reference_answer: One question, one first step, and a reason.
  difficulty: 2
- key: what-would-you-do-connect-1
  concept: what-would-you-do
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: '"What would you do if a guest shouted at you, and has that ever happened to you?" It has. Which answer
    has both parts, and also a reason?'
  options:
  - text: '"I would listen, to find the cause. In May I did: it was a wrong bill."'
    correct: true
  - text: '"I would listen first, to find the cause. I think that is the best way."'
    note: The plan has a reason. But has it ever happened to you?
  - text: '"Yes, in May. It was about a wrong bill, and I did not like it at all."'
    note: This is the second part. What would you do, and why?
  - text: '"I would stay friendly. Yes, it has happened to me, and more than once."'
    note: Both parts are there in a few words. But why this step?
  reference_answer: A plan with "I would" and a reason, and a memory with "I did".
  difficulty: 3
- key: reading-the-question-do-1
  concept: reading-the-question
  kind: check
  dimension: application
  format: sort
  prompt: How many parts does the question have?
  groups:
    One part:
    - Tell me about a time you had to say no
    - Describe a day when nothing went to plan
    Two parts:
    - When were you wrong, and how did you notice?
    - Name a hard task, and tell us who helped you
  replies:
  - piece: Tell me about a time you had to say no
    note: They want one thing, a moment.
  - piece: Describe a day when nothing went to plan
    note: They want one thing, a moment.
  - piece: When were you wrong, and how did you notice?
    note: The moment, and how you noticed it.
  - piece: Name a hard task, and tell us who helped you
    note: The task, and the person.
  reference_answer: The word "and" brings the second part here.
  difficulty: 2
- key: reading-the-question-do-2
  concept: reading-the-question
  kind: check
  dimension: application
  format: sort
  prompt: '"Tell me about a time you helped a teammate with something new." Does the line answer this, or is it
    a near miss?'
  groups:
    Answers it:
    - Ravi had never used a drill, so we did one hole together
    - It was Mai's first day at the till, so I stood beside it
    A near miss:
    - A teammate showed me how to use a drill
    - I always like to help people who are new
  replies:
  - piece: Ravi had never used a drill, so we did one hole together
    note: A teammate, something new, and you helped.
  - piece: It was Mai's first day at the till, so I stood beside it
    note: A teammate, something new, and you helped.
  - piece: A teammate showed me how to use a drill
    note: Here the teammate helped you.
  - piece: I always like to help people who are new
    note: This is a habit, and not one moment.
  reference_answer: A teammate, something new, one moment, and *you* helped. All four have to be there.
  difficulty: 2
- key: reading-the-question-solve-3
  concept: reading-the-question
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: '"Tell me about a time you led something, and what you would change today." One part has no answer yet.
    Find the line that is in its place and fix it.'
  lines:
  - In April, I led a clean-up day at our river.
  - I gave each group one part of the bank.
  - In three hours, we filled 30 bags.
  - The weather was good, and so was the mood.
  wrong: 3
  fix: Today I would bring gloves for everybody.
  decoys:
  - I still like to go to that river very much.
  - I led it, as nobody else had the time.
  replies:
  - piece: I still like to go to that river very much.
    note: That is nice. But what would you change?
  - piece: I led it, as nobody else had the time.
    note: This tells why you led it. What would you change?
  reference_answer: Now the second part has its answer too.
  difficulty: 2
- key: what-would-you-do-do-1
  concept: what-would-you-do
  kind: check
  dimension: application
  format: sort
  prompt: '"What would you do if half of your team were ill tomorrow?" Which part of the answer is it?'
  groups:
    Ask:
    - What has to be ready tomorrow?
    - Could we move the demo?
    First step and why:
    - I would cut the list, as time is short
    - I would call the guests, as they leave early
    Something near:
    - In March, two of us were ill at a fair
    - At camp, I once had to cook alone for 30
  replies:
  - piece: What has to be ready tomorrow?
    note: You ask for a fact that could change your step.
  - piece: Could we move the demo?
    note: You ask for a fact that could change your step.
  - piece: I would cut the list, as time is short
    note: '"I would" is a plan, and "as" brings the reason.'
  - piece: I would call the guests, as they leave early
    note: '"I would" is a plan, and "as" brings the reason.'
  - piece: In March, two of us were ill at a fair
    note: This has really happened.
  - piece: At camp, I once had to cook alone for 30
    note: This has really happened.
  reference_answer: A question, a plan with "I would", or a memory.
  difficulty: 2
- key: what-would-you-do-do-2
  concept: what-would-you-do
  kind: check
  dimension: application
  format: order
  prompt: '"What would you do if somebody kept missing your meetings?" Use the order of this lesson: ask, first
    step, why, something near.'
  items:
  - May I ask, is that new, or has it always been so?
  - If it is new, I would talk to them alone.
  - With others there, they might not say what is wrong.
  - 'I did that once in our band: the bus times had changed.'
  reference_answer: The last line is a memory, and it says "I did".
  difficulty: 2
- key: what-would-you-do-solve-3
  concept: what-would-you-do
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: '"What would you do if you could not finish by Friday?" One line is not a good first step. Find it and
    fix it.'
  lines:
  - Is there one part that they need on Friday?
  - I would say nothing, and work through the night.
  - Then they could still change their own plans.
  - I once did that with a poster for our film club.
  wrong: 1
  fix: I would do that part first, and tell them today.
  decoys:
  - I would never be late, so I need no plan for it.
  - I would hope for the best, as I often do.
  replies:
  - piece: I would never be late, so I need no plan for it.
    note: They ask what you would do if it did happen.
  - piece: I would hope for the best, as I often do.
    note: Hoping is no step. What would you do first?
  reference_answer: Now the third line gives the reason for your step.
  difficulty: 2
- key: reading-the-question-distinguish-1
  concept: reading-the-question
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: '"Tell me about something that you learned recently, and without help." Does the line fit every word of
    the question?'
  groups:
    Fits every word:
    - Last month I learned to knit from a book
    - This spring I taught myself to cut sound
    Misses one word:
    - Ten years ago I taught myself to swim
    - Last week a friend showed me how to play chess
  replies:
  - piece: Last month I learned to knit from a book
    note: It was recently, and without help.
  - piece: This spring I taught myself to cut sound
    note: It was recently, and without help.
  - piece: Ten years ago I taught myself to swim
    note: You had no help. But it was not recently.
  - piece: Last week a friend showed me how to play chess
    note: It was recently. But you had help.
  reference_answer: Small words such as "recently" and "without help" are a part of the question.
  difficulty: 3
- key: reading-the-question-transfer-1
  concept: reading-the-question
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: choice
  prompt: Your aunt writes, "When will you be here on Friday, and what should I cook?" Which reply fits this lesson?
  options:
  - text: '"At six. And please something with rice, as Leo eats no meat."'
    correct: true
  - text: '"At six, if the train is on time. I am looking forward to it."'
    note: This is one part. What should your aunt cook?
  - text: '"Oh, anything is fine, you always cook so well. See you soon!"'
    note: When will you be there? That was the first part.
  - text: '"Thank you for asking! It has been far too long since May."'
    note: This is friendly, and answers neither of the two parts.
  reference_answer: Two questions, two answers.
  difficulty: 3
- key: what-would-you-do-distinguish-1
  concept: what-would-you-do
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Is it a memory, or is it a plan or a habit?
  groups:
    A memory:
    - On Monday I asked both of them, one by one
    - Last week I let the caller finish first
    A plan or a habit:
    - I would ask both of them, one by one
    - In such a case, I always let the caller finish
  replies:
  - piece: On Monday I asked both of them, one by one
    note: It happened on one day.
  - piece: Last week I let the caller finish first
    note: It happened in one week, once.
  - piece: I would ask both of them, one by one
    note: '"I would" is a plan.'
  - piece: In such a case, I always let the caller finish
    note: '"Always" is a habit. When did it happen?'
  reference_answer: Only a memory has a day on which it happened.
  difficulty: 3
- key: what-would-you-do-transfer-1
  concept: what-would-you-do
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: choice
  prompt: A friend asks, "What would you do if you found a wallet on the train?" You have never found one. Which
    answer fits this lesson?
  options:
  - text: '"I would give it to the driver, because the owner will ask there first."'
    correct: true
  - text: '"I found one last year, and gave it back the same day with all the money."'
    note: You have never found one. Never turn a plan into a memory.
  - text: '"I would do whatever is right. One should always be honest in this life."'
    note: Everybody would say that. What is your first step?
  - text: '"That depends on so many things that nobody can really say it in advance."'
    note: On which one? Ask for it, or choose, and name a first step.
  reference_answer: One first step, and the reason for it.
  difficulty: 3
---

## Two things ordered, one in the box {#reading-the-question}
<!-- locator: Idea 1 -->
<!-- concept: reading-the-question -->
<!-- level: beginner -->

"Tell me about a time you disagreed with somebody in your team, and what you learned from it." Ines answers:

"I wanted one long talk, and Bram wanted two short ones. I asked four friends to listen to both. Three liked the short ones better. So we gave two short talks."

A good story. But the question had two parts, and the second has no answer. Ines notices it, and adds:

"And I learned to test before I argue. Since then, I have done it with two posters."

**Hearing what is asked** means: count the parts before you begin, and check at the end that each one has an answer.

It is like checking a parcel against the order.

<!-- level: intermediate -->

**Before you begin:** count the parts. The word "and" often brings a new one. Look for small words too: "recently", "alone", "in a team".

**At the end**, make four checks:

1. Does every part have an answer?
2. Was it one real moment?
3. Is there a step that *I* took?
4. Is there a result?

Something is missing? Add it: "You also asked what I learned."

Where the parcel stops: the list shows what is missing. It does not show whether the rest is any good.

**Now on paper.** Answer Ines's question with a story of your own, in four sentences. Then make the four checks.

<!-- level: advanced -->

Questions with several parts are common. A sample question in the guide of the US personnel office asks for a situation with a difficult person, who was involved, what you did, *and* what the result was.

Three parts are hard to keep in your head. You may write one word for each. Or say the question back: "So, a disagreement, and what I learned from it?" That gives you time too, and they can correct you.

Watch out for the near miss: a good story that answers a different question. They ask when you *disagreed*, and you tell how you helped. If you notice it halfway, say so: "That was more about helping. May I take another one?"


## It has never happened to me {#what-would-you-do}
<!-- locator: Idea 2 -->
<!-- concept: what-would-you-do -->
<!-- level: beginner -->

"What would you do if two people in your team stopped talking?" That has never happened to Ines. First try:

"I would tell them to stop it."

Second try:

"Do they have to work together this week?" "Yes, on one page." "Then I would first speak to each of them alone, because few people say in front of others what is wrong. Something near has happened: in our choir, two singers fell out, and I asked each one alone."

**A "what would you do" question** asks for a plan. Ask for the missing fact, name your first step, say why, and add a true moment that comes near.

It is like a fire drill: a plan, not a memory.

<!-- level: intermediate -->

Four parts:

1. **Ask** for the one fact that could change your first step. They leave it open? Then choose: "Let us say that it is urgent."
2. **First step.** Only the first, and perhaps the second. A list of seven sounds like a book.
3. **Why** this one?
4. **Something near**, if it is true.

Say "I would" for a plan, and "I did" for a memory. Then nobody mixes them up.

Where the fire drill stops: a drill shows whether the plan works. Words do not. A plan is easy to make sound good, so the reason and the true moment count more.

<!-- level: advanced -->

Many of these questions have two sides on purpose. Researchers who design them say that each one should hold a dilemma: two ways that you cannot both go. The aim is that people say what they would really do, and not only what sounds good.

So name both sides, and choose. "If I say nothing, we keep the date. If I tell them, we may lose it. I would tell them, because they would find the fault later anyway."

Nothing near has ever happened to you? Then leave the fourth part out. Never turn a plan into a memory.

They may ask on: "And if that does not work?" Then name your second step.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Structured interviews: a practical guide (PDF)](https://www.opm.gov/policy-data-oversight/assessment-and-selection/structured-interviews/guide.pdf), US Office of Personnel Management: a sample question with several parts, and what they may ask after a "what would you do" answer.
- [Interview tips](https://nationalcareers.service.gov.uk/careers-advice/interview-advice), UK National Careers Service (Open Government Licence 3.0): you may write the question down, or ask to hear it again.
- [The situational interview](https://www.frontiersin.org/articles/10.3389/fpsyg.2021.674815/full), Latham and Itzchakov, 2021 (CC BY): why a good "what would you do" question has two sides.
