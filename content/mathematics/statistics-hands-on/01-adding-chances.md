---
slug: adding-chances
title: Adding chances
objectives:
- Find the chance of “one or the other” without counting anyone twice
- Find the chance of “both” by taking a share of a share
- Say what two numbers can’t tell you about their overlap
concepts:
- adding-chances
- multiplying-chances
exercises:
- key: reach-of-two
  concept: adding-chances
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - Add the two shares.
  - Who got counted twice? Take them off once.
  - Everybody together is 100%.
  - 'Smaller case: of 10 people, 5 dance, 4 sing, 2 do both. 5 + 4 − 2 = 7 do something, and 3 do neither.'
  parts:
  - kind: number
    ask: What share does at least one of the two, in %?
    right: 75
    reply: 50 + 45 − 20 = 75.
    slips:
    - t: 95
      note: The 20% who do both are in there twice.
    - t: 55
      note: That leaves out everyone who does both. They do at least one, too.
    - t: 50
      note: Some of the others do the second thing only.
  - kind: number
    ask: And what share does neither, in %?
    right: 25
    reply: 100 − 75 = 25.
    slips:
    - t: 75
      note: That’s the share that does something. Who is left?
    - t: 5
      note: That takes the people who do both away twice.
  prompt: 50% of your users water on Monday, 45% water on Friday, and 20% do both.
  reference_answer: 50 + 45 − 20 = 75% do at least one, so 25% do neither.
  difficulty: 2
- key: reach-of-two-2
  concept: adding-chances
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - Add the two shares.
  - Who got counted twice? Take them off once.
  - Everybody together is 100%.
  - 'Smaller case: of 10 people, 5 dance, 4 sing, 2 do both. 5 + 4 − 2 = 7 do something, and 3 do neither.'
  parts:
  - kind: number
    ask: What share does at least one of the two, in %?
    right: 60
    reply: 35 + 40 − 15 = 60.
    slips:
    - t: 75
      note: The 15% who do both are in there twice.
    - t: 45
      note: That leaves out everyone who does both. They do at least one, too.
    - t: 40
      note: Some of the others do the second thing only.
  - kind: number
    ask: And what share does neither, in %?
    right: 40
    reply: 100 − 60 = 40.
    slips:
    - t: 60
      note: That’s the share that does something. Who is left?
    - t: 25
      note: That takes the people who do both away twice.
  prompt: 35% of your users follow you on Instagram, 40% follow you on TikTok, and 15% do both.
  reference_answer: 35 + 40 − 15 = 60% do at least one, so 40% do neither.
  difficulty: 2
  case_of: reach-of-two
- key: reach-of-two-3
  concept: adding-chances
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - Add the two shares.
  - Who got counted twice? Take them off once.
  - Everybody together is 100%.
  - 'Smaller case: of 10 people, 5 dance, 4 sing, 2 do both. 5 + 4 − 2 = 7 do something, and 3 do neither.'
  parts:
  - kind: number
    ask: What share does at least one of the two, in %?
    right: 75
    reply: 60 + 25 − 10 = 75.
    slips:
    - t: 85
      note: The 10% who do both are in there twice.
    - t: 65
      note: That leaves out everyone who does both. They do at least one, too.
    - t: 60
      note: Some of the others do the second thing only.
  - kind: number
    ask: And what share does neither, in %?
    right: 25
    reply: 100 − 75 = 25.
    slips:
    - t: 75
      note: That’s the share that does something. Who is left?
    - t: 15
      note: That takes the people who do both away twice.
  prompt: 60% of your visitors scroll to the end, 25% play the video, and 10% do both.
  reference_answer: 60 + 25 − 10 = 75% do at least one, so 25% do neither.
  difficulty: 2
  case_of: reach-of-two
