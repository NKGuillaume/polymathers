---
slug: obstacles-and-small-steps
title: Obstacles and small steps
objectives:
- Tell what you did when something that you could not change stood in your way
- Show with a few numbers how you got better in small steps
concepts:
- getting-past-obstacles
- small-steady-improvement
exercises:
- key: getting-past-obstacles-recall-1
  concept: getting-past-obstacles
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: Something stands in your way. Which two things do you keep apart?
  typed: true
  text: What you cannot {{change}}, and what you can still {{do}}.
  decoys:
  - forget
  - sing
  accept:
  - - Alter
    - Change
    - Control
    - Influence
    - alter
    - control
    - influence
  - - Do
    - Try
    - Use
    - try
    - use
  reference_answer: Iris could not make the repair faster, but could still draw and use the library.
  difficulty: 1
- key: getting-past-obstacles-recall-2
  concept: getting-past-obstacles
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: '"I was just unlucky." How much room does bad luck get in your story?'
  typed: true
  text: One {{sentence}}. After that, you tell the {{steps}} that you took.
  decoys:
  - hour
  - jokes
  accept:
  - - Line
    - Sentence
    - line
  - - Actions
    - Step
    - Steps
    - Things
    - actions
    - step
    - things
  reference_answer: If the story ends with bad luck, we learn nothing about you.
  difficulty: 1
- key: getting-past-obstacles-apply-1
  concept: getting-past-obstacles
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: '"Tell me about an obstacle." The only camera of your film group broke, one day before filming. Which
    answer is best?'
  options:
  - text: '"The repair took a week. So we filmed with two phones the next day."'
    correct: true
  - text: '"That was so unlucky. With the camera, it would have been great."'
    note: The story ends with bad luck. What did you do?
  - text: '"I was angry for days, as nobody had taken care of the camera."'
    note: This looks for a guilty person. Which step was still open?
  - text: '"I always think positively, because there is a way for everything."'
    note: Which way did you find? This is only a claim.
  reference_answer: One sentence for what you could not change, and then a step that was open.
  difficulty: 2
- key: small-steady-improvement-recall-1
  concept: small-steady-improvement
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: You practise a little each day. How do you find out whether it helps?
  typed: true
  text: You do the same {{test}} each time, and write down the {{number}}.
  decoys:
  - party
  - weather
  accept:
  - - Check
    - Exercise
    - Measurement
    - Task
    - Test
    - check
    - exercise
    - measurement
    - task
  - - Count
    - Number
    - Numbers
    - Result
    - Results
    - Score
    - count
    - numbers
    - result
    - results
    - score
  reference_answer: Iris typed one page each Sunday, and counted the errors.
  difficulty: 1
- key: small-steady-improvement-recall-2
  concept: small-steady-improvement
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: This week was worse than last week. What do you look at before you give up?
  typed: true
  text: At the {{whole}} line, and not at one single {{week}}.
  decoys:
  - empty
  - friend
  accept:
  - - Complete
    - Entire
    - Full
    - Whole
    - complete
    - entire
    - full
  - - Day
    - Number
    - Point
    - Result
    - Week
    - day
    - number
    - point
    - result
  reference_answer: Iris had 17 errors in week three, after 16. The line still went down.
  difficulty: 1
- key: small-steady-improvement-apply-1
  concept: small-steady-improvement
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: 'Iris counted the errors on one page, on six Sundays: 20, 16, 17, 12, 10, 8. How many percent fewer errors
    were there in the last week than in the first?'
  answer: 60
  tolerance: 0
  unit: percent
  reference_answer: $20 - 8 = 12$ fewer errors, and 12 of 20 is 60%. The 20 from the first week is the number to
    compare with.
  difficulty: 2
