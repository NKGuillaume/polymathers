---
slug: moving-a-group-forward
title: Moving a group forward
objectives:
- Plan a small project with a goal, names, dates and checks
- Find out why somebody is not getting on, and choose a step that fits
concepts:
- leading-small-project
- motivating-others
exercises:
- key: leading-small-project-recall-1
  concept: leading-small-project
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: What does each part of the work need in the plan?
  typed: true
  text: A {{name}}, so that you know who does it, and a {{date}}, so that you know by when.
  decoys:
  - color
  - prize
  accept:
  - - Name
    - Owner
    - Person
    - owner
    - person
  - - Date
    - Day
    - Deadline
    - Due date
    - Time
    - day
    - deadline
    - due date
    - time
  reference_answer: '"Somebody does the photos soon" has neither of them.'
  difficulty: 1
- key: leading-small-project-recall-2
  concept: leading-small-project
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: Which two questions do you ask at each check?
  typed: true
  text: What is {{done}}, and what is {{stuck}}?
  decoys:
  - pretty
  - famous
  accept:
  - - Complete
    - Completed
    - Done
    - Finished
    - Ready
    - complete
    - completed
    - finished
    - ready
  - - Behind
    - Blocked
    - Late
    - Not moving
    - Not working
    - Stuck
    - behind
    - blocked
    - late
    - not moving
    - not working
  reference_answer: Ten minutes are enough for both.
  difficulty: 1
- key: leading-small-project-apply-1
  concept: leading-small-project
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A project takes 6 weeks. You check at the end of week 2, week 4 and week 6, and week 6 is the day when
    you hand it in. At how many of these checks can you still change the plan?
  answer: 2
  tolerance: 0
  unit: checks
  reference_answer: After week 2 and week 4 there is still time. At the end of week 6 there is none left.
  difficulty: 2
- key: motivating-others-recall-1
  concept: motivating-others
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: Levi had gone quiet. What was the reason?
  typed: true
  text: The task was {{unclear}}.
  decoys:
  - boring
  - finished
  accept:
  - - Badly explained
    - Confusing
    - Not clear
    - Not clear enough
    - Not explained
    - Unclear
    - Vague
    - badly explained
    - confusing
    - not clear
    - not clear enough
    - not explained
    - vague
  reference_answer: Levi did not know what such a page should look like.
  difficulty: 1
- key: motivating-others-recall-2
  concept: motivating-others
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: What do you find out before you push somebody?
  typed: true
  text: What {{holds}} them {{back}}, or what they care about.
  decoys:
  - pays
  - away
  accept:
  - - Holds
    - Is holding
    - Keeps
    - is holding
    - keeps
  - - Back
    - Up
    - up
  reference_answer: Look for the brake before you push the cart.
  difficulty: 1
- key: motivating-others-apply-1
  concept: motivating-others
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A teammate knows exactly what to do, and likes the task. But this week, there is an exam every day. What
    helps?
  options:
  - text: Agree on a smaller piece for this week, and share out the rest.
    correct: true
  - text: Show a finished example, so that it is clear how it should look.
    note: It is clear already. What is missing is time.
  - text: Send a reminder twice a day, so that the date is not forgotten.
    note: That is pushing with the brake on. It gives nobody more time.
  - text: Promise a prize for the whole part, if it is ready by Friday.
    note: Your teammate wants to do it, but has no time.
  reference_answer: They cannot do it now, for lack of time. So you make the piece smaller.
  difficulty: 2
- key: motivating-others-connect-1
  concept: motivating-others
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: On Friday's check, Rafi's part is still empty. The guide has to be online in two weeks. What do you do?
  options:
  - text: Ask Rafi alone what is in the way, and change the plan to fit the answer.
    correct: true
  - text: Ask Rafi alone what is in the way, and leave the plan just as it was before.
    note: You know the reason now. But the check has changed nothing.
  - text: Give Rafi's part to somebody else at once, and tell Rafi about it later.
    note: The plan is new, but nobody has asked what was wrong.
  - text: Wait until next Friday, since one empty page may be nothing but bad luck.
    note: Then a week is lost. A check is there to change something in time.
  reference_answer: The check shows that something is stuck, and the question shows why.
  difficulty: 3
- key: leading-small-project-do-1
  concept: leading-small-project
  kind: check
  dimension: application
  format: order
  prompt: You lead a small project, a film evening on May 30. Put your steps in the order of this lesson.
  items:
  - 'We agree on the goal: one film, 40 guests, May 30.'
  - Each of us takes one part, with a date.
  - At the first check, we see that the hall is taken.
  - So we change the plan, and book the gym.
  - After the film, I thank each person for their part.
  reference_answer: Goal, parts, check, change, close.
  difficulty: 2
