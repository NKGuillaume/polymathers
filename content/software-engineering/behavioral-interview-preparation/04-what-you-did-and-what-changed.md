---
slug: what-you-did-and-what-changed
title: What you did and what changed
objectives:
- Tell your own steps in order, and say why you took them
- End a story with a change that somebody else could check
concepts:
- actions-with-i
- results-you-can-show
exercises:
- key: actions-with-i-recall-1
  concept: actions-with-i
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: Which word do you use for your own steps, and which for what the group did?
  typed: true
  text: Say "{{I}}" for your own steps and "{{we}}" for what the group did.
  decoys:
  - they
  - you
  accept:
  - - i
  - - We
  reference_answer: '"We chose the date. I wrote the invitation." Both are honest, and your part can be heard.'
  difficulty: 1
- key: actions-with-i-recall-2
  concept: actions-with-i
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: A recipe gives the steps in order. What does it leave out that your answer should not?
  typed: true
  text: It leaves out {{why}}.
  decoys:
  - when
  - where
  accept:
  - - Reasons
    - The reason
    - The reasons
    - The why
    - Why
    - reasons
    - the reason
    - the reasons
    - the why
  reference_answer: Your reasons show how you think.
  difficulty: 1
- key: actions-with-i-apply-1
  concept: actions-with-i
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: '"What did you do about the slow replies to members?" Which answer names an action best?'
  options:
  - text: '"I answered the oldest ten emails first, as they had waited longest."'
    correct: true
  - text: '"I was involved in the team that took care of all the email."'
    note: '"Involved in" hides what you did. Nobody could watch it.'
  - text: '"We worked together as a team to give our members a better service."'
    note: Only "we". Your own step cannot be heard.
  - text: '"It was decided that emails had to be answered more quickly."'
    note: Who decided, and who did something? Nobody is named.
  reference_answer: It has "I", a step that somebody could watch, and a reason.
  difficulty: 2
- key: results-you-can-show-recall-1
  concept: results-you-can-show
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: What makes a result one that you can show?
  typed: true
  text: It is a {{change}} that somebody else could {{check}}.
  decoys:
  - feeling
  - repeat
  accept:
  - - Change
    - Difference
    - Improvement
    - difference
    - improvement
  - - Check
    - Confirm
    - Measure
    - Test
    - Verify
    - confirm
    - measure
    - test
    - verify
  reference_answer: '"It went well" is an opinion. "From 8 seconds to 2" can be checked.'
  difficulty: 1
- key: results-you-can-show-recall-2
  concept: results-you-can-show
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: You have no number for your result. What can you tell instead?
  typed: true
  text: Tell what somebody could {{do}} afterwards.
  decoys:
  - feel
  - promise
  accept:
  - - Do
    - Now do
    - now do
  reference_answer: '"New members could sign up without asking me" can be checked as well.'
  difficulty: 1
- key: results-you-can-show-apply-1
  concept: results-you-can-show
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: At a school kitchen the queue took 40 minutes. You changed the order of the tables, and now it takes 30.
    How much less time is that, in percent?
  answer: 25
  tolerance: 0
  unit: percent
  reference_answer: 10 of the 40 minutes are saved, and $10 / 40 = 25\%$. The 40 from before is the number to compare
    with.
  difficulty: 2
- key: results-you-can-show-apply-2
  concept: results-you-can-show
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: You wrote a checklist for closing the cafe. Which ending is a result that you can show?
  options:
  - text: '"Since then the door has been locked every night."'
    correct: true
  - text: '"The checklist had 12 points and was in two colors."'
    note: This is what you made. What changed because of it?
  - text: '"I learned a lot, and I really grew as a person."'
    note: Nobody else could check this.
  - text: '"Everybody in the cafe thought that it was great."'
    note: This is praise. What did people do differently?
  reference_answer: Something is different from before, and the next shift could check it.
  difficulty: 2
- key: results-you-can-show-connect-1
  concept: results-you-can-show
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: Which ending joins your own action to a result that somebody could check?
  options:
  - text: '"I put the answers on one page, and questions fell from 30 a week to 8."'
    correct: true
  - text: '"I put the answers on one page, and in the end it all went really well."'
    note: Your action is clear, but the ending is an opinion.
  - text: '"Questions fell from 30 a week to 8. That was a good month for the whole club."'
    note: The result is clear, but nobody hears what you did.
  - text: '"I put the answers on one page, with pictures, a clear title and links."'
    note: This is more about what you made. What changed?
  reference_answer: One step of yours, then a before and an after.
  difficulty: 3
- key: actions-with-i-do-1
  concept: actions-with-i
  kind: check
  dimension: application
  format: order
  prompt: The library's scanner makes empty pages. Put your actions in an order that a listener can follow.
  items:
  - I asked which pages came out empty.
  - They were all color pages, so I checked that setting.
  - The color setting was off, so I switched it on.
  - Last, I scanned ten color pages to be sure.
  reference_answer: Each step gives the reason for the next one.
  difficulty: 2
