---
slug: regression-to-the-mean
title: Regression to the mean
objectives:
- Say what would have happened anyway
- Find the fair comparison for people picked at a low point
concepts:
- regression-to-the-mean
exercises:
- key: half-of-it-was-luck
  concept: regression-to-the-mean
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - Extreme results are part skill, part luck. Which part stays?
  - Take the distance from the average, keep the part that stays, and add it to the average.
  - 'Smaller case: average 10, now 20, half stays. 10 away, 5 stay: 15 next time.'
  parts:
  - kind: number
    ask: How far from the average was that, in points?
    right: 30
    reply: 90 − 60 = 30.
    slips:
    - t: 90
      note: That’s the result. Take the distance.
  - kind: number
    ask: What do you expect next time, in points?
    right: 72
    reply: 40% of 30 is 12, so 72.
    slips:
    - t: 90
      note: Then all of it would stay. Part of it was luck.
    - t: 60
      note: Then nothing would stay. 40% does.
  - kind: choice
    ask: What do you make of the change?
    right:
    - No one got worse, luck didn’t repeat
    wrong:
    - t: The pupil got lazy
      note: 72 is still above the usual 60.
    - t: The next test must be much harder than this one
      note: You don’t need that to explain it.
    reply: Part of the 90 was luck.
  prompt: A pupil gets 60 points on average. This time it’s 90. From experience, 40% of such a distance is still
    there the next time, the rest was luck.
  reference_answer: '30 away, 40% of that stays: 72 points.'
  difficulty: 2
- key: half-of-it-was-luck-2
  concept: regression-to-the-mean
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - Extreme results are part skill, part luck. Which part stays?
  - Take the distance from the average, keep the part that stays, and add it to the average.
  - 'Smaller case: average 10, now 20, half stays. 10 away, 5 stay: 15 next time.'
  parts:
  - kind: number
    ask: How far from the average was that, in loaves a day?
    right: 100
    reply: 200 − 100 = 100.
    slips: []
  - kind: number
    ask: What do you expect next time, in loaves a day?
    right: 150
    reply: 50% of 100 is 50, so 150.
    slips:
    - t: 100
      note: Then all of it would stay. Part of it was luck.
    - t: 200
      note: Then nothing would stay. 50% does.
  - kind: choice
    ask: What do you make of the change?
    right:
    - A bad day passed, nothing more
    wrong:
    - t: The new sign outside saved the shop
      note: Half of the distance goes away by itself.
    - t: Customers felt sorry
      note: You don’t need that to explain it.
    reply: Part of the 100 was bad luck.
  prompt: A shop sells 200 loaves a day on average. This time it’s 100. From experience, 50% of such a distance
    is still there the next time, the rest was luck.
  reference_answer: '100 away, 50% of that stays: 150 loaves a day.'
  difficulty: 2
  case_of: half-of-it-was-luck
- key: half-of-it-was-luck-3
  concept: regression-to-the-mean
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - Extreme results are part skill, part luck. Which part stays?
  - Take the distance from the average, keep the part that stays, and add it to the average.
  - 'Smaller case: average 10, now 20, half stays. 10 away, 5 stay: 15 next time.'
  parts:
  - kind: number
    ask: How far from the average was that, in minutes?
    right: 10
    reply: 50 − 40 = 10.
    slips:
    - t: 40
      note: That’s the result. Take the distance.
  - kind: number
    ask: What do you expect next time, in minutes?
    right: 48
    reply: 20% of 10 is 2, so 48.
    slips:
    - t: 40
      note: Then all of it would stay. Part of it was luck.
    - t: 50
      note: Then nothing would stay. 20% does.
  - kind: choice
    ask: What do you make of the change?
    right:
    - The great day was mostly luck
    wrong:
    - t: The runner overtrained
      note: 48 is still faster than usual.
    - t: The stopwatch is broken
      note: You don’t need that to explain it.
    reply: Only 2 of the 10 minutes stay.
  prompt: A runner needs 50 minutes on average. This time it’s 40. From experience, 20% of such a distance is still
    there the next time, the rest was luck.
  reference_answer: '10 away, 20% of that stays: 48 minutes.'
  difficulty: 2
  case_of: half-of-it-was-luck