- key: leading-small-project-do-2
  concept: leading-small-project
  kind: check
  dimension: application
  format: blanks
  prompt: Complete the plan for a guide to the museum.
  text: 'Goal: {{ten pages online on June 12}}. Part: {{Leni writes page one by June 3}}. Check: {{each Friday,
    ten minutes}}.'
  decoys:
  - we all do our best
  - as soon as we can
  reference_answer: You can see when the goal is reached, and the part has a name and a date.
  difficulty: 2
- key: leading-small-project-solve-3
  concept: leading-small-project
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: In this plan, one part can easily be forgotten. Find it and fix it.
  lines:
  - 'Goal: 200 flyers at the station on June 3.'
  - Ada draws the flyer by May 20.
  - Somebody prints it in time.
  - 'Check: every Monday, what is done and what is stuck?'
  wrong: 2
  fix: Tom prints 200 copies by May 27.
  decoys:
  - All of us print it as soon as we can.
  - The printing is very important this time.
  replies:
  - piece: All of us print it as soon as we can.
    note: If all of us do it, who really will? And by when?
  - piece: The printing is very important this time.
    note: This names neither a person nor a date.
  reference_answer: Now this part has a name and a date too.
  difficulty: 2
- key: motivating-others-do-1
  concept: motivating-others
  kind: check
  dimension: application
  format: sort
  prompt: '"What is holding you up?" Which of the three answers do you hear?'
  groups:
    It is not clear:
    - '"What is this text supposed to be for?"'
    - '"Is one page enough, or should it be ten?"'
    They cannot do it now:
    - '"I have two exams this week"'
    - '"My laptop does not open the file"'
    It does not matter to them:
    - '"Nobody will ever read this anyway"'
    - '"I would much rather draw than write"'
  replies:
  - piece: '"What is this text supposed to be for?"'
    note: The goal of the text has not been explained.
  - piece: '"Is one page enough, or should it be ten?"'
    note: It has not been said how long it should be.
  - piece: '"I have two exams this week"'
    note: Time is missing, and not the will.
  - piece: '"My laptop does not open the file"'
    note: A tool is missing.
  - piece: '"Nobody will ever read this anyway"'
    note: This person sees no use in it. Show who will read it.
  - piece: '"I would much rather draw than write"'
    note: Another part of the work would fit better.
  reference_answer: Each answer needs another step from you.
  difficulty: 2
- key: motivating-others-do-2
  concept: motivating-others
  kind: check
  dimension: application
  format: blanks
  prompt: Choose the step that fits each answer.
  text: Not clear? {{Show a finished example}}. No time? {{Make the piece smaller}}. No interest? {{Look for a part
    that they like}}.
  decoys:
  - Say it again, but louder
  - Send a reminder each hour
  reference_answer: First the reason, then the step.
  difficulty: 2
- key: leading-small-project-distinguish-1
  concept: leading-small-project
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Is it a goal, so that you can see when it is finished, or is it only a wish?
  groups:
    A goal:
    - Ten pages are online on May 28
    - All 30 parents have the new schedule by Monday
    Only a wish:
    - We make a really good guide
    - The parents should be better informed
  replies:
  - piece: Ten pages are online on May 28
    note: You can count the pages and look at the date.
  - piece: All 30 parents have the new schedule by Monday
    note: You can check it with a list.
  - piece: We make a really good guide
    note: When is it good? Everybody has another answer.
  - piece: The parents should be better informed
    note: How would you see that you are done?
  reference_answer: Ask what you will see on the day when it is finished.
  difficulty: 3
- key: leading-small-project-transfer-1
  concept: leading-small-project
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: choice
  prompt: You and two friends cook for twelve guests on Saturday. Which plan has everything that this lesson asks
    for?
  options:
  - text: '"Sam makes soup by six, Ivy a salad by six. At five, we see what is stuck."'
    correct: true
  - text: '"Sam makes the soup, Ivy makes a salad, and I bake a cake. See you Saturday!"'
    note: There are names, but no times and no check.
  - text: '"We start at four, and then we all work hard until everything is ready."'
    note: Nobody has a part of their own. Who makes the soup?
  - text: '"Everybody brings something nice, and then we will see what we have got."'
    note: There are no parts, no times and no check.
  reference_answer: Each part has a name and a time, and at five you can still change something.
  difficulty: 3
- key: motivating-others-distinguish-1
  concept: motivating-others
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Does the sentence help you to find out what is wrong, or does it only push?
  groups:
    Finds out:
    - '"What would you need to go on?"'
    - '"Which part would you like to do most?"'
    Only pushes:
    - '"Come on, it is really not that hard"'
    - '"We are all waiting for you"'
  replies:
  - piece: '"What would you need to go on?"'
    note: It is an open question, and the answer names the brake.
  - piece: '"Which part would you like to do most?"'
    note: You learn what the person cares about.
  - piece: '"Come on, it is really not that hard"'
    note: You learn nothing. And whoever finds it hard says even less now.
  - piece: '"We are all waiting for you"'
    note: This is pressure. You still do not know the reason.
  reference_answer: After a good question you know more than before.
  difficulty: 3