- key: small-steady-improvement-connect-1
  concept: small-steady-improvement
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: Which answer gets past an obstacle, and also shows small steps with a number?
  options:
  - text: '"The gym closed, so I ran each day. 5 km took 40 minutes, and now 33."'
    correct: true
  - text: '"The gym closed, so I ran each day. After some time, I felt really fit."'
    note: You got past the obstacle. But "really fit" is not a number.
  - text: '"5 km took me 40 minutes, and later 33. Then the gym closed, sadly."'
    note: A number, but then the story ends with bad luck.
  - text: '"The gym closed, which was bad luck. Next year I will start again."'
    note: The story ends with bad luck, and there is no number.
  reference_answer: A step that was still open, repeated each day, with a first and a last number.
  difficulty: 3
- key: getting-past-obstacles-do-1
  concept: getting-past-obstacles
  kind: check
  dimension: application
  format: sort
  prompt: Your concert is in two weeks, and the hall has to close. What can you not change, and what can you still
    do?
  groups:
    Cannot change:
    - The repair of the roof takes until June
    - The city owns the hall, and has closed it
    Can still do:
    - Ask the school for its gym
    - Play outside in the yard
  replies:
  - piece: The repair of the roof takes until June
    note: You cannot make it faster. One sentence is enough.
  - piece: The city owns the hall, and has closed it
    note: This is not yours to decide.
  - piece: Ask the school for its gym
    note: You can do this today.
  - piece: Play outside in the yard
    note: This is another way to the same concert.
  reference_answer: One sentence for the first two. The story is in the other two.
  difficulty: 2
- key: getting-past-obstacles-do-2
  concept: getting-past-obstacles
  kind: check
  dimension: application
  format: order
  prompt: 'Use the order of this lesson: the obstacle, what you could not change, what was still open, your step,
    the end.'
  items:
  - The paint for our exhibition did not arrive.
  - I called, but it could not come any sooner.
  - What we still had was a pile of old newspapers.
  - So I suggested paper pictures, and four others joined in.
  - We opened on time, with twelve pictures.
  reference_answer: The paint is still missing at the end, and the exhibition is open.
  difficulty: 2
- key: getting-past-obstacles-solve-3
  concept: getting-past-obstacles
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: '"Tell me about an obstacle." One line only blames bad luck. Find it and fix it.'
  lines:
  - On the day of our fair, the power went out in the hall.
  - That was just bad luck, and it could happen to anybody.
  - Out there, we needed no lamps, and took only cash.
  - By four, we had sold everything.
  wrong: 1
  fix: I could not repair it, so we moved the tables outside.
  decoys:
  - Such things always happen to me, of all people.
  - The power company really did a bad job that day.
  replies:
  - piece: Such things always happen to me, of all people.
    note: This is bad luck again. Why are you outside in the next line?
  - piece: The power company really did a bad job that day.
    note: This blames somebody else. What did you do?
  reference_answer: Now we know how you came to be "out there".
  difficulty: 2
- key: small-steady-improvement-do-1
  concept: small-steady-improvement
  kind: check
  dimension: application
  format: sort
  prompt: Is it a small step that is repeated, or one big effort?
  groups:
    Small and often:
    - Five minutes of guitar each morning
    - One page of Spanish after each lunch
    One big effort:
    - A whole weekend of practice before the test
    - Twelve hours of tidying, once a year
  replies:
  - piece: Five minutes of guitar each morning
    note: It is small, and it has a fixed time.
  - piece: One page of Spanish after each lunch
    note: It is small, and it has a fixed time.
  - piece: A whole weekend of practice before the test
    note: This is a lot at once, and then nothing.
  - piece: Twelve hours of tidying, once a year
    note: This is a lot at once, and then nothing.
  reference_answer: The first two you can do even on a bad day.
  difficulty: 2
- key: small-steady-improvement-do-2
  concept: small-steady-improvement
  kind: check
  dimension: application
  format: blanks
  prompt: You want to learn 300 words of a language. Complete the plan.
  text: I learn {{ten words}} each day, always {{after breakfast}}. Every Sunday, I {{test myself on 20 words}},
    and write down the number.
  decoys:
  - all 300 words
  - when I feel like it
  reference_answer: A small step, a fixed time, and the same test each time.
  difficulty: 2
