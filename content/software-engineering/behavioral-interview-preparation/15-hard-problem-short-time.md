---
slug: hard-problem-short-time
title: Hard problem, short time
objectives:
- Tell how you solved a problem, so that others can follow your thinking
- Tell what you did when time was short, and not only how it felt
concepts:
- telling-a-hard-problem
- steady-under-pressure
exercises:
- key: telling-a-hard-problem-recall-1
  concept: telling-a-hard-problem
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: Which four things show the way to your solution?
  typed: true
  text: What you {{knew}}, what you {{guessed}}, how you {{tested}} it, and what you {{found}}.
  decoys:
  - earned
  - wore
  accept:
  - - Had seen
    - Knew
    - Know
    - Saw
    - had seen
    - know
    - saw
  - - Assumed
    - Guess
    - Guessed
    - Suspected
    - Thought
    - assumed
    - guess
    - suspected
    - thought
  - - Check
    - Checked
    - Test
    - Tested
    - check
    - checked
    - test
  - - Discovered
    - Find
    - Found
    - Found out
    - discovered
    - find
    - found out
  reference_answer: '"I tried everything" leaves out all four.'
  difficulty: 1
- key: telling-a-hard-problem-recall-2
  concept: telling-a-hard-problem
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: Why may a wrong guess stay in your story?
  typed: true
  text: It shows that you {{change}} your {{mind}} when a test says no.
  decoys:
  - hide
  - shoes
  accept:
  - - Can change
    - Change
    - Changed
    - can change
    - changed
  - - Mind
    - Opinion
    - Thinking
    - View
    - opinion
    - thinking
    - view
  reference_answer: '"I first thought of the network, but it was fine."'
  difficulty: 1
- key: telling-a-hard-problem-apply-1
  concept: telling-a-hard-problem
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A sensor in a garden reports 60 degrees every noon, and that is far too high. Which answer shows the way?
  options:
  - text: '"Only at noon? I guessed sunlight, shaded the sensor, and it was gone."'
    correct: true
  - text: '"It was a very hard case, but I never give up, and in the end I got it."'
    note: What did you see, guess and test? We hear only that it was hard.
  - text: '"I replaced the sensor, the cable and the box, and after that it worked."'
    note: Three changes at once. Nobody knows which one it was.
  - text: '"The sensor was in the sun. I put it in the shade, and that was all of it."'
    note: The cause is right, but we do not hear how you found it.
  reference_answer: 'Seen: only at noon. Guessed: sunlight. Tested: shade. Found: it was gone.'
  difficulty: 2
- key: steady-under-pressure-recall-1
  concept: steady-under-pressure
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: When do you tell your team about a problem, and what do you add?
  typed: true
  text: You tell them {{early}}, and you add a {{plan B}}.
  decoys:
  - never
  - joke
  accept:
  - - As early as possible
    - At once
    - Early
    - Immediately
    - Quickly
    - Right away
    - Soon
    - as early as possible
    - at once
    - immediately
    - quickly
    - right away
    - soon
  - - Backup
    - Backup plan
    - Fallback
    - Other plan
    - Plan B
    - Second plan
    - backup
    - backup plan
    - fallback
    - other plan
    - second plan
  reference_answer: At five they can still print lists. At midnight nobody can.
  difficulty: 1
- key: steady-under-pressure-recall-2
  concept: steady-under-pressure
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: You tell a story about pressure. How much of it is about your feelings?
  typed: true
  text: One short {{sentence}}. The rest is about what you {{did}}.
  decoys:
  - chapter
  - wished
  accept:
  - - Line
    - Sentence
    - line
  - - Did
    - Do
    - Have done
    - do
    - have done
  reference_answer: '"I was nervous" is enough, and it makes you easier to believe.'
  difficulty: 1
- key: steady-under-pressure-apply-1
  concept: steady-under-pressure
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: In one hour, you give a talk. The projector is dead, and there is a typo on one slide. What comes first?
  options:
  - text: Look for another projector for ten minutes, and tell the host now.
    correct: true
  - text: Correct the typo first, since that takes only a minute and then it is done.
    note: The talk works with a typo. It does not work without a picture.
  - text: Change the cable, the laptop and the settings all at once, to save time.
    note: One thing at a time. Otherwise you do not know what helped.
  - text: Go on trying alone, and tell the host only if nothing has worked by then.
    note: Then it is too late for a plan B.
  reference_answer: The projector must work, the search has a limit, and the host knows early.
  difficulty: 2