- key: motivating-others-transfer-1
  concept: motivating-others
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: choice
  prompt: A child loves the guitar, and knows what to practise. But after five minutes, the fingers hurt. What helps?
  options:
  - text: Practise for three minutes at a time, with a break in between.
    correct: true
  - text: Explain once more how nice it is to be able to play an instrument.
    note: The child loves it already. That is not the brake.
  - text: Promise some money for every half hour that the child practises.
    note: The will is there. Money does not help against sore fingers.
  - text: Play the piece for the child again, so that it knows how it goes.
    note: The child knows what to practise. It is clear already.
  reference_answer: The child cannot do it for long yet, so you make the piece smaller.
  difficulty: 3
---

## Four weeks, four Fridays {#leading-small-project}
<!-- locator: Idea 1 -->
<!-- concept: leading-small-project -->
<!-- level: beginner -->

Four students have four weeks to write a guide to their town for new students. Nina asks: "When is it finished?" They agree: ten places, one page each, online on the last Friday.

Each of them takes a part, with a date. And every Friday they meet for ten minutes: what is done, and what is stuck?

On the third Friday, it turns out that the photos are late. Two people help, and a week later the guide is online. Without the Fridays, they would have noticed on the last day.

**Leading a small project** means: agree on the goal, give each part a name and a date, and check often enough that you can still change the plan.

<!-- level: intermediate -->

Five steps:

1. **Goal:** what will we see when it is finished?
2. **Parts:** each with a name and a date.
3. **Checks:** a fixed day and two questions. What is done? What is stuck?
4. **Change** the plan when a check shows that you must.
5. **Close:** show the result, and thank each person for their part.

It is like a hike: agree on the hut, walk at a pace that all can keep, and look back now and then. Where that stops: hikers follow one path. Teammates may find a better one, so let them.

In the interview, tell the plan in one sentence. Then stay with the moment when it did *not* hold. That shows most about you.

<!-- level: advanced -->

How often should you check? Our rule of thumb: often enough that you can still change something. In a project of four weeks, once a week. In a project of three days, each evening.

Too many checks do harm. If you ask every few hours, it sounds as if you trusted nobody.

Leave some room. If each week is planned to the last hour, one ill person upsets everything. Keep the last days free for things that nobody expected.

Did you not reach the goal? Say so: "We had planned ten pages. In the third week we cut two, and put eight good ones online." Making a goal smaller in time is a decision too.


## Look for the brake first {#motivating-others}
<!-- locator: Idea 2 -->
<!-- concept: motivating-others -->
<!-- level: beginner -->

In the second week, Levi has gone quiet. Levi's three pages are still empty. Somebody says: "Levi just does not care."

Nina asks Levi alone: "What is holding you up?"

"I do not know what such a page should look like. And I did not want to ask in front of everybody."

So the two of them write one page together, as an example. Two days later, Levi has finished the other two.

Pressure would not have helped. The task was unclear.

**Finding what moves others** means: find out what holds a person back, or what they care about, before you push.

It is like a cart that will not move. Look for the brake before you push harder.

<!-- level: intermediate -->

Ask alone, and with an open question: "What is holding you up?" Then listen for one of three answers:

- **It is not clear.** Show a finished example.
- **They cannot do it now**, for lack of time, skill or a tool. Make the piece smaller, or help.
- **It does not matter to them.** Look for a part that they like, or show who will use it.

Each answer needs another step. An example does not give anybody a free evening, and a free evening does not explain the task.

Where the cart stops: a cart cannot tell you where its brake is. A person can, so ask and do not guess. And a person may say no.

<!-- level: advanced -->

Does it matter whether a task is clear? A study looked at 706 employees in 11 teams of one company. Where people found it less clear what was expected of them, they were less involved, and did less beyond their duties. That is one company, and it does not prove the cause.

Prizes are tricky. If people already like a task, an expected reward can even lower their interest later.

What if somebody still does not want to? You cannot make anybody care. Say openly what is missing, agree on a smaller part, or ask the person in charge for help.

In your story, do not say "I motivated Levi". Say what you asked, what you heard, and what you did then.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Teamwork](https://pressbooks.library.torontomu.ca/cmn279/chapter/11-1-teamwork/), in Communication at Work by Jordan Smith (CC BY 4.0): setting up a team, with clear goals, clear responsibilities and quick feedback.
- [Consequences of team job demands](https://www.frontiersin.org/articles/10.3389/fpsyg.2017.02292/full), Mañas and others, 2018 (CC BY): the study of unclear roles in 11 teams.
- [Human Problem Solving](/pathways/human-problem-solving), lesson 5: how one goal turns into smaller ones.
- [Mind and Behaviour](/pathways/mind-and-behaviour), lesson 4: rewards, and how they can backfire.