- key: can-you-just-add
  concept: adding-chances
  kind: check
  dimension: application
  format: sort
  groups:
    Just add:
    - From Canada, or from Mexico
    - Signs up today, or never
    Take the overlap off:
    - From Canada, or on a phone
    - Signs up, or plays the video
  replies:
  - piece: From Canada, or on a phone
    note: Somebody in Canada can be on a phone. They’d be counted twice.
  - piece: Signs up today, or never
    note: Nobody can do both of these.
  prompt: You want the chance of “one or the other”. Can you just add the two chances? One visitor arrives.
  reference_answer: Can both happen at once? If not, just add. If so, the overlap is counted twice.
  difficulty: 2
- key: can-you-just-add-2
  concept: adding-chances
  kind: check
  dimension: application
  format: sort
  groups:
    Just add:
    - Has exactly 1 plant, or exactly 2
    - First opens it in May, or in June
    Take the overlap off:
    - Has a cactus, or a fern
    - Opens it in May, or in June
  replies:
  - piece: Opens it in May, or in June
    note: Plenty of people open it in both months.
  - piece: First opens it in May, or in June
    note: There’s only one first time.
  prompt: You want the chance of “one or the other”. Can you just add the two chances? One user opens the app.
  reference_answer: Can both happen at once? If not, just add. If so, the overlap is counted twice.
  difficulty: 2
  case_of: can-you-just-add
- key: can-you-just-add-3
  concept: adding-chances
  kind: check
  dimension: application
  format: sort
  groups:
    Just add:
    - Opened within an hour, or never opened
    - Sent at 8:00, or sent at 9:00
    Take the overlap off:
    - Opened, or answered
    - Sent at 8:00, or opened
  replies:
  - piece: Opened, or answered
    note: Whoever answers has opened it, too.
  - piece: Sent at 8:00, or sent at 9:00
    note: One message is sent once.
  prompt: You want the chance of “one or the other”. Can you just add the two chances? One message goes out.
  reference_answer: Can both happen at once? If not, just add. If so, the overlap is counted twice.
  difficulty: 2
  case_of: can-you-just-add
- key: how-big-is-the-overlap
  concept: adding-chances
  kind: check
  dimension: application
  format: steps
  solved:
  - The sum is too big. By how much?
  - What’s too much was counted twice.
  - 'Exactly one: at least one, without those who do both.'
  - 'Smaller case: of 10 people, 6 and 7 do one thing each, and all 10 do something. 6 + 7 = 13, so 3 were counted
    twice.'
  parts:
  - kind: number
    ask: What share does both, in %?
    right: 25
    reply: 55 + 60 − 90 = 25 were counted twice.
    slips:
    - t: 115
      note: That’s the sum. It can’t be more than everybody who does something.
    - t: 5
      note: The gap between the two groups doesn’t say how far they overlap.
    - t: 10
      note: That’s the share that does neither.
  - kind: number
    ask: What share does exactly one of them, in %?
    right: 65
    reply: 90 − 25 = 65.
    slips:
    - t: 90
      note: This still holds the people who do both.
    - t: 30
      note: That’s only the first thing without the second. The other way counts too.
  prompt: 'A question to your users: 55% grow herbs, 60% grow flowers, and 90% do at least one of the two.'
  reference_answer: '55 + 60 = 115, but only 90 do at least one. So 25% were counted twice: they do both. 65% do
    exactly one.'
  difficulty: 2
- key: how-big-is-the-overlap-2
  concept: adding-chances
  kind: check
  dimension: application
  format: steps
  solved:
  - The sum is too big. By how much?
  - What’s too much was counted twice.
  - 'Exactly one: at least one, without those who do both.'
  - 'Smaller case: of 10 people, 6 and 7 do one thing each, and all 10 do something. 6 + 7 = 13, so 3 were counted
    twice.'
  parts:
  - kind: number
    ask: What share does both, in %?
    right: 25
    reply: 70 + 50 − 95 = 25 were counted twice.
    slips:
    - t: 120
      note: That’s the sum. It can’t be more than everybody who does something.
    - t: 20
      note: The gap between the two groups doesn’t say how far they overlap.
    - t: 5
      note: That’s the share that does neither.
  - kind: number
    ask: What share does exactly one of them, in %?
    right: 70
    reply: 95 − 25 = 70.
    slips:
    - t: 95
      note: This still holds the people who do both.
    - t: 45
      note: That’s only the first thing without the second. The other way counts too.
  prompt: 'Your app counts: 70% use it in the morning, 50% use it at night, and 95% do at least one of the two.'
  reference_answer: '70 + 50 = 120, but only 95 do at least one. So 25% were counted twice: they do both. 70% do
    exactly one.'
  difficulty: 2
  case_of: how-big-is-the-overlap