- key: small-steady-improvement-solve-3
  concept: small-steady-improvement
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: '"How did you get faster at the till?" One line should show the progress, but does not. Find it and fix
    it.'
  lines:
  - For a month, I practised five minutes before each shift.
  - After some time, it felt a lot better.
  - In week two I was slower, as I had tried a new way.
  - Then I went back to the old way, and got faster again.
  wrong: 1
  fix: 'Each Friday I timed ten sales: first 9 minutes, now 6.'
  decoys:
  - I always try to get better at all that I do.
  - My boss is a friendly person, and was pleased.
  replies:
  - piece: I always try to get better at all that I do.
    note: This is a claim. How could somebody check it?
  - piece: My boss is a friendly person, and was pleased.
    note: This is praise from a friendly person. How much faster were you?
  reference_answer: The same test each Friday, with a first and a last number.
  difficulty: 2
- key: getting-past-obstacles-distinguish-1
  concept: getting-past-obstacles
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Iris had no laptop for two weeks. Is it a step of Iris's own, or would it be good luck?
  groups:
    A step of one's own:
    - I asked in three libraries for a computer
    - I drew all the screens on paper first
    Good luck:
    - A friend happened to have a spare laptop
    - The teacher gave everybody one more week
  replies:
  - piece: I asked in three libraries for a computer
    note: Iris did something, and could have left it.
  - piece: I drew all the screens on paper first
    note: Iris did something, and could have left it.
  - piece: A friend happened to have a spare laptop
    note: It was there without a step of Iris's own. Say so openly.
  - piece: The teacher gave everybody one more week
    note: The teacher decided that, for everybody.
  reference_answer: Tell good luck openly, but build the story on your own steps.
  difficulty: 3
- key: getting-past-obstacles-transfer-1
  concept: getting-past-obstacles
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: choice
  prompt: You are in a town that you do not know, your phone is dead, and you have to get to the station. What fits
    this lesson?
  options:
  - text: Look for a map at a bus stop, and ask somebody for the way.
    correct: true
  - text: Press the button of the phone again and again, as it may still start.
    note: This is the one thing that you cannot change now.
  - text: Think about why you did not charge the phone in the hotel last night.
    note: That is over. Which step is open now?
  - text: Wait on the corner until somebody who knows you happens to come by.
    note: That is hoping for good luck. Which step is yours?
  reference_answer: The phone stays dead. The map and the people are still there.
  difficulty: 3
- key: small-steady-improvement-distinguish-1
  concept: small-steady-improvement
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Errors on one page, week by week. Is it only one bad week, or does this step no longer help?
  groups:
    Only one bad week:
    - 20, 16, 17, 12, 10
    - 30, 24, 20, 23, 15
    The step no longer helps:
    - 15, 16, 15, 15, 16
    - 12, 12, 13, 12, 12
  replies:
  - piece: 20, 16, 17, 12, 10
    note: It goes up once, and the whole line goes down.
  - piece: 30, 24, 20, 23, 15
    note: It goes up once, and the whole line goes down.
  - piece: 15, 16, 15, 15, 16
    note: After five weeks, the number is where it began. Change the step.
  - piece: 12, 12, 13, 12, 12
    note: After five weeks, the number is where it began. Change the step.
  reference_answer: Look at the whole line. Compare the first numbers with the last ones.
  difficulty: 3
- key: small-steady-improvement-transfer-1
  concept: small-steady-improvement
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: choice
  prompt: You would like to read more books. Which plan fits this lesson?
  options:
  - text: Five pages each evening in bed, and each Sunday I note the page number.
    correct: true
  - text: One whole book next weekend, and after that I will see how it goes on.
    note: This is one big effort. What happens in the week after?
  - text: I read when there is some time left, and I try to think of it often.
    note: There is no fixed time, and no number.
  - text: I buy ten good books today, so that I always have one lying next to me.
    note: Buying is not reading. Which small step do you repeat?
  reference_answer: A small step, a fixed time, and a number once a week.
  difficulty: 3