- key: picked-at-the-edge
  concept: regression-to-the-mean
  kind: check
  dimension: application
  format: sort
  groups:
    Would have come closer anyway:
    - The 10 worst pupils of one test
    - The month with the most accidents
    No reason to expect that:
    - 10 pupils drawn by lot
  replies:
  - piece: 10 pupils drawn by lot
    note: They’re average already, give or take.
  prompt: You measure again. Who would come closer to the average on their own?
  reference_answer: Only if somebody was picked **because** the result was extreme. If chance or something else
    picked them, nothing pulls them back.
  difficulty: 2
- key: picked-at-the-edge-2
  concept: regression-to-the-mean
  kind: check
  dimension: application
  format: sort
  groups:
    Would have come closer anyway:
    - The best rookie of the season
    - Patients on their worst day
    No reason to expect that:
    - Patients on a day fixed in advance
  replies:
  - piece: Patients on a day fixed in advance
    note: That day wasn’t picked because it was bad.
  prompt: You measure again. Who would come closer to the average on their own?
  reference_answer: Only if somebody was picked **because** the result was extreme. If chance or something else
    picked them, nothing pulls them back.
  difficulty: 2
  case_of: picked-at-the-edge
- key: picked-at-the-edge-3
  concept: regression-to-the-mean
  kind: check
  dimension: application
  format: sort
  groups:
    Would have come closer anyway:
    - The top 5 shops of this week
    No reason to expect that:
    - All shops in the country
    - 5 shops on the same street
  replies:
  - piece: All shops in the country
    note: All of them together are the average.
  prompt: You measure again. Who would come closer to the average on their own?
  reference_answer: Only if somebody was picked **because** the result was extreme. If chance or something else
    picked them, nothing pulls them back.
  difficulty: 2
  case_of: picked-at-the-edge
- key: who-gets-the-credit
  concept: regression-to-the-mean
  kind: check
  dimension: application
  format: steps
  code:
  - shouts after the worst flights
  - 'next flight: mostly better'
  - praises after the best flights
  - 'next flight: mostly worse'
  solved:
  - Why these people, and why just then?
  - If somebody is picked at their worst moment, the next one is usually better.
  - 'Smaller case: you call the doctor on your worst day. Tomorrow is usually better, doctor or not.'
  parts:
  - kind: line
    ask: Tap the line that explains the change without any cause.
    right: 1
    miss: Which line says when there’s shouting?
    reply: After the worst flights, the next is usually better, whatever you do.
    isLog: true
  - kind: choice
    ask: What probably happened?
    right:
    - Both times, the next flight was more usual
    wrong:
    - t: Praise makes pilots careless
      note: You don’t need that to explain it.
    - t: Shouting helps pilots to concentrate better
      note: Perhaps. But they’d have got better anyway.
    reply: The worst and the best flights hold a lot of luck.
  - kind: choice
    ask: How would you find out whether it really works?
    right:
    - 'Draw lots after bad flights: shout or not'
    wrong:
    - t: Shout after good flights as well as bad ones
      note: Then they get worse, and you blame the shouting.
    - t: Ask the pilots what they prefer
      note: That doesn’t say how they fly.
    reply: Then both groups start at the same low point.
  prompt: 'A flight instructor: “Whoever I shout at flies better next time. Whoever I praise flies worse. So shout!”'
  reference_answer: The instructor learns the wrong lesson from luck. Lots after bad flights would show the truth.
  difficulty: 3
