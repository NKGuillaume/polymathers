---
slug: fine-average-angry-letters
title: A fine average, angry letters
objectives:
- Say what a true average can hide
- Point to the line that shows it
- Choose the number to watch after the fix
concepts:
- claim-and-evidence
exercises:
- key: fine-average-full-inbox
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  code:
  - average   8 minutes
  - median    3 minutes
  - goal      below 10 minutes
  - p95      70 minutes
  - letters   40 angry ones
  solved:
  - The average is true. So what can it hide?
  - Look for the line that shows a group or a tail, not one more average.
  - 'Smaller case: ten waits, nine of 1 minute and one of 31. The average is 4, and one person is furious.'
  parts:
  - kind: choice
    ask: 'Your claim: what’s going on?'
    right:
    - A few people wait very long
    wrong:
    - t: Everybody waits a little too long
      note: Half of them wait 3 minutes or less.
    - t: People write angry letters for no reason
      note: Possible, but the numbers offer something better.
    - t: The average was worked out wrongly
      note: It can be right and still hide them.
    reply: Now show it.
  - kind: line
    ask: 'Your evidence: tap the line that backs you up.'
    right: 4
    miss: You need a line about the longest waits. “p95” is the 95th percentile.
    reply: 5 of 100 people wait 70 minutes or more.
    isLog: true
  - kind: number
    ask: 800 people wrote this week. About how many waited 70 minutes or more?
    right: 40
    reply: 5% of 800 is 40. Just as many as the angry letters.
    slips:
    - t: 760
      note: That’s how many waited less.
    - t: 70
      note: That’s the minutes.
    - t: 5
      note: That’s the percentage. Take it of 800.
  - kind: choice
    ask: What would prove you wrong?
    right:
    - Angry people got quick answers
    wrong:
    - t: The average goes up next week
      note: That wouldn’t say who is angry, or why.
    - t: More than 40 letters come next week
      note: That fits your claim as well.
    reply: Then it isn’t the waiting.
  prompt: 'Support waits are “fine”: 8 minutes on average. Still, 40 angry letters came this week.'
  reference_answer: The average of 8 is true. But 5% wait 70 minutes or more, and that’s 40 people.
  difficulty: 4
- key: fine-average-full-inbox-2
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  code:
  - average   2.0 s, all countries
  - visits    1,000 a day
  - Peru      11.0 s on average
  - goal      below 3 s
  - server    no errors
  solved:
  - The average is true. So what can it hide?
  - Look for the line that shows a group or a tail, not one more average.
  - 'Smaller case: 9 friends pay \$1 and one pays \$11. On average \$2, and nobody paid that.'
  parts:
  - kind: choice
    ask: 'Your claim: what’s going on?'
    right:
    - A small group has a slow page
    wrong:
    - t: The page is slow for everybody
      note: The average over all is 2 seconds.
    - t: Users from Peru are less patient than others
      note: Nothing here measures patience.
    - t: The server is broken
      note: It reports no errors.
    reply: Now show it.
  - kind: line
    ask: 'Your evidence: tap the line that backs you up.'
    right: 3
    miss: You need a line about one group, not about everybody.
    reply: 11 seconds, hidden in an average of 2.
    isLog: true
  - kind: number
    ask: 100 of the 1,000 visits are from Peru. What’s the average of the other 900, in seconds?
    right: 1
    reply: '2,000 − 1,100 = 900 seconds for 900 visits: 1 each.'
    slips:
    - t: 2
      note: That’s the average of all, Peru included.
    - t: 9
      note: 'That’s the difference. Take the total seconds instead: 2,000 in all, 1,100 from Peru.'
  - kind: choice
    ask: What would prove you wrong?
    right:
    - With a fast page, Peru gives up as well
    wrong:
    - t: Users from Chile, the country next door, give up, too
      note: Maybe it’s slow there as well. That would fit.
    - t: The average drops to 1.9 seconds
      note: That says nothing about Peru.
    reply: Then speed isn’t the reason.
  prompt: The page loads in 2 seconds on average. Still, many users from Peru give up.
  reference_answer: 900 fast visits hide 100 slow ones. Averages over everybody can’t show what happens to a small
    group.
  difficulty: 4
  case_of: fine-average-full-inbox