- key: how-big-is-the-overlap-3
  concept: adding-chances
  kind: check
  dimension: application
  format: steps
  solved:
  - The sum is too big. By how much?
  - What’s too much was counted twice.
  - 'Exactly one: at least one, without those who do both.'
  - 'Smaller case: of 10 people, 6 and 7 do one thing each, and all 10 do something. 6 + 7 = 13, so 3 were counted
    twice.'
  parts:
  - kind: number
    ask: What share does both, in %?
    right: 10
    reply: 45 + 30 − 65 = 10 were counted twice.
    slips:
    - t: 75
      note: That’s the sum. It can’t be more than everybody who does something.
    - t: 15
      note: The gap between the two groups doesn’t say how far they overlap.
    - t: 35
      note: That’s the share that does neither.
  - kind: number
    ask: What share does exactly one of them, in %?
    right: 55
    reply: 65 − 10 = 55.
    slips:
    - t: 65
      note: This still holds the people who do both.
    - t: 35
      note: That’s only the first thing without the second. The other way counts too.
  prompt: 'A question to your users: 45% have a balcony, 30% have a garden, and 65% do at least one of the two.'
  reference_answer: '45 + 30 = 75, but only 65 do at least one. So 10% were counted twice: they do both. 55% do
    exactly one.'
  difficulty: 2
  case_of: how-big-is-the-overlap
- key: step-by-step
  concept: multiplying-chances
  kind: check
  dimension: application
  format: steps
  solved:
  - Work with messages, not with percentages.
  - Each share counts only those who got that far.
  - At the end, divide by everybody.
  - 'Smaller case: half of 100 open, so 50. A tenth of those click, so 5. That’s 5% of the 100.'
  parts:
  - kind: number
    ask: How many get through the first two steps?
    right: 200
    reply: 50% of 2,000 is 1,000, and 20% of 1,000 is 200.
    slips:
    - t: 1000
      note: That’s after the first step. There’s one more.
    - t: 400
      note: The 20% are a share of those who got that far, not of all 2,000.
    - t: 1400
      note: Adding can only make a group larger. Each step makes it smaller.
  - kind: number
    ask: What share of all 2,000 gets to the end, in %?
    right: 1
    reply: 10% of 200 is 20, and 20 of 2,000 is 1%.
    slips:
    - t: 10
      note: That’s the share of those who reached the last step.
    - t: 20
      note: That’s how many messages. Divide by 2,000.
    - t: 0.01
      note: That’s right as a fraction. Write it in %.
  prompt: You send 2,000 messages. 50% are opened. Of those, 20% lead to a click. Of those, 10% end in a sign-up.
  reference_answer: 2,000 → 1,000 → 200 → 20. That’s 1% of all messages.
  difficulty: 2