- key: actions-with-i-do-2
  concept: actions-with-i
  kind: check
  dimension: application
  format: fix
  prompt: '"What did you do about the broken links in the newsletter?" One line does not say who did what. Find
    it and fix it.'
  lines:
  - I listed every link, so that I would miss none.
  - It was decided to improve the checking.
  - I asked Mia to check too, because I overlook my own mistakes.
  wrong: 1
  fix: I opened each link on the day before sending.
  decoys:
  - We were all a lot more careful after that.
  - I was involved in the checking.
  replies:
  - piece: We were all a lot more careful after that.
    note: This names no step, and only the group.
  - piece: I was involved in the checking.
    note: '"Involved in" hides what you did.'
  reference_answer: '"I opened each link" is a step that somebody could watch.'
  difficulty: 2
- key: actions-with-i-solve-3
  concept: actions-with-i
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: Share the credit fairly, and give a reason.
  text: '{{We}} agreed on a theme together. {{I}} drew the poster, {{because}} I had the software. Ben printed it.'
  decoys:
  - Somebody
  - although
  reference_answer: The group, you and Ben each get what they did.
  difficulty: 2
- key: results-you-can-show-do-1
  concept: results-you-can-show
  kind: check
  dimension: application
  format: sort
  prompt: Does the sentence show a change that somebody could check, or is it only a claim?
  groups:
    Shows a change:
    - The wait fell from 20 minutes to 5
    - New helpers now start without asking me
    Only a claim:
    - It was a great success in every way
    - It all worked out really well
  replies:
  - piece: The wait fell from 20 minutes to 5
    note: It has a before and an after. A clock can check it.
  - piece: New helpers now start without asking me
    note: No number, but you could watch a new helper and see.
  - piece: It was a great success in every way
    note: How would somebody check "great"?
  - piece: It all worked out really well
    note: This is an opinion. What was different?
  reference_answer: Ask yourself how somebody else could check it.
  difficulty: 2
- key: results-you-can-show-do-2
  concept: results-you-can-show
  kind: check
  dimension: application
  format: blanks
  prompt: Sign-up for a sports day was too slow. Complete the result.
  text: '{{Before}} the change it took 10 minutes to sign up. {{After}} it, 4 minutes. That saves {{6}} of the 10
    minutes, or {{60}}% of the time.'
  decoys:
  - During
  - '40'
  - '14'
  reference_answer: $10 - 4 = 6$, and 6 of 10 is 60%. The 40% is what is left, not what is saved.
  difficulty: 2
- key: results-you-can-show-do-3
  concept: results-you-can-show
  kind: check
  dimension: application
  format: sort
  prompt: 'Now mark somebody else''s ending with the three checks: "We looked at the old guide. Then I rewrote page
    one. The club liked it a lot."'
  groups:
    Passes:
    - A stranger can follow the order
    Fails:
    - Two steps that the writer took
    - A result that somebody else could check
  replies:
  - piece: A stranger can follow the order
    note: First the old guide, then the new page one.
  - piece: Two steps that the writer took
    note: Count the sentences with "I". There is only one.
  - piece: A result that somebody else could check
    note: '"Liked it a lot" is an opinion. What could people do with the new page?'
  reference_answer: Only one step has an "I", and "liked it a lot" is an opinion. Now put the same three checks
    to your own lines on paper, and change one thing.
  difficulty: 2
- key: actions-with-i-distinguish-1
  concept: actions-with-i
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: '"What did you do when the speaker canceled?" Is the line an action of yours, or a claim about you?'
  groups:
    An action:
    - I called two other speakers that evening
    - I moved the talk to Monday
    A claim about you:
    - I stayed calm and professional
    - I showed real leadership
  replies:
  - piece: I called two other speakers that evening
    note: Somebody could have watched you do it.
  - piece: I moved the talk to Monday
    note: It is one step, and it is yours.
  - piece: I stayed calm and professional
    note: It may be true, but it does not say what you did.
  - piece: I showed real leadership
    note: This is a judgment. Let the listener make it from your steps.
  reference_answer: An action is something that somebody could watch. A claim tells the listener what to think of
    you.
  difficulty: 3
- key: actions-with-i-transfer-1
  concept: actions-with-i
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: choice
  prompt: You leave a note for the next shift in the cafe. Which one tells an action the way this lesson does?
  options:
  - text: I put the milk in the small fridge, because the big one is warm.
    correct: true
  - text: The problem with the big fridge has been taken care of for now.
    note: By whom, and how? The next shift cannot follow it.
  - text: We all kept a very close eye on both of the fridges today.
    note: Only "we", and nobody knows what was done.
  - text: I was responsible for the fridges today, and I took it seriously.
    note: A role and a claim. No step is named.
  reference_answer: '"I", a step that somebody could watch, and the reason for it.'
  difficulty: 3