- key: fine-average-full-inbox-3
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  code:
  - average   5 cups a day
  - needs     5 cups a day
  - Mon to Wed   0, 0, 0 cups
  - Thu       20 cups
  - battery   full
  solved:
  - The average is true. So what can it hide?
  - Look for the line that shows a group or a tail, not one more average.
  - 'Smaller case: no food on Monday and six meals on Tuesday: 3 a day on average, and you feel sick twice.'
  parts:
  - kind: choice
    ask: 'Your claim: what’s going on?'
    right:
    - It gets nothing for days, then far too much
    wrong:
    - t: 5 cups are too few for this fern
      note: The second line says 5 is right.
    - t: The battery is empty
      note: It’s full, says the last line.
    - t: The pump stopped for good
      note: It gave 20 cups on Thursday.
    reply: Now show it.
  - kind: line
    ask: 'Your evidence: tap the line that backs you up.'
    right: 3
    miss: You need a line about single days.
    reply: Three dry days, then a flood.
    isLog: true
  - kind: number
    ask: What did the pump give on average from Monday to Thursday?
    right: 5
    reply: 20 ÷ 4 = 5. The average is right, and the fern still dies.
    slips:
    - t: 20
      note: That’s Thursday alone. Share it out over 4 days.
    - t: 0
      note: Three days were 0. Thursday wasn’t.
  - kind: choice
    ask: What would prove you wrong?
    right:
    - A fern with 5 cups daily dies
    wrong:
    - t: The average drops to 4 cups
      note: That’s about the average again, not about single days.
    - t: The pump gets a new battery
      note: The battery was full.
    reply: Then the uneven days aren’t the reason.
  prompt: The pump gives 5 cups a day on average, just what the fern needs. The fern is dying.
  reference_answer: 0, 0, 0 and 20 is 5 on average. The fern lives through days, not through averages.
  difficulty: 4
  case_of: fine-average-full-inbox
- key: pick-the-number-to-watch
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  code:
  - day     3 min, 720 letters
  - night  53 min, 80 letters
  - average  8 min, all letters
  solved:
  - Which number would have warned you?
  - Change what hurts those people, then look at their number, not at the average.
  - 'Smaller case: a class average of 80, and two children with 20. Watch these two.'
  parts:
  - kind: line
    ask: Which line shows the trouble?
    right: 2
    miss: Which group waits?
    reply: 80 letters wait 53 minutes on average.
    isLog: true
  - kind: fix
    ask: Your fix.
    text: from now on, {{one person also answers at night}}
    tiles:
    - t: daytime answers get a minute faster
      note: The average drops, and the night still waits.
    - t: the goal for the average is 12 minutes
      note: That moves the goal, not the wait.
    reply: That reaches the people who wait.
    typed: []
    slips: []
  - kind: choice
    ask: How will you know that it worked?
    right:
    - The 95th percentile drops
    wrong:
    - t: The average stays below 10 minutes
      note: It was below 10 all along.
    - t: Nobody writes a letter at night
      note: Then you lost them.
    reply: Watch the number that showed the trouble.
  prompt: 'You found them: letters sent at night wait until morning. What do you change, and what do you watch?'
  reference_answer: The night waits. Somebody has to answer then, and the 95th percentile shows whether it works.
  difficulty: 4
- key: pick-the-number-to-watch-2
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  code:
  - others  1 s, 900 visits
  - Peru   11 s, 100 visits
  - average 2 s, all visits
  solved:
  - Which number would have warned you?
  - Change what hurts those people, then look at their number, not at the average.
  - 'Smaller case: one leaking room in a dry house. Fix the room, and check the room.'
  parts:
  - kind: line
    ask: Which line shows the trouble?
    right: 2
    miss: Which group waits?
    reply: 100 visits at 11 seconds.
    isLog: true
  - kind: fix
    ask: Your fix.
    text: from now on, {{a copy of the page sits near Peru}}
    tiles:
    - t: the page is 0.1 s faster for everybody
      note: 10.9 seconds in Peru is still too long.
    - t: Peru isn’t counted in the average
      note: The number looks better. The users don’t.
    reply: That reaches the people who wait.
    typed: []
    slips: []
  - kind: choice
    ask: How will you know that it worked?
    right:
    - Visits from Peru load in under 3 seconds
    wrong:
    - t: The average over all countries drops a little
      note: It could drop because others got faster.
    - t: There are fewer visits from Peru
      note: Then they gave up for good.
    reply: Watch the group that had the trouble.
  prompt: 'You found it: the page is slow in Peru. What do you change, and what do you watch?'
  reference_answer: A copy nearby shortens the way for these users. Watch their own number, not everybody’s.
  difficulty: 4
  case_of: pick-the-number-to-watch
- key: pick-the-number-to-watch-3
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  code:
  - Mon to Wed   0 cups a day
  - Thursday     20 cups
  - average       5 cups a day
  solved:
  - Which number would have warned you?
  - Change what hurts those people, then look at their number, not at the average.
  - 'Smaller case: sleep 0 hours, then 16. On average 8. Check each night.'
  parts:
  - kind: line
    ask: Which line shows the trouble?
    right: 2
    miss: Which day does the harm?
    reply: 20 cups at once.
    isLog: true
  - kind: fix
    ask: Your fix.
    text: from now on, {{it gives 5 cups every day}}
    tiles:
    - t: it gives 40 cups every second Thursday
      note: The same average, and twice the flood.
    - t: it gives 10 cups on Thursdays
      note: Half the flood, and still three dry days.
    reply: No dry days, no flood.
    typed: []
    slips: []
  - kind: choice
    ask: How will you know that it worked?
    right:
    - The smallest and the largest day both stay close to 5
    wrong:
    - t: The average stays at 5 cups
      note: It was 5 while the fern was dying.
    - t: The battery stays full
      note: It was full all along.
    reply: Watch the spread, not the mean.
  prompt: 'You found it: the pump floods the fern on Thursdays. What do you change, and what do you watch?'
  reference_answer: 5 cups a day, every day. Check the lowest and the highest day.
  difficulty: 4
  case_of: pick-the-number-to-watch