- key: step-by-step-2
  concept: multiplying-chances
  kind: check
  dimension: application
  format: steps
  solved:
  - Work with messages, not with percentages.
  - Each share counts only those who got that far.
  - At the end, divide by everybody.
  - 'Smaller case: half of 100 open, so 50. A tenth of those click, so 5. That’s 5% of the 100.'
  parts:
  - kind: number
    ask: How many get through the first two steps?
    right: 200
    reply: 40% of 1,000 is 400, and 50% of 400 is 200.
    slips:
    - t: 400
      note: That’s after the first step. There’s one more.
    - t: 500
      note: The 50% are a share of those who got that far, not of all 1,000.
    - t: 900
      note: Adding can only make a group larger. Each step makes it smaller.
  - kind: number
    ask: What share of all 1,000 gets to the end, in %?
    right: 1
    reply: 5% of 200 is 10, and 10 of 1,000 is 1%.
    slips:
    - t: 5
      note: That’s the share of those who reached the last step.
    - t: 10
      note: That’s how many messages. Divide by 1,000.
    - t: 0.01
      note: That’s right as a fraction. Write it in %.
  prompt: You send 1,000 messages. 40% are opened. Of those, 50% lead to a click. Of those, 5% end in a sign-up.
  reference_answer: 1,000 → 400 → 200 → 10. That’s 1% of all messages.
  difficulty: 2
  case_of: step-by-step
- key: step-by-step-3
  concept: multiplying-chances
  kind: check
  dimension: application
  format: steps
  solved:
  - Work with messages, not with percentages.
  - Each share counts only those who got that far.
  - At the end, divide by everybody.
  - 'Smaller case: half of 100 open, so 50. A tenth of those click, so 5. That’s 5% of the 100.'
  parts:
  - kind: number
    ask: How many get through the first two steps?
    right: 900
    reply: 60% of 5,000 is 3,000, and 30% of 3,000 is 900.
    slips:
    - t: 3000
      note: That’s after the first step. There’s one more.
    - t: 1500
      note: The 30% are a share of those who got that far, not of all 5,000.
    - t: 4500
      note: Adding can only make a group larger. Each step makes it smaller.
  - kind: number
    ask: What share of all 5,000 gets to the end, in %?
    right: 9
    reply: 50% of 900 is 450, and 450 of 5,000 is 9%.
    slips:
    - t: 50
      note: That’s the share of those who reached the last step.
    - t: 450
      note: That’s how many messages. Divide by 5,000.
    - t: 0.09
      note: That’s right as a fraction. Write it in %.
  prompt: You send 5,000 messages. 60% are delivered on time. Of those, 30% are opened. Of those, 50% lead to a
    click.
  reference_answer: 5,000 → 3,000 → 900 → 450. That’s 9% of all messages.
  difficulty: 2
  case_of: step-by-step
- key: two-roads-to-a-sign-up
  concept: multiplying-chances
  kind: check
  dimension: application
  format: steps
  solved:
  - Start with 100 visitors and split them.
  - Multiply inside each group.
  - Nobody is in both groups, so the two results can be added.
  - 'Smaller case: 5 of 10 use a phone, 2 of them buy. 5 don’t, 1 of them buys. 2 + 1 = 3 of 10.'
  parts:
  - kind: number
    ask: Of 100 visitors, how many use a phone and sign up?
    right: 10
    reply: 25% of 40 is 10.
    slips:
    - t: 25
      note: That’s 25% of everybody. Only 40 of the 100 count here.
    - t: 65
      note: “And” makes a group smaller, so adding can’t be right.
  - kind: number
    ask: What share of all visitors signs up, in %?
    right: 16
    reply: '10 from the first group and 6 from the second: 16 of 100.'
    slips:
    - t: 35
      note: These two shares are of different groups. Turn them into people first.
    - t: 17.5
      note: The halfway number would need two groups of the same size.
    - t: 10
      note: That’s one group only. The others count as well.
    - t: 6
      note: That’s one group only. The others count as well.
  prompt: 40% of visitors use a phone, and 25% of them sign up. Of the 60% who use a computer, 10% sign up.
  reference_answer: '25% of 40 is 10, and 10% of 60 is 6. Nobody is in both groups, so add: 16%.'
  difficulty: 2