- key: results-you-can-show-distinguish-1
  concept: results-you-can-show
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Is it something that you made, or a result?
  groups:
    Something you made:
    - A checklist with 12 points
    - A new page on the club website
    A result:
    - Shifts now start ten minutes earlier
    - Nobody asks for our address any more
  replies:
  - piece: A checklist with 12 points
    note: It exists now. Did it change anything?
  - piece: A new page on the club website
    note: A page can be there without anybody using it.
  - piece: Shifts now start ten minutes earlier
    note: Something is different from before.
  - piece: Nobody asks for our address any more
    note: People do something differently now.
  reference_answer: What you made is part of your action. The result is what is different because of it.
  difficulty: 3
- key: results-you-can-show-transfer-1
  concept: results-you-can-show
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: choice
  prompt: A friend says that a new study plan works. Which sentence gives you something that you could check?
  options:
  - text: In May I solved 6 of 10 old problems, and in June 9.
    correct: true
  - text: I feel so much better about my studies since I began.
    note: A good feeling, but nobody else can check it.
  - text: The plan has four colors, a timer and a page for notes.
    note: This is what the plan looks like. What changed?
  - text: Everybody who studies should really try this plan.
    note: This is advice. It gives no before and no after.
  reference_answer: It has a before and an after with the same kind of test. It does not prove that the plan was
    the cause.
  difficulty: 3
---

## Your steps, and why {#actions-with-i}
<!-- locator: Idea 1 -->
<!-- concept: actions-with-i -->
<!-- level: beginner -->

Teo built a class web page with two others. It was slow. Teo says: "We made it faster."

True, but what did Teo do? Second try:

"First I timed each step, because I did not want to guess. One search in the database took most of the time. So I added an index, a sorted list that lets the database find things quickly."

**Actions** are the steps that you took yourself, in order, with the reason for the important ones.

Now the listener can follow Teo's thinking, and not only hear that something was done.

<!-- level: intermediate -->

Three habits make actions clear:

- **Say "I" for your own steps**, and "we" for what the group did: "We chose the date. I wrote the invitation."
- **Use verbs that somebody could watch**: "I called", "I timed", "I drew". Not "I was involved in" or "I showed leadership".
- **Give the reason** where you had a choice: "I asked Ben first, because Ben had written that part."

Two to four steps are usually enough. That is our advice, not a rule.

It is like a recipe: steps in order, and then the dish. Where that stops: a recipe leaves out why. Your answer must not, because your reasons show how you think.

<!-- level: advanced -->

Interviewers may well ask about this. The US guide suggests follow-up questions such as "What is the first thing you did?" and "What was the most important factor you considered in taking action?"

Saying "I" can feel like boasting, and how it is received differs. In one study, 84 recruiters watched a candidate who praised themselves or a modest one. In Canada the first was far more likely to be hired, 54% to 21%. In French-speaking Switzerland it made little difference, 29% to 24%.

"I timed each step" is not praise. It is a fact, and we think that facts work in both places. Naming what others did is fair, and does not make your part smaller.


## What was different afterwards {#results-you-can-show}
<!-- locator: Idea 2 -->
<!-- concept: results-you-can-show -->
<!-- level: beginner -->

Teo needs an ending. Two tries:

- "And in the end it went really well."
- "The page used to open in 8 seconds. After that it opened in 2."

The first is an opinion. The second can be checked by anybody with a clock.

**A result you can show** is a change that somebody else could check.

You have no number? Then say what somebody could *do* afterwards: "After that, new members could sign up without asking me." That can be checked too.

<!-- level: intermediate -->

Give the **before** and the **after**. From 8 seconds to 2 saves 6 of the 8 seconds, so the page needs 75% less time.

What you *made* is not yet a result. "I wrote a checklist" is an action. "Since then no shift has forgotten the milk" is a result.

It is like two photos, before and after. Where that stops: photos do not show what caused the change. Your actions must.

Did it fail? Say so, and what you learned. Never invent a number.

**Now on paper.** Take your moment from lesson 3. Write your actions and the result, in three or four sentences. Then check:

1. Are there two steps that you took yourself?
2. Could somebody else check the result?
3. Can a stranger follow the order?

<!-- level: advanced -->

Numbers can mislead, so choose them with care.

- **Percentages of small numbers.** "Our club grew by 100%" may mean from 2 members to 4. Give both numbers.
- **Two ways to say it.** From 8 seconds to 2 is 75% less time, or 4 times as fast. It is not "75% faster".
- **Causes.** If two people changed the page that week, say that your index *helped*.

A rough number is fine if you say that it is rough: "about half, I did not measure it". At a job, some numbers are private. Then describe the change in words.

We found no study that shows how much numbers help. We advise them because they can be checked.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Structured interviews: a practical guide (PDF)](https://www.opm.gov/policy-data-oversight/assessment-and-selection/structured-interviews/guide.pdf), US Office of Personnel Management: its follow-up questions about actions and outcomes.
- [The STAR method](https://nationalcareers.service.gov.uk/careers-advice/interview-advice/the-star-method), UK National Careers Service (Open Government Licence 3.0): three answers with their actions and results.
- [When self-promoting won't help you get the job](https://bps.org.uk/research-digest/when-self-promoting-wont-help-you-get-job-offer), British Psychological Society: a summary of the study with recruiters in Canada and Switzerland.