- key: who-gets-the-credit-2
  concept: regression-to-the-mean
  kind: check
  dimension: application
  format: steps
  code:
  - took the 10 worst crossings of 2025
  - put up cameras there
  - '2026: half as many accidents'
  - no others were counted
  solved:
  - Why these people, and why just then?
  - If somebody is picked at their worst moment, the next one is usually better.
  - 'Smaller case: you call the doctor on your worst day. Tomorrow is usually better, doctor or not.'
  parts:
  - kind: line
    ask: Tap the line that explains the change without any cause.
    right: 1
    miss: Which line says how the places were picked?
    reply: The worst ones of a single year.
    isLog: true
  - kind: choice
    ask: What probably happened?
    right:
    - Many would have got calmer anyway
    wrong:
    - t: Cameras halve accidents wherever they are
      note: Perhaps some of it. Nobody knows how much.
    - t: Drivers stayed away from them
      note: Possible. But first look at how they were picked.
    reply: In the worst year, bad luck was part of it.
  - kind: choice
    ask: How would you find out whether it really works?
    right:
    - Take the 20 worst, and draw lots for cameras
    wrong:
    - t: Put up 10 more at the next worst crossings
      note: Those get calmer on their own, too.
    - t: Wait another year
      note: You’d still have nothing to compare with.
    reply: Then you see what would have happened without.
  prompt: A town puts up speed cameras. “Accidents halved!”
  reference_answer: Picked at their worst. Part of the drop comes on its own.
  difficulty: 3
  case_of: who-gets-the-credit
- key: who-gets-the-credit-3
  concept: regression-to-the-mean
  kind: check
  dimension: application
  format: steps
  code:
  - bought on the day of worst pain
  - used for 7 days
  - 9 of 10 feel better
  - 'price: $19'
  solved:
  - Why these people, and why just then?
  - If somebody is picked at their worst moment, the next one is usually better.
  - 'Smaller case: you call the doctor on your worst day. Tomorrow is usually better, doctor or not.'
  parts:
  - kind: line
    ask: Tap the line that explains the change without any cause.
    right: 1
    miss: Which line says when people buy it?
    reply: Nobody buys ointment on a good day.
    isLog: true
  - kind: choice
    ask: What probably happened?
    right:
    - After the worst day, it usually gets better
    wrong:
    - t: The ointment works for 90% of people in pain
      note: How many get better without it? Nobody says.
    - t: People lie about their pain
      note: They do feel better. But why?
    reply: Pain comes and goes.
  - kind: choice
    ask: How would you find out whether it really works?
    right:
    - 'Lots: ointment or plain cream'
    wrong:
    - t: Sell it to 1,000 more people
      note: They’d feel better, too, with or without.
    - t: Use it for 14 days
      note: Then even more pain goes away by itself.
    reply: Then both groups start on their worst day.
  prompt: 'A back ointment: “9 of 10 feel better after a week!”'
  reference_answer: They buy it at the worst moment. Most would feel better after a week in any case.
  difficulty: 3
  case_of: who-gets-the-credit
- key: what-the-others-did
  concept: regression-to-the-mean
  kind: check
  dimension: application
  format: steps
  solved:
  - Both groups were picked at a low point. What do they have in common?
  - The others show what would have happened anyway. Subtract that.
  - 'Smaller case: with syrup 5 days fewer, without syrup 4 days fewer. The syrup brings 1.'
  parts:
  - kind: number
    ask: By how much did the group with help go up, in points?
    right: 18
    reply: 48 − 30 = 18.
    slips:
    - t: 48
      note: That’s where they ended. From where did they start?
  - kind: number
    ask: How much of it came without any help, in points?
    right: 14
    reply: 44 − 30 = 14.
    slips:
    - t: 0
      note: The others went from 30 to 44.
  - kind: choice
    ask: What’s the effect of the help?
    right:
    - 4 points
    wrong:
    - t: 18 points
      note: 14 of these came without tutoring.
    - t: 14 points
      note: That’s what came on its own.
    reply: 48 − 44 = 4.
  prompt: 'The 60 worst pupils score 30 points. Lots give half of them tutoring. Next time: 48 with, 44 without.'
  reference_answer: 14 of the 18 would have come anyway. The program brings 4.
  difficulty: 3