- key: two-roads-to-a-sign-up-2
  concept: multiplying-chances
  kind: check
  dimension: application
  format: steps
  solved:
  - Start with 100 visitors and split them.
  - Multiply inside each group.
  - Nobody is in both groups, so the two results can be added.
  - 'Smaller case: 5 of 10 use a phone, 2 of them buy. 5 don’t, 1 of them buys. 2 + 1 = 3 of 10.'
  parts:
  - kind: number
    ask: Of 100 visitors, how many come from an ad and come back?
    right: 3
    reply: 10% of 30 is 3.
    slips:
    - t: 10
      note: That’s 10% of everybody. Only 30 of the 100 count here.
    - t: 40
      note: “And” makes a group smaller, so adding can’t be right.
  - kind: number
    ask: What share of all visitors comes back, in %?
    right: 31
    reply: '3 from the first group and 28 from the second: 31 of 100.'
    slips:
    - t: 50
      note: These two shares are of different groups. Turn them into people first.
    - t: 25
      note: The halfway number would need two groups of the same size.
    - t: 3
      note: That’s one group only. The others count as well.
    - t: 28
      note: That’s one group only. The others count as well.
  prompt: 30% of visitors come from an ad, and 10% of them come back. Of the 70% who come from a friend, 40% come
    back.
  reference_answer: '10% of 30 is 3, and 40% of 70 is 28. Nobody is in both groups, so add: 31%.'
  difficulty: 2
  case_of: two-roads-to-a-sign-up
- key: two-roads-to-a-sign-up-3
  concept: multiplying-chances
  kind: check
  dimension: application
  format: steps
  solved:
  - Start with 100 visitors and split them.
  - Multiply inside each group.
  - Nobody is in both groups, so the two results can be added.
  - 'Smaller case: 5 of 10 use a phone, 2 of them buy. 5 don’t, 1 of them buys. 2 + 1 = 3 of 10.'
  parts:
  - kind: number
    ask: Of 100 visitors, how many see the short page and buy?
    right: 4
    reply: 5% of 80 is 4.
    slips:
    - t: 5
      note: That’s 5% of everybody. Only 80 of the 100 count here.
    - t: 85
      note: “And” makes a group smaller, so adding can’t be right.
  - kind: number
    ask: What share of all visitors buys, in %?
    right: 8
    reply: '4 from the first group and 4 from the second: 8 of 100.'
    slips:
    - t: 25
      note: These two shares are of different groups. Turn them into people first.
    - t: 12.5
      note: The halfway number would need two groups of the same size.
    - t: 4
      note: That’s one group only. The others count as well.
  prompt: 80% of visitors see the short page, and 5% of them buy. Of the 20% who see the long page, 20% buy.
  reference_answer: '5% of 80 is 4, and 20% of 20 is 4. Nobody is in both groups, so add: 8%.'
  difficulty: 2
  case_of: two-roads-to-a-sign-up
- key: reach-report
  concept: adding-chances
  kind: check
  dimension: application
  format: steps
  code:
  - email, push, both = 40, 30, 12
  - reached = email + push
  - 'print(reached)   # 70'
  solved:
  - Work the right answer out by hand first.
  - Say what each name holds, and in which unit.
  - Follow the numbers line by line until they part.
  - 'Smaller case: 5 opened one, 5 the other, and 5 both. Then it’s the same 5 people: 5 + 5 − 5.'
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 2
    miss: 'Count by hand: 40, and then only the new people from the push message. Which line does something else?'
    reply: Line 2 counts 12 people twice.
  - kind: fix
    ask: Fix it.
    text: reached = email + push {{- both}}
    tiles:
    - t: + both
      note: Now they’re counted three times.
    - t: '- 2 * both'
      note: 'That removes them altogether: 46 people opened exactly one.'
    reply: 40 + 30 − 12 = 58.
    typed:
    - reached = push + email - both
    - reached = email - both + push
    - reached = email + (push - both)
    slips:
    - t: reached = email
      note: That forgets everyone who opened only the push message.
  - kind: choice
    ask: When would line 2 have been right?
    right:
    - If nobody had opened both
    wrong:
    - t: If everybody had opened both
      note: Then the sum would be twice too big.
    - t: If the two groups were the same size
      note: Size isn’t the trouble. The same people are in both.
    reply: No overlap, nothing to take off.
  prompt: 40 people opened the email, 30 the push message, and 12 opened both. The report claims that you reached
    70.
  reference_answer: 'The 12 who opened both are in the 40 and in the 30. Take them off once: 58.'
  difficulty: 2
