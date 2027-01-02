---
slug: only-the-lowest-scorers
title: The tutoring that looked like a success
objectives:
- Check a success story
- Plan a test that would settle it
concepts:
- claim-and-evidence
exercises:
- key: the-proud-report
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  code:
  - 'May: 400 pupils tested, average 62'
  - the 40 lowest sent to tutoring
  - 'May: these 40 had 34 points'
  - 'June: these 40 have 50 points'
  - 'June: all others not tested'
  solved:
  - Who was picked for the program, and by what?
  - What would have happened without it? Look for anybody who shows you that.
  - 'Smaller case: ten people throw a dice. Those with a 1 get tea. Next throw: better! Thanks to the tea?'
  parts:
  - kind: choice
    ask: 'Your claim: what do these numbers show?'
    right:
    - Part of this would have come anyway
    wrong:
    - t: Tutoring brings 16 points for weak pupils
      note: How much would they have gained without it? Nobody knows.
    - t: Tutoring does harm
      note: They went up. That’s no sign of harm.
    reply: Now show it.
  - kind: line
    ask: 'Your evidence: tap the line that backs you up.'
    right: 2
    miss: Which line says how they were picked?
    reply: Picked for a low score, and part of that was bad luck.
    isLog: true
  - kind: number
    ask: How far below the average of all were these 40 in May, in points?
    right: 28
    reply: 62 − 34 = 28. So there was a lot of room to come back.
    slips:
    - t: 34
      note: That’s their score. All had 62.
    - t: 16
      note: That’s how much they gained.
  - kind: choice
    ask: What would prove you wrong?
    right:
    - Others just as weak, without help, stay at 34
    wrong:
    - t: The 40 pupils liked the lessons
      note: Liking isn’t learning.
    - t: Next year’s 40 lowest go up by 16 points as well
      note: They would in either case.
    reply: Then nothing comes back on its own, and the 16 points are the tutoring.
  prompt: 'A school is proud of its tutoring: “Our weakest pupils went up by 16 points!” The principal wants to
    pay for twice as many places.'
  reference_answer: The lowest were picked, and the lowest usually come back a bit. How much the tutoring adds,
    nobody can see.
  difficulty: 4
- key: the-proud-report-2
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  code:
  - 'January: bills of 3,000 homes'
  - '50 highest bills: visit by advisor'
  - 'January: these 50 paid $240'
  - 'March: these 50 pay $202'
  - 'March: other homes not looked at'
  solved:
  - Who was picked for the program, and by what?
  - What would have happened without it? Look for anybody who shows you that.
  - 'Smaller case: after the coldest day it gets warmer, with or without new socks.'
  parts:
  - kind: choice
    ask: 'Your claim: what do these numbers show?'
    right:
    - Part of this would have come anyway
    wrong:
    - t: The advice saves $38 a month per home
      note: And without advice? Nobody looked.
    - t: The homes cheated
      note: Nothing here says so.
    reply: Now show it.
  - kind: line
    ask: 'Your evidence: tap the line that backs you up.'
    right: 2
    miss: Which line says how they were picked?
    reply: The highest bills of one cold month.
    isLog: true
  - kind: number
    ask: What’s the drop in % of the January bill? Round to whole %.
    right: 16
    reply: 38 ÷ 240 ≈ 16%.
    slips:
    - t: 38
      note: Those are dollars.
    - t: 19
      note: Divide by the January bill.
  - kind: choice
    ask: What would prove you wrong?
    right:
    - Homes just as high, without a visit, stay at $240
    wrong:
    - t: The 50 homes praise the advisor
      note: Praise isn’t a lower bill.
    - t: He visits 50 more with high bills, and they drop
      note: They go down in either case.
    reply: Then the $38 are his.
  prompt: 'An energy advisor: “I visited the 50 homes with the highest bills. Now they pay $38 less a month!”'
  reference_answer: The highest in January, and it’s warmer in March. Without homes that had no visit, nobody can
    see what the advice adds.
  difficulty: 4
  case_of: the-proud-report