- key: what-the-others-did-2
  concept: regression-to-the-mean
  kind: check
  dimension: application
  format: steps
  solved:
  - Both groups were picked at a low point. What do they have in common?
  - The others show what would have happened anyway. Subtract that.
  - 'Smaller case: with syrup 5 days fewer, without syrup 4 days fewer. The syrup brings 1.'
  parts:
  - kind: number
    ask: By how much did the group with help go up, in orders?
    right: 11
    reply: 31 − 20 = 11.
    slips:
    - t: 31
      note: That’s where they ended. From where did they start?
  - kind: number
    ask: How much of it came without any help, in orders?
    right: 11
    reply: 31 − 20 = 11.
    slips:
    - t: 0
      note: The others went from 20 to 31.
  - kind: choice
    ask: What’s the effect of the help?
    right:
    - None that shows
    wrong:
    - t: 11 orders
      note: The others went up by 11 as well.
    - t: 5.5 orders
      note: Compare with the others, don’t halve.
    reply: 31 − 31 = 0.
  prompt: 'The 40 slowest shops take 20 orders a day. Lots give half of them a coach. A month later: 31 with, 31
    without.'
  reference_answer: 11 of the 11 would have come anyway. The program brings 0.
  difficulty: 3
  case_of: what-the-others-did
- key: what-the-others-did-3
  concept: regression-to-the-mean
  kind: check
  dimension: application
  format: steps
  solved:
  - Both groups were picked at a low point. What do they have in common?
  - The others show what would have happened anyway. Subtract that.
  - 'Smaller case: with syrup 5 days fewer, without syrup 4 days fewer. The syrup brings 1.'
  parts:
  - kind: number
    ask: By how much did the group with help go up, in leaves?
    right: 15
    reply: 25 − 10 = 15.
    slips:
    - t: 25
      note: That’s where they ended. From where did they start?
  - kind: number
    ask: How much of it came without any help, in leaves?
    right: 6
    reply: 16 − 10 = 6.
    slips:
    - t: 0
      note: The others went from 10 to 16.
  - kind: choice
    ask: What’s the effect of the help?
    right:
    - 9 leaves
    wrong:
    - t: 15 leaves
      note: 6 of these came without tonic.
    - t: 6 leaves
      note: That’s what came on its own.
    reply: 25 − 16 = 9.
  prompt: 'The 80 sickest plants have 10 green leaves. Lots give half of them a tonic. Then: 25 with, 16 without.'
  reference_answer: 6 of the 15 would have come anyway. The program brings 9.
  difficulty: 3
  case_of: what-the-others-did
- key: regress-recall-1
  concept: regression-to-the-mean
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  text: The {{worst}} week is part bad {{luck}}. The next one is usually more {{normal}}, with or without a cat.
  decoys:
  - best
  - extreme
  - cats
  prompt: “After our worst week ever I bought a lucky cat, and now it’s better!” Finish your answer.
  reference_answer: After the worst week, the next is usually better.
  difficulty: 1
- key: regress-recall-2
  concept: regression-to-the-mean
  kind: end_check
  stage: recall
  dimension: recall
  format: numeric
  answer: 110
  tolerance: 0
  unit: ''
  prompt: 'Usual: 100. This time: 140. A quarter of the distance stays. What do you expect next time?'
  reference_answer: A quarter of 40 is 10.
  difficulty: 1
- key: regress-apply-1
  concept: regression-to-the-mean
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 3
  tolerance: 0
  unit: pages
  prompt: The weakest readers go from 12 to 20 pages with a program, others just as weak go from 12 to 17. How many
    pages does the program bring?
  reference_answer: 20 − 17.
  difficulty: 2
- key: regress-apply-2
  concept: regression-to-the-mean
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  options:
  - text: It might have got better with the old one
    correct: true
  - text: The new coach is clearly better than the old one
    note: Compare with clubs that kept theirs.
  - text: The players lost on purpose
    note: You don’t need that to explain it.
  prompt: A football club fires its coach after five defeats. The new one wins twice. What do you think?
  reference_answer: After five defeats, it mostly gets better anyway.
  difficulty: 3