- key: reach-report-2
  concept: adding-chances
  kind: check
  dimension: application
  format: steps
  code:
  - scroll, click, both = 50, 30, 10
  - either = scroll + click - both
  - neither = 100 - scroll - click
  - 'print(neither)   # 20'
  solved:
  - Work the right answer out by hand first.
  - Say what each name holds, and in which unit.
  - Follow the numbers line by line until they part.
  - 'Smaller case: 5 opened one, 5 the other, and 5 both. Then it’s the same 5 people: 5 + 5 − 5.'
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 3
    miss: 'Work out line 2 first: 70 do something. What should line 3 do with that?'
    reply: Line 3 takes the 10 who do both away twice.
  - kind: fix
    ask: Fix it.
    text: neither = 100 - {{either}}
    tiles:
    - t: both
      note: That’s everyone except those who do both.
    - t: (either + both)
      note: The 10 who do both are taken off twice again.
    reply: 100 − 70 = 30.
    typed:
    - neither = 100 - (scroll + click - both)
    - neither = 100 - scroll - click + both
    slips:
    - t: neither = either - 100
      note: Turn it around. You can’t have fewer than 0 people.
  - kind: choice
    ask: Why was 20 too few?
    right:
    - 10 people were taken away twice
    wrong:
    - t: 10 people were left out of both groups
      note: All 100 are there. Some were taken away too often.
    - t: Line 2 is too small
      note: 50 + 30 − 10 = 70 is right.
    reply: They scroll and they click, and each time they were taken off.
  prompt: 50 of 100 visitors scroll, 30 click, 10 do both. How many do neither? The code says 20.
  reference_answer: 70 people do something, so 30 do nothing. Line 3 took off those who do both twice.
  difficulty: 2
  case_of: reach-report
- key: reach-report-3
  concept: adding-chances
  kind: check
  dimension: application
  format: steps
  code:
  - email, push, both = 45, 25, 20
  - reached = email + push - both
  - 'print(reached)   # 50'
  solved:
  - Work the right answer out by hand first.
  - Say what each name holds, and in which unit.
  - Follow the numbers line by line until they part.
  - 'Smaller case: 5 opened one, 5 the other, and 5 both. Then it’s the same 5 people: 5 + 5 − 5.'
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 0
    miss: Work it out by hand and compare. Sometimes the code is right.
    reply: Nothing’s wrong here.
  - kind: choice
    ask: How do you know it’s fine?
    right:
    - The 20 are still in there, once
    wrong:
    - t: The code ran without an error
      note: Broken code often runs without one too.
    - t: 20 people is too few to matter
      note: 20 of 50 is a lot. But they aren’t missing.
    reply: 45 from the email, and 5 new ones from the push message.
  prompt: '45 opened the email, 25 the push message, 20 both. A tester says: “The report lost 20 people! 45 + 25
    is 70.”'
  reference_answer: 20 people opened both, so they’re in both numbers. 45 + 25 − 20 = 50 counts each person once.
  difficulty: 2
  case_of: reach-report
- key: add-recall-1
  concept: adding-chances
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  text: 70% is right only if {{nobody}} opened both. If 10% did, you reached {{60%}}, because they were counted
    {{twice}}.
  decoys:
  - everybody
  - 80%
  - once
  prompt: 'A colleague writes: “40% opened the email, 30% the push message, so we reached 70%.” Finish your answer.'
  reference_answer: 70% is right only if nobody opened both. Everybody who did was counted twice.
  difficulty: 1