- key: the-proud-report-3
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  code:
  - 'week 1: 20,000 players'
  - gift for 500 who played least
  - 'week 1: these 500 played 1 hour'
  - 'week 2: these 500 play 6 hours'
  - 'week 2: others 9 hours, as before'
  solved:
  - Who was picked for the program, and by what?
  - What would have happened without it? Look for anybody who shows you that.
  - 'Smaller case: whoever ate nothing yesterday eats more today, with or without a coupon.'
  parts:
  - kind: choice
    ask: 'Your claim: what do these numbers show?'
    right:
    - Part of this would have come anyway
    wrong:
    - t: The gift brings 5 more hours of playing
      note: Many had just been on vacation in week 1.
    - t: The gift keeps them from playing
      note: They play more now. But why?
    reply: Now show it.
  - kind: line
    ask: 'Your evidence: tap the line that backs you up.'
    right: 2
    miss: Which line says how they were picked?
    reply: Played least, in a single week.
    isLog: true
  - kind: number
    ask: How many hours below the others are they still, in week 2?
    right: 3
    reply: 9 − 6 = 3. They came closer, and didn’t quite arrive.
    slips:
    - t: 5
      note: That’s how much they gained.
    - t: 6
      note: That’s how much they play.
  - kind: choice
    ask: What would prove you wrong?
    right:
    - Others with 1 hour and no gift stay at 1 hour
    wrong:
    - t: Players thank you for the gift
      note: Nice, but not more hours.
    - t: The others stay at 9 hours in the week after that
      note: They weren’t picked for a bad week.
    reply: Then nobody comes back by themselves, and it’s the gift.
  prompt: 'A game studio: “We sent a gift to players who had their worst week. They play 5 hours more now!”'
  reference_answer: Picked in their worst week. Whoever was on vacation comes back anyway.
  difficulty: 4
  case_of: the-proud-report
- key: a-fair-plan
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  code:
  - test all pupils in May
  - send the 40 lowest to tutoring
  - test them again in June
  - compare May with June
  solved:
  - Somebody has to show what happens without the program.
  - Who would be a fair comparison? People picked in the same way, by lots.
  - 'Smaller case: ten coughing people. Five get syrup by lots, five don’t.'
  parts:
  - kind: line
    ask: Which line has to change?
    right: 2
    miss: Which line leaves nobody to compare with?
    reply: If all 40 go, nobody shows what happens without.
    isLog: true
  - kind: fix
    ask: Your change.
    text: '{{lots: 20 of the 40 lowest go}}'
    tiles:
    - t: the 20 lowest go, the next 20 don’t
      note: Then the groups are different from the start.
    - t: the 40 lowest go, the 40 best don’t
      note: The best come down by themselves. That’s no comparison.
    reply: Both groups picked for the same reason, and split by chance.
    typed: []
    slips: []
  - kind: order
    ask: Put the new plan in order.
    right:
    - Test all, and take the 40 lowest
    - 'Draw lots: 20 get tutoring now'
    - Test all 40 again in June
    - Compare the two groups of 20
    wrong: []
    slips: []
    reply: Pick, draw, test, compare.
  prompt: 'Next year, the school wants to know for sure. Its plan:'
  reference_answer: Lots among the 40 lowest. The other 20 get tutoring right after the test.
  difficulty: 4
- key: a-fair-plan-2
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  code:
  - look at the bills of all homes
  - visit the 50 highest
  - look at their bills in March
  - compare January with March
  solved:
  - Somebody has to show what happens without the program.
  - Who would be a fair comparison? People picked in the same way, by lots.
  - 'Smaller case: ten thirsty plants. Five get the tonic by lots, and all get the same rain.'
  parts:
  - kind: line
    ask: Which line has to change?
    right: 2
    miss: Which line leaves nobody to compare with?
    reply: If all 50 get a visit, nobody shows what happens without.
    isLog: true
  - kind: fix
    ask: Your change.
    text: '{{lots: visit 25 of the 50 highest}}'
    tiles:
    - t: visit those who ask for it
      note: Those want to save anyway.
    - t: visit 50 homes with low bills as well
      note: They’re different, and they’ll go up by themselves.
    reply: Same high bills, split by chance.
    typed: []
    slips: []
  - kind: order
    ask: Put the new plan in order.
    right:
    - Find the 50 highest bills
    - Draw lots for 25 visits
    - Look at all 50 bills in March
    - Compare visited with not visited
    wrong: []
    slips: []
    reply: Pick, draw, measure, compare.
  prompt: 'The energy advisor wants to know for sure. The plan:'
  reference_answer: Lots among the 50 highest. March is equally warm for both halves.
  difficulty: 4
  case_of: a-fair-plan
- key: a-fair-plan-3
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  code:
  - find 500 who hardly played
  - give all of them a gift
  - count their hours in week 2
  - compare week 1 with week 2
  solved:
  - Somebody has to show what happens without the program.
  - Who would be a fair comparison? People picked in the same way, by lots.
  - 'Smaller case: ten people who skipped lunch. Five get a coupon by lots. Who eats more in the evening?'
  parts:
  - kind: line
    ask: Which line has to change?
    right: 2
    miss: Which line leaves nobody to compare with?
    reply: If all get a gift, nobody shows what happens without.
    isLog: true
  - kind: fix
    ask: Your change.
    text: '{{a coin decides who gets the gift}}'
    tiles:
    - t: only active players get the gift
      note: Then you learn nothing about the 500.
    - t: whoever clicks first gets the gift
      note: Whoever clicks is back already.
    reply: Same bad week, split by chance.
    typed: []
    slips: []
  - kind: order
    ask: Put the new plan in order.
    right:
    - Find 500 who hardly played
    - 'Toss a coin for each: gift or not'
    - Count hours for all 500
    - Compare with and without a gift
    wrong: []
    slips: []
    reply: Pick, toss, count, compare.
  prompt: 'The game studio wants to know for sure. Its plan:'
  reference_answer: A coin for each of the 500. Vacations end in both halves.
  difficulty: 4
  case_of: a-fair-plan