- key: average-incident-recall-1
  concept: claim-and-evidence
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  text: 4.5 is the average of {{all days}}. Look at {{Fridays alone}}. A few bad evenings {{hide}} behind many good
    ones.
  decoys:
  - the best day
  - all restaurants
  - stand out
  prompt: A restaurant has 4.5 stars on average. Every Friday, guests complain. What do you write to the owner?
  reference_answer: An average over the whole week can hide one bad day. Look at Fridays alone.
  difficulty: 1
- key: average-incident-recall-2
  concept: claim-and-evidence
  kind: end_check
  stage: recall
  dimension: recall
  format: order
  items:
  - Say who could be hidden by the average
  - Find the line about that group or tail
  - Change what hurts that group
  - Check that group’s own number again
  prompt: The average is fine, and people complain. Put your steps in order.
  reference_answer: Claim, evidence, fix, test.
  difficulty: 2
- key: average-incident-apply-1
  concept: claim-and-evidence
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 12
  tolerance: 0
  unit: days
  prompt: 100 parcels take 3 days on average. 90 of them take 2 days each. How many days do the other 10 take on
    average?
  reference_answer: '300 days in all, less 180 for the 90. That leaves 120 days for 10 parcels: 12 each.'
  difficulty: 2
- key: average-incident-distinguish-1
  concept: claim-and-evidence
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  groups:
    Could show it:
    - The 99th percentile
    - The wait of new users alone
    Hides it again:
    - The average in hours
    - The average over two weeks
  replies:
  - piece: The average over two weeks
    note: Still everybody in one pot.
  prompt: The average wait is fine. Which numbers could still show trouble?
  reference_answer: A tail, a group or a count of bad cases can. Another average over everybody can’t.
  difficulty: 3
- key: average-incident-transfer-1
  concept: claim-and-evidence
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  options:
  - text: How deep the deepest spot on our way is
    correct: true
  - text: How wide the river is
    note: Wide or narrow, one deep hole is enough.
  - text: How deep other rivers are on average
    note: You’re crossing this one.
  prompt: “The river is 1 meter deep on average, so everybody can wade through.” What do you ask?
  reference_answer: One deep spot is enough to drown in.
  difficulty: 3
- key: average-incident-connect-1
  concept: claim-and-evidence
  kind: end_check
  stage: connect
  dimension: synthesis
  format: fix
  code: true
  lines:
  - waits = [2, 3, 2, 45, 3, 65]
  - average = sum(waits) / len(waits)
  - long = int(average > 30)
  - print(long)
  wrong: 2
  fix: long = sum(w > 30 for w in waits)
  decoys:
  - long = sum(waits) // 30
  - long = max(waits) > 30
  replies:
  - piece: long = max(waits) > 30
    note: That says whether there’s one, not how many.
  prompt: 'The code should print how many waits are longer than 30 minutes: 2. Fix the wrong line.'
  reference_answer: Count the single waits, not the average.
  difficulty: 3
---

## Everything looks fine {#part-1}
<!-- locator: Idea 1 -->
<!-- concept: claim-and-evidence -->
<!-- short -->

There’s no new idea here, only a full inbox. The report says: “Average wait 8 minutes. Goal reached.” The letters say something else.

Say what’s going on, point to what shows it, and say what would prove you wrong.

<!-- task: fine-average-full-inbox -->

<!-- task: pick-the-number-to-watch -->

### Case closed
Nobody lied. 720 letters were answered in about 3 minutes, and 80 lay there for most of an hour. The average was true, and it was the wrong number to watch.

## Why the average looked fine {#full-1}
<!-- locator: Full text -->

800 letters came in. 720 were answered in about 3 minutes. 80 came at night and waited for 53 minutes on average, and half of these for 70 minutes or more. That’s 2,160 minutes plus 4,240, so 6,400 in all, and 6,400 ÷ 800 = 8 minutes each.

The 40 people who waited longest are 5% of everybody. In the average, they’re thinned out by the other 95%. In the 95th percentile, they’re what you see.

A fix has to reach the night. Making the day faster lowers the average and leaves the night as it is. And the check has to be their number: how long do letters wait at night now?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Monitoring distributed systems](https://sre.google/sre-book/monitoring-distributed-systems/) in Google’s free book on running large services. One part explains why averages hide slow requests.