- key: add-recall-2
  concept: adding-chances
  kind: end_check
  stage: recall
  dimension: recall
  format: numeric
  answer: 55
  tolerance: 0
  unit: '%'
  prompt: A chance of 35% and a chance of 20% never happen together. What is the chance of one or the other, in
    %?
  reference_answer: 'Nothing is counted twice, so add: 55%.'
  difficulty: 1
- key: add-apply-1
  concept: adding-chances
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 35
  tolerance: 0
  unit: '%'
  prompt: 65% of your users have a cat or a dog. 40% have a cat, and 10% have both. What share has a dog, in %?
  reference_answer: 65 − 40 = 25% have only a dog. With the 10% who have both, that’s 35%.
  difficulty: 2
- key: add-distinguish-1
  concept: adding-chances
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  groups:
    Can be true:
    - 30% like both
    - Everybody likes at least one
    Can’t be true:
    - Nobody likes both
    - 55% like both
  replies:
  - piece: Nobody likes both
    note: Then 110% of the class would like something.
  - piece: 55% like both
    note: Only 50% like coffee at all.
  prompt: In a class, 60% like tea and 50% like coffee. What can be true, and what can’t?
  reference_answer: 60 + 50 is 110, so at least 10% like both. And both can’t be more than the 50% who like coffee.
  difficulty: 3
- key: add-transfer-1
  concept: adding-chances
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  answer: 25
  tolerance: 0
  unit: songs
  prompt: A playlist has 80 songs. 30 are in Spanish, 45 are from this year, and 20 are both. How many songs are
    neither?
  reference_answer: 30 + 45 − 20 = 55 songs are at least one of the two, so 25 are neither.
  difficulty: 3
- key: multiply-recall-1
  concept: multiplying-chances
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  text: That can’t be. Whoever does both has {{clicked}}, so it’s at most {{30%}}. To get the real number, ask what
    share of {{those who clicked}} signed up.
  decoys:
  - signed up
  - 45%
  - all visitors
  prompt: 30% of visitors click. A report says that 45% “click and sign up”. Finish your answer.
  reference_answer: Whoever does both has clicked, so it can’t be more than 30%.
  difficulty: 1
- key: multiply-recall-2
  concept: multiplying-chances
  kind: end_check
  stage: recall
  dimension: recall
  format: numeric
  answer: 10
  tolerance: 0
  unit: '%'
  prompt: What is 20% of 50%, in %?
  reference_answer: 20% of 50 is 10.
  difficulty: 1
- key: multiply-apply-1
  concept: multiplying-chances
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 40
  tolerance: 0
  unit: '%'
  prompt: 12% of all visitors click and then sign up. 30% of visitors click. What share of those who click signs
    up, in %?
  reference_answer: '12 of every 30 who click sign up: 12 ÷ 30 = 40%.'
  difficulty: 2
- key: multiply-distinguish-1
  concept: multiplying-chances
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  groups:
    Multiply:
    - Opens the message, and then clicks
    - Gets to the shop, and then buys
    Add:
    - Buys on the phone, or on the computer
    - Comes from an ad, or from a friend
  replies:
  - piece: Opens the message, and then clicks
    note: Only a part of those who open it click.
  - piece: Buys on the phone, or on the computer
    note: One purchase happens on one of the two.
  prompt: Add or multiply?
  reference_answer: Steps that follow each other are multiplied. Separate groups that lead to the same end are added.
  difficulty: 3
- key: multiply-transfer-1
  concept: multiplying-chances
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  answer: 72
  tolerance: 0
  unit: '%'
  prompt: A goalkeeper saves 20% of penalties. The other team puts 90% of its penalties on goal. What share of its
    penalties goes in, in %?
  reference_answer: 'Of 100 penalties, 90 are on goal. The keeper lets 80% of those in: 72.'
  difficulty: 3