- key: regress-distinguish-1
  concept: regression-to-the-mean
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  groups:
    Says something:
    - Weakest 50, lots decide who gets help
    Says little:
    - Weakest 50, all of them get help
    - Only those who asked for help
  replies:
  - piece: Weakest 50, all of them get help
    note: Nobody shows what would have happened without.
  prompt: Two groups improve. Where does it say something about the help?
  reference_answer: Only if others, picked in the same way, went without.
  difficulty: 3
- key: regress-transfer-1
  concept: regression-to-the-mean
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  options:
  - text: No, extremes just come closer to the average
    correct: true
  - text: Yes, a little with each generation
    note: And very short parents have taller children. It evens out.
  - text: No, the children were just measured wrongly
    note: They measure right.
  prompt: Very tall parents have tall children, but usually not quite as tall. Does humanity shrink?
  reference_answer: Very tall people also have shorter parents.
  difficulty: 3
- key: regress-connect-1
  concept: regression-to-the-mean
  kind: end_check
  stage: connect
  dimension: synthesis
  format: fix
  code: true
  lines:
  - start = 30
  - helped, others = 48, 44
  - effect = helped - start
  - print(effect)
  wrong: 2
  fix: effect = helped - others
  decoys:
  - effect = others - start
  - effect = helped - 30
  replies:
  - piece: effect = others - start
    note: That’s what came on its own.
  prompt: 'Lots gave help to the first group. The code should print what the help brings: 4. Fix the wrong line.'
  reference_answer: Compare with the others, not with the start.
  difficulty: 3
---

## Nobody knows anything {#part-1}
<!-- locator: Idea 1 -->
<!-- concept: regression-to-the-mean -->
<!-- short -->

A test in a language that nobody here speaks. Everybody guesses.

<!-- figure: 1 -->

### Off to tutoring
<!-- figure: 2 -->

### “It works!”
<!-- figure: 3 -->

<!-- task: half-of-it-was-luck -->

<!-- task: picked-at-the-edge -->

## Who gets the credit? {#part-2}
<!-- locator: Idea 2 -->
<!-- concept: regression-to-the-mean -->
<!-- short -->

<!-- task: who-gets-the-credit -->

<!-- task: what-the-others-did -->

### Tell a friend
After the worst comes the **usual**, and after the best as well. Whoever does something just then gets the credit, or the blame.

Next puzzle: a tutoring program with real pupils and a proud report. This time, **you** have to check it.

## Why extremes don’t stay {#full-1}
<!-- locator: Full text -->

500 pupils guess 10 questions each. On average they get 5 right. About 1 in 20 gets 2 or fewer. These few are sent to tutoring, where they learn nothing at all. A week later they guess again, and get about 5.

It looks like a success. But nothing happened. They’d been picked **because** they had bad luck, and next time they had usual luck.

With real pupils, part of it is skill, and skill stays. So they don’t come back to the average of all, but closer to it. The more luck there is in a result, the more it comes back. This is **regression to the mean**.

You meet it wherever somebody acts at an extreme moment: a new coach after five defeats, an ointment on the worst day, a camera at the crossing with the most accidents. Afterward it’s better, and somebody takes the credit.

The remedy: pick all the extreme ones, and let lots decide who gets help. Those without help show you what would have happened anyway.

## Where it stops working {#full-2}
<!-- locator: Full text -->

It’s about people or things **picked for being extreme**. If you measure a whole class twice, the class average doesn’t move by itself.

And it isn’t a force that pulls everybody to the middle. Others become extreme next time. There are as many very good and very bad results as before, just from other people.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Stopping rules and regression to the mean](https://www.statisticsdonewrong.com/regression.html) from Statistics Done Wrong, a free book by Alex Reinhart.