- key: steady-under-pressure-connect-1
  concept: steady-under-pressure
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: '"Tell me about a hard problem under time pressure." Which answer shows your way to the cause, and an
    early word to the others?'
  options:
  - text: '"One test per guess. The third found the cable. At noon I told all: plan B is ready."'
    correct: true
  - text: '"One test per guess. The third found the cable. At midnight I told all that we were late."'
    note: Your way is clear, but the others heard of it too late.
  - text: '"At noon I told all that a plan B was ready. Later it somehow worked again by itself."'
    note: An early word, but how did you look for the cause?
  - text: '"I did not sleep and saved the day alone. That is simply how I am when it gets hard."'
    note: This is a hero story, without a way and without a word to the others.
  reference_answer: Guesses that were tested one by one, and a message at noon.
  difficulty: 3
- key: telling-a-hard-problem-do-1
  concept: telling-a-hard-problem
  kind: check
  dimension: application
  format: order
  prompt: '"Tell me about a hard fault." Put the answer in an order that others can follow.'
  items:
  - Our robot pulled to the left, and nobody knew why.
  - I knew that it had driven straight before the new wheel.
  - So I guessed the wheel, and put the old one back.
  - It still pulled left, so I looked at the left motor.
  - A screw was loose. I tightened it, and it drove straight.
  reference_answer: Knew, guessed, tested, and then a second guess that was right.
  difficulty: 2
- key: telling-a-hard-problem-do-2
  concept: telling-a-hard-problem
  kind: check
  dimension: application
  format: sort
  prompt: A printer room makes trouble. Which part of the way is each sentence?
  groups:
    What I knew:
    - It failed only on Mondays
    - Two of the nine printers were affected
    What I guessed:
    - Perhaps the weekend update is too slow
    - It could be the new cable
    How I tested it:
    - I started the update on a Sunday by hand
    - I swapped the cable with one that worked
  replies:
  - piece: It failed only on Mondays
    note: You had seen this. It is certain.
  - piece: Two of the nine printers were affected
    note: You can count them.
  - piece: Perhaps the weekend update is too slow
    note: '"Perhaps" says that you do not know it yet.'
  - piece: It could be the new cable
    note: '"Could be" says that you do not know it yet.'
  - piece: I started the update on a Sunday by hand
    note: You did something to check one guess.
  - piece: I swapped the cable with one that worked
    note: You did something to check one guess.
  reference_answer: Seen for certain, could explain it, and checked.
  difficulty: 2
- key: telling-a-hard-problem-solve-3
  concept: telling-a-hard-problem
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: One line of this story hides the way to the solution. Find it and fix it.
  lines:
  - Our newsletter reached only half of the members.
  - I saw that all the short addresses had worked.
  - Then I tried everything, until it worked.
  - The limit was 30 letters, so I raised it to 60.
  wrong: 2
  fix: I guessed a length limit, and tested three long ones.
  decoys:
  - It was really hard, but I love a good puzzle.
  - Then I had a brilliant idea, and that was it.
  replies:
  - piece: It was really hard, but I love a good puzzle.
    note: What did you guess, and how did you test it?
  - piece: Then I had a brilliant idea, and that was it.
    note: Which idea? The listener cannot follow you here.
  reference_answer: Now the limit of 30 letters does not fall from the sky.
  difficulty: 2
- key: steady-under-pressure-do-1
  concept: steady-under-pressure
  kind: check
  dimension: application
  format: sort
  prompt: '"Tell me about a time you were under pressure." What does each sentence tell?'
  groups:
    What I did:
    - I wrote down the two things that had to work
    - I told the teacher at noon that we were late
    How I felt:
    - My hands were shaking the whole time
    - I was sure that we would never make it
  replies:
  - piece: I wrote down the two things that had to work
    note: This is a step. Somebody could have watched it.
  - piece: I told the teacher at noon that we were late
    note: This is a step, and an early one.
  - piece: My hands were shaking the whole time
    note: This tells how it was for you. What did you do?
  - piece: I was sure that we would never make it
    note: This is a feeling about how it would end.
  reference_answer: One sentence from the second group is enough. The rest comes from the first.
  difficulty: 2