- key: multiply-connect-1
  concept: multiplying-chances
  kind: end_check
  stage: connect
  dimension: synthesis
  format: fix
  code: true
  lines:
  - phone = 60
  - other = 100 - phone
  - total = 20 + 10
  - print(total)
  wrong: 2
  fix: total = phone * 0.2 + other * 0.1
  decoys:
  - total = (phone + other) * 0.3
  - total = phone * 0.2 * other * 0.1
  replies:
  - piece: total = phone * 0.2 * other * 0.1
    note: Nobody is in both groups. Their sign-ups are added, not multiplied.
  prompt: 60% of visitors use a phone and 20% of them sign up. Of the others, 10% sign up. The code should print
    16. Fix the wrong line.
  reference_answer: 'Each share counts for its own group: 20% of 60 is 12, and 10% of 40 is 4.'
  difficulty: 3
---

## Who was counted twice? {#add}
<!-- locator: Idea 1 -->
<!-- concept: adding-chances -->
<!-- short -->

You run **Sprout**, an app that reminds people to water their plants. Soon you’ll test two sign-up pages against each other. First, how do chances add up?

<!-- figure: 1 -->

### Push the groups together
100 people. “Or” always means at least one, and both is fine.

<!-- figure: 2 -->

### When a sum is too big
Back to your guess.

<!-- figure: 3 -->

<!-- task: reach-of-two -->

<!-- task: can-you-just-add -->

<!-- task: how-big-is-the-overlap -->

## A share of a share {#multiply}
<!-- locator: Idea 2 -->
<!-- concept: multiplying-chances -->
<!-- short -->

### Click, then sign up
To sign up from an ad, somebody has to click first.

<!-- figure: 1 -->

### The report that added
“And” is a different question from “or”.

<!-- figure: 2 -->

<!-- task: step-by-step -->

<!-- task: two-roads-to-a-sign-up -->

## Find it, fix it, say why {#together}
<!-- locator: Idea 3 -->
<!-- concept: adding-chances -->
<!-- short -->

### What two numbers can’t tell
60 of 100 people open your email, and 50 open your push message. Nobody counted how many open both.

<!-- figure: 4 -->

<!-- task: reach-report -->

### Tell a friend
“Or”: add, and take off whoever was counted twice. “And”: take a share of a share, so multiply.

Next puzzle: to multiply, you needed the share among those who **clicked**. When is the share of everybody good enough?

## Adding without counting twice {#full-add}
<!-- locator: Full text -->

A chance is a share: 40% means 40 of every 100. So you can work out chances by counting people.

“A or B” means at least one of the two. Add the two groups, and everybody who is in both gets counted twice. Take them off once: **chance of A or B = chance of A + chance of B − chance of both.** If 40% open the email, 30% the push message and 15% both, you reach 40 + 30 − 15 = 55%.

If both can’t happen at once, there’s no overlap, and you just add. One visit comes from Canada or from Mexico, never from both.

Everybody together is 100%. So the share that does neither is 100% minus the share that does at least one.

## Multiplying step by step {#full-multiply}
<!-- locator: Full text -->

“A and then B” is a share of a share. If 50% of visitors click, and 20% of those who click sign up, then 20% of 50% do both: 10%. Multiply, and the result is never larger than either step.

The second share has to be a share of **those who got that far**. 20% of those who clicked isn’t the same as 20% of everybody.

When two separate roads lead to the same end, multiply along each road and add the results. 40% come by phone and a quarter of them sign up: 10%. 60% come by computer and 10% of them sign up: 6%. In all, 16%.

## Where it stops working {#full-limits}
<!-- locator: Full text -->

Without the overlap, you can’t say how many you reach. 60% and 50% could be anything from 60% to 100% together. You only know that at least 10% do both, because nothing can go past 100%.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Two basic rules of probability](https://openstax.org/books/introductory-statistics-2e/pages/3-3-two-basic-rules-of-probability) in Introductory Statistics 2e by OpenStax, a free textbook.
- [Seeing Theory](https://seeing-theory.brown.edu/basic-probability/index.html) by Brown University, chances you can play with.