---

## What is still open? {#getting-past-obstacles}
<!-- locator: Idea 1 -->
<!-- concept: getting-past-obstacles -->
<!-- level: beginner -->

In the middle of a project, Iris's laptop breaks. The repair takes two weeks. First try at the story:

"I was just unlucky. So the project was late."

Second try:

"I could not make the repair faster. But I still had paper, and the library's computers. In the first week I drew all the screens on paper. In the second I wrote the code in the library. I told my teacher at once, and was on time."

**Getting past an obstacle** means: keep what you cannot change apart from what you can still do, and take the next step that is open.

It is like a tree across your path. You cannot lift it, but you can walk around it.

<!-- level: intermediate -->

Four questions:

1. **What can I not change?** The repair takes two weeks.
2. **What can I still do?** Look for more than one thing.
3. **Which step is open today?** Draw the first screen.
4. **Who should know, or could help?** Asking for help is a step too.

Bad luck exists. Give it one sentence, and then tell the steps that you took. If the story ends there, we learn nothing about you.

Did good luck help as well? Then say so: "A friend happened to have a spare laptop." Your own steps still count.

Where the tree stops: sometimes there is no way around. Then turn back early, and say so.

<!-- level: advanced -->

In lesson 15, you found a cause, and then the problem was gone. Here, the obstacle stays, and you work beside it.

Not every obstacle is yours to get past alone. Too little money, an illness or an unfair rule is not a test of your character. You need not tell such things.

Take care with "I went on although I was ill". It sounds brave, but many listeners will ask themselves why nobody helped.

And if nothing worked? "I tried two ways, and neither was good enough. So after a week I told the group that we had to make it smaller." That is a complete story too.


## Ten minutes a day {#small-steady-improvement}
<!-- locator: Idea 2 -->
<!-- concept: small-steady-improvement -->
<!-- level: beginner -->

Iris types reports in a lab, and makes many typing errors. "How do you get better at something?" First try:

"I always try to improve."

Second try:

"I practised typing for ten minutes each morning. Every Sunday I typed one page and counted the errors. In the first week there were 20, and in the sixth there were 8."

Here are all six Sundays: 20, 16, 17, 12, 10, 8.

**Small, steady improvement** means: one small step that you repeat often, and a number that shows whether it helps.

It is like climbing a tower. You count the steps, and do not stare at the top.

<!-- level: intermediate -->

Four parts:

1. **A small step**, so small that you do it even on a bad day.
2. **A fixed time**, such as "each morning".
3. **The same test each time.** One page, on Sunday. Write the number down.
4. **Look at the whole line**, and not at one single week.

Where the tower stops: there, each step leads up. Here, some weeks go the wrong way. In week three, Iris made one error more than the week before. The whole line still goes down.

Has the number not moved for weeks? Then change the step.

In the interview, tell the step, the time, and the first and last number. The bad week may stay in.

<!-- level: advanced -->

Does it help to write the numbers down? A review from 2016 put together 138 studies with nearly 20,000 people. Those who were asked to track their progress did better at reaching their goals, on average. It helped more if they wrote it down, or if others could see it.

Watch what the number leaves out. You also make fewer errors if you type very slowly. So Iris wrote down the minutes for the page too.

And do not claim too much. Six numbers from one person are not a proof. Perhaps the last page was easier. "I think that the practice helped" is honest.

Ten minutes a day sounds like little. In six weeks, it is seven hours.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Does monitoring goal progress promote goal attainment?](https://pubmed.ncbi.nlm.nih.gov/26479070/), Harkin and others, 2016: 138 studies on keeping track of your own progress, taken together (summary).
- [Meditations](/pathways/meditations), lesson 2: the old idea that what stands in the way can become material.