- key: steady-under-pressure-do-2
  concept: steady-under-pressure
  kind: check
  dimension: application
  format: order
  prompt: You run a stall at a fair, and the card reader fails. Put your answer in the order of this lesson.
  items:
  - At ten, the card reader stopped working.
  - 'One thing had to work: people must be able to pay.'
  - I gave myself ten minutes to restart the reader.
  - At ten past, I told the team that we now take cash.
  - That evening, we bought a second reader.
  reference_answer: Decide, one thing with a limit, tell others with a plan B, and afterwards.
  difficulty: 2
- key: steady-under-pressure-solve-3
  concept: steady-under-pressure
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: One line of this answer is a hero story. Find it and fix it.
  lines:
  - At noon, the room for our quiz night was under water.
  - I ran around all day, and saved it all alone.
  - At two, a member offered us a gym.
  - The quiz began at seven, as planned.
  wrong: 1
  fix: I told the group at once, and asked for other rooms.
  decoys:
  - I never feel stress, so I was the right person.
  - I was sure that the whole evening was lost.
  replies:
  - piece: I never feel stress, so I was the right person.
    note: This is hard to believe, and we still do not know what you did.
  - piece: I was sure that the whole evening was lost.
    note: This is a feeling. How did the member at two hear of it?
  reference_answer: Now it is clear why a member could offer the gym.
  difficulty: 2
- key: telling-a-hard-problem-distinguish-1
  concept: telling-a-hard-problem
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Is it something that was seen, or only a guess?
  groups:
    Was seen:
    - The page is slow only between six and eight
    - The first error came one hour after the update
    Only a guess:
    - The update must have broken it
    - Somebody probably changed a setting
  replies:
  - piece: The page is slow only between six and eight
    note: Somebody measured it, or could do so.
  - piece: The first error came one hour after the update
    note: The times are written down in a log.
  - piece: The update must have broken it
    note: The update came first. That does not yet make it the cause. Test it.
  - piece: Somebody probably changed a setting
    note: '"Probably" says that nobody has looked yet.'
  reference_answer: Even a guess that sounds certain is a guess, until it is tested.
  difficulty: 3
- key: telling-a-hard-problem-transfer-1
  concept: telling-a-hard-problem
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: choice
  prompt: The lamp in your kitchen flickers. The bulb or the lamp could be the cause. Which step tests one guess?
  options:
  - text: Put the bulb into another lamp, and see whether it flickers there too.
    correct: true
  - text: Buy a new bulb and a new lamp, and put both of them in on the same day.
    note: Then it works, but you do not know what it was.
  - text: Look at both for a while, and decide which of the two looks older to you.
    note: That is still a guess. Nothing has been tested.
  - text: Wait for a few weeks, since lamps sometimes stop flickering by themselves.
    note: Then you know as little as you do today.
  reference_answer: If it flickers there too, it is the bulb. If not, look at the lamp.
  difficulty: 3
- key: steady-under-pressure-distinguish-1
  concept: steady-under-pressure
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Is this a short rush, in which clear steps help, or does the pressure last, so that you need less work
    or more help?
  groups:
    A short rush:
    - A speaker cancels two hours before the talk
    - The printer fails on the morning of the exam
    Pressure that lasts:
    - I have worked every weekend since the spring
    - Two of us do the work of four, month after month
  replies:
  - piece: A speaker cancels two hours before the talk
    note: In two hours it is over. Decide, one step at a time, and tell the others.
  - piece: The printer fails on the morning of the exam
    note: By the evening it is over. Clear steps help here.
  - piece: I have worked every weekend since the spring
    note: Better steps do not give you a free weekend.
  - piece: Two of us do the work of four, month after month
    note: The work is too much for two. Ask for help, or for less.
  reference_answer: Ask when it will be over. If nobody can say, steps alone are not enough.
  difficulty: 3
- key: steady-under-pressure-transfer-1
  concept: steady-under-pressure
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: choice
  prompt: Eight guests come at seven. At six, the oven stops working. What fits this lesson?
  options:
  - text: Check the fuse for five minutes, then cook something on the stove instead.
    correct: true
  - text: Go on trying to repair the oven until seven, and hope that nobody is hungry.
    note: There is no time limit and no plan B.
  - text: Tidy the living room first, since at least that is sure to work out all right.
    note: The food must be ready. The living room can wait.
  - text: Repair the oven, start a soup and set the table, all of it at the same time.
    note: One thing at a time. In a rush, three at once go wrong together.
  reference_answer: Food is what must be ready. The search has a limit, and there is a plan B.
  difficulty: 3