- key: tutor-incident-recall-1
  concept: claim-and-evidence
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  text: They were picked for a {{bad}} year. Without the course, many would have had {{fewer}}, too. Give it to
    half of them, by {{lots}}.
  decoys:
  - good
  - age
  - more
  prompt: “The 30 worst drivers took our course and had fewer accidents after it!” Finish your answer.
  reference_answer: Picked at the worst moment, and nobody to compare with.
  difficulty: 1
- key: tutor-incident-recall-2
  concept: claim-and-evidence
  kind: end_check
  stage: recall
  dimension: recall
  format: order
  items:
  - How were these people picked?
  - What happened to others like them?
  - What’s left after subtracting that?
  - How would lots settle it?
  prompt: Somebody reports a success. Put your questions in order.
  reference_answer: How picked, what anyway, what’s left.
  difficulty: 2
- key: tutor-incident-apply-1
  concept: claim-and-evidence
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 4
  tolerance: 0
  unit: points
  prompt: Tutored pupils go up by 13 points, equally weak ones without tutoring by 9. How many of the 13 points
    come from the tutoring?
  reference_answer: 13 − 9.
  difficulty: 2
- key: tutor-incident-distinguish-1
  concept: claim-and-evidence
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  groups:
    Fair:
    - Others of the lowest, left out by lots
    Not fair:
    - The 40 best
    - Parents who said no to tutoring
  replies:
  - piece: Parents who said no to tutoring
    note: They may differ in many ways.
  prompt: Who’s a fair comparison for the 40 lowest who got tutoring?
  reference_answer: Picked in the same way, and split by chance.
  difficulty: 3
- key: tutor-incident-transfer-1
  concept: claim-and-evidence
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  options:
  - text: Little, it might have gone anyway
    correct: true
  - text: It works, since you felt it yourself
    note: You felt that the pain went. Not why.
  - text: It doesn’t work
    note: You don’t know that either.
  prompt: You have a headache, take a tablet, and two hours later it’s gone. What do you know about the tablet?
  reference_answer: Most headaches go away by themselves.
  difficulty: 3
- key: tutor-incident-connect-1
  concept: claim-and-evidence
  kind: end_check
  stage: connect
  dimension: synthesis
  format: fix
  code: true
  lines:
  - with_help = [34, 50]
  - without = [34, 45]
  - gain = with_help[1] - with_help[0]
  - print(gain)
  wrong: 2
  fix: gain = with_help[1] - without[1]
  decoys:
  - gain = without[1] - without[0]
  - gain = with_help[1] - 62
  replies:
  - piece: gain = without[1] - without[0]
    note: That’s what came on its own.
  prompt: 'The code should print how much of the gain is really due to tutoring: 5. Fix the wrong line.'
  reference_answer: Gain with help minus gain without.
  difficulty: 3
---

## A proud report {#part-1}
<!-- locator: Idea 1 -->
<!-- concept: claim-and-evidence -->
<!-- short -->

16 points more! The newspaper is coming on Friday. You have until then to look at the numbers.

Nobody lied. Still, the report doesn’t show what everybody reads in it. Say why, show the line, and say what would prove you wrong.

<!-- task: the-proud-report -->

<!-- task: a-fair-plan -->

### Case closed
The tutoring may be excellent. The report just can’t show it, because **nobody** was left without. Next year, lots decide who goes first.

## What the report can’t show {#full-1}
<!-- locator: Full text -->

In May, 400 pupils were tested, with an average of 62 points. The 40 lowest had 34 and got tutoring. In June, they had 50. “16 points more!”

But they’d been picked because of their low scores. Part of that was skill, and part was a bad day, a headache, unlucky questions. Bad luck doesn’t come back just because you were picked. So they’d have gone up without tutoring as well. By 3 points or by 15? The report can’t say, because nobody was tested who stayed without.

The plan for next year: take the 40 lowest again, and draw lots for 20 places. Test all 40 in June. Whatever the group with tutoring is ahead by comes from the tutoring, or from luck. The others get their places right after the test.

The claim could be wrong. If equally weak pupils without help stay at 34, nothing comes back by itself, and the 16 points are due to the tutoring.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Stopping rules and regression to the mean](https://www.statisticsdonewrong.com/regression.html) from Statistics Done Wrong, a free book by Alex Reinhart.