---

## Show the way, not only the end {#telling-a-hard-problem}
<!-- locator: Idea 1 -->
<!-- concept: telling-a-hard-problem -->
<!-- level: beginner -->

"Tell me about a hard problem that you solved." Ivo's first try:

"Some members could not log in to our club's app. It was really hard. I tried everything, and at some point it worked."

Second try:

"Some members could not log in, and it had begun on Monday. On Monday we had changed how names are saved. So I guessed that names with an accent were the problem. I tested two accounts, José and Jose. Only José failed. I repaired that one step, and tried ten more names."

Now you can follow Ivo's thinking.

**Telling a hard problem** means showing the way: what you knew, what you guessed, how you tested it, and what you found.

<!-- level: intermediate -->

The four parts, with one question each:

1. **Knew:** what had you seen for certain?
2. **Guessed:** what could explain it?
3. **Tested:** how did you check this one guess?
4. **Found:** what was the cause, and how do you know that it is gone?

A wrong guess may stay in: "I first thought of the network, but it was fine." It shows that you change your mind when a test says no.

It is like a math exercise: you show the steps, and not only the number at the end. Where that stops: in math, every step counts. Here, tell the two or three that changed your thinking, and leave out the rest.

<!-- level: advanced -->

What counts as hard? It was hard for *you*, at that time. Say in one sentence why: "The error came only for some people, and I could not see a pattern."

It need not be about code. A schedule that never fits, or a machine that stops every noon, works just as well.

Did the fault go away by itself? Then say so: "I never found the cause. So I added a log, to catch it next time." That is honest, and it still shows a way.

Did somebody else have the idea? Name them.

Be ready for "What else could it have been?" One other guess is enough, with the reason why you dropped it.


## What you did at four o'clock {#steady-under-pressure}
<!-- locator: Idea 2 -->
<!-- concept: steady-under-pressure -->
<!-- level: beginner -->

It is four in the afternoon. Tomorrow is the open day, and now nobody can log in to the app.

Ivo is nervous, and writes down what must work tomorrow: the login. The new colors can wait. Then Ivo tests one guess, until five at the latest.

At five, Ivo writes to the team: "The login is still broken. If it does not work by seven, we use lists on paper."

At half past six it works.

**Steady under pressure** means doing a few clear things when time is short: decide what must work, do one thing at a time, and tell others early.

It is like a cook in a rush: lower the heat, and one pan at a time.

<!-- level: intermediate -->

Four steps:

1. **Decide** what must work. The rest can wait.
2. **One thing at a time**, with a time limit.
3. **Tell others early**, with a plan B. At five they can still print lists. At midnight nobody can.
4. **Afterwards:** what do we change, so that it does not happen again?

In the interview, give your feelings one short sentence: "I was nervous." The rest is about what you did. "I never feel stress" is hard to believe.

Take care with hero stories. "I worked all night and saved everything" makes people ask: why did nobody else know?

Where the cook stops: the rush is over at ten. Some pressure lasts for months. Then you need less work or more help.

<!-- level: advanced -->

Can you simply decide to be calm? A review from 2019 looked at studies in which people learned to see their stress in another way, for example as something useful. On average, they reported somewhat less stress. Measured in the body, there was no clear difference, and the results varied a lot.

So we do not advise you to "stay calm". We advise steps, because you can do them while you are nervous.

This also helps in the interview itself. You may say: "Let me think for a moment." Then name the first step.

If pressure at work or in your studies makes you ill, that is no story to be proud of. Talk to somebody you trust, or to a doctor.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [The ideas of The Pragmatic Programmer](/pathways/pragmatic-programmer), lesson 4: finding a fault by evidence, one guess at a time.
- [Mind and Behaviour](/pathways/mind-and-behaviour), lesson 7: what stress does, and which kind of coping fits when.
- [Stress reappraisal interventions](https://pmc.ncbi.nlm.nih.gov/articles/PMC6392321/), Liu and others, 2019 (CC BY): 14 articles on seeing stress in another way, taken together.
