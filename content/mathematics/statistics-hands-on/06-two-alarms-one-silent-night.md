---
slug: two-alarms-one-silent-night
title: Two alarms, one silent night
objectives:
- Say why two safe-looking parts failed together
- Point to the line that names the shared cause
- Fix the cause, and say what would prove you wrong
concepts:
- claim-and-evidence
exercises:
- key: the-silent-night
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  code:
  - 02:00  server stops
  - 02:01  alarm A has no power
  - 02:01  alarm B has no power
  - plan   battery 7 runs A and B
  - plan   both fail 1 in 10,000
  solved:
  - Say in one sentence why both failed.
  - Find the line that names one thing behind both.
  - A fix takes that one thing away.
  - 'Smaller case: two lamps go dark, and both hang on one fuse. The fuse is the line to look for.'
  parts:
  - kind: choice
    ask: 'Your claim: what’s going on?'
    right:
    - One battery took out both alarms
    wrong:
    - t: This was simply the 1 night in 10,000
      note: Possible, but rare. Look for something likelier first.
    - t: Alarm A switched alarm B off
      note: No line says that they talk to each other.
    - t: The server broke both alarms
      note: They have no power. The server doesn’t feed them.
    reply: One thing behind both. Now show it.
  - kind: line
    ask: 'Your evidence: tap the line that backs you up.'
    right: 4
    miss: Lines 2 and 3 say that both failed. Which line says what they share?
    reply: One battery, two alarms.
    isLog: true
  - kind: fix
    ask: Your fix.
    text: alarm B gets {{a battery of its own}}
    tiles:
    - t: a larger battery 7
      note: However large it is, when it’s empty both go.
    - t: a louder bell
      note: Without power, no bell rings.
    reply: Now it takes two failures to silence both.
    typed: []
    slips: []
  - kind: choice
    ask: What would prove you wrong?
    right:
    - Battery 7 was full all night
    wrong:
    - t: Both alarms ring tonight
      note: They would after a new battery, and also after pure bad luck.
    - t: Alarm B is newer than alarm A
      note: Age says nothing about the power.
    reply: Then something else kept them silent.
  prompt: 'Sprout’s server stopped at 2:00. Two alarms should have woken you, and neither rang. Your plan said:
    that happens 1 night in 10,000.'
  reference_answer: Each alarm fails 1 night in 100. Multiplying gives 1 in 10,000, but only if they fail separately.
    With one battery, both fail together, 1 night in 100.
  difficulty: 4
- key: the-silent-night-2
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  code:
  - 14:10  copy 1 can’t be read
  - 14:10  copy 2 can’t be read
  - plan   each lost 1 day in 100
  - plan   disk 3 holds both copies
  - 14:30  the user writes to you
  solved:
  - Say in one sentence why both failed.
  - Find the line that names one thing behind both.
  - A fix takes that one thing away.
  - 'Smaller case: two lamps go dark, and both hang on one fuse. The fuse is the line to look for.'
  parts:
  - kind: choice
    ask: 'Your claim: what’s going on?'
    right:
    - One disk took both copies with it
    wrong:
    - t: This was simply the 1 day in 10,000
      note: Possible, but rare. Look for something likelier first.
    - t: The user deleted both
      note: No line says that. The user only wrote afterward.
    - t: Copy 1 damaged copy 2
      note: Nothing shows that one touched the other.
    reply: One thing behind both. Now show it.
  - kind: line
    ask: 'Your evidence: tap the line that backs you up.'
    right: 4
    miss: Lines 1 and 2 repeat the trouble. Which line says what the copies share?
    reply: One disk, two copies.
    isLog: true
  - kind: fix
    ask: Your fix.
    text: copy 2 moves {{to a disk in another city}}
    tiles:
    - t: to a new folder on disk 3
      note: Another folder, the same disk.
    - t: to a faster disk 3
      note: Fast or slow, one disk takes both.
    reply: Now one broken disk leaves one copy.
    typed: []
    slips: []
  - kind: choice
    ask: What would prove you wrong?
    right:
    - Disk 3 works, and its other files are fine
    wrong:
    - t: The photos were large
      note: Size doesn’t explain why both are gone.
    - t: Copy 1 was made a whole day before copy 2 was
      note: It nearly always is.
    reply: Then the disk isn’t the reason.
  prompt: 'A user’s plant photos are gone. You kept two copies, and the plan said: both get lost once in 10,000
    days.'
  reference_answer: 1 in 10,000 holds only if the copies get lost separately. On one disk, both go at once, 1 day
    in 100.
  difficulty: 4
  case_of: the-silent-night
- key: the-silent-night-3
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  code:
  - 00:10  server stops
  - '00:11  Ana’s phone: not reached'
  - '00:11  Bo’s phone: not reached'
  - plan   each missed 1 in 50
  - 'plan   network Blue: Ana and Bo'
  solved:
  - Say in one sentence why both failed.
  - Find the line that names one thing behind both.
  - A fix takes that one thing away.
  - 'Smaller case: two lamps go dark, and both hang on one fuse. The fuse is the line to look for.'
  parts:
  - kind: choice
    ask: 'Your claim: what’s going on?'
    right:
    - One phone network failed for both
    wrong:
    - t: This was simply the 1 night in 2,500
      note: Possible, but rare. Look for something likelier first.
    - t: Ana and Bo were both asleep
      note: Then the phone would have rung. Here it wasn’t reached.
    - t: The server called too early
      note: One minute after it stopped is right on time.
    reply: One thing behind both. Now show it.
  - kind: line
    ask: 'Your evidence: tap the line that backs you up.'
    right: 5
    miss: Lines 2 and 3 repeat the trouble. Which line says what the phones share?
    reply: One network, two phones.
    isLog: true
  - kind: fix
    ask: Your fix.
    text: Bo’s phone uses {{another network}}
    tiles:
    - t: a second number on Blue
      note: Two numbers, one network.
    - t: a louder ring
      note: A call that never arrives can’t ring.
    reply: Now one dead network leaves one phone.
    typed: []
    slips: []
  - kind: choice
    ask: What would prove you wrong?
    right:
    - Other phones on Blue were reached at 00:11
    wrong:
    - t: Ana’s phone is two years older than Bo’s is
      note: That doesn’t explain why both were missed.
    - t: The server runs again by morning
      note: Good, but it says nothing about the calls.
    reply: Then the network was fine, and it was something else.
  prompt: 'Just after midnight the server stopped. It called Ana and Bo, who take turns on watch, and reached nobody.
    The plan said: once in 2,500 nights.'
  reference_answer: 1 in 50 times 1 in 50 is 1 in 2,500, if they’re missed separately. On one network, both are
    missed together, 1 night in 50.
  difficulty: 4
  case_of: the-silent-night
- key: bad-luck-or-not
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  code:
  - nights    1,000
  - A silent  100
  - B silent  100
  - both      90
  - server    12 stops
  solved:
  - Take one alarm’s share of nights.
  - Then that share of the other one’s silent nights.
  - 'Far more than that means: they’re linked.'
  - 'Smaller case: in 100 nights, two things fail on 10 nights each. Separately, both would fail on 1 night. If
    it’s 9, they’re linked.'
  parts:
  - kind: number
    ask: 'If they fail separately: on how many nights should both be silent?'
    right: 10
    reply: 10% of 100 is 10.
    slips:
    - t: 90
      note: That’s what happened. What would multiplying say?
    - t: 200
      note: That adds. “Both” is a share of a share.
    - t: 110
      note: That’s at least one of them.
  - kind: line
    ask: Which line do you compare that with?
    right: 4
    miss: You worked out how often both should be silent. Which line says how often both were?
    reply: 90 nights.
    isLog: true
  - kind: choice
    ask: So what’s your claim?
    right:
    - Something takes out both at once
    wrong:
    - t: They fail separately, it’s just bad luck
      note: Compare 90 with 10.
    reply: 90 nights instead of 10. Almost every time one fails, the other does, too.
    inOrder:
    - Something takes out both at once
    - They fail separately, it’s just bad luck
  prompt: Old logs show how often each alarm was silent, and how often both were on the same night.
  reference_answer: Separate alarms would both fail on 100 × 100 ÷ 1,000 = 10 nights. It was 90. 90 nights instead
    of 10. Almost every time one fails, the other does, too.
  difficulty: 4
- key: bad-luck-or-not-2
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  code:
  - battery   one for each alarm
  - nights    400
  - A silent  40
  - B silent  20
  - both      2
  solved:
  - Take one alarm’s share of nights.
  - Then that share of the other one’s silent nights.
  - 'Far more than that means: they’re linked.'
  - 'Smaller case: in 100 nights, two things fail on 10 nights each. Separately, both would fail on 1 night. If
    it’s 9, they’re linked.'
  parts:
  - kind: number
    ask: 'If they fail separately: on how many nights should both be silent?'
    right: 2
    reply: 10% of 20 is 2.
    slips:
    - t: 60
      note: That adds. “Both” is a share of a share.
    - t: 58
      note: That’s at least one of them.
  - kind: line
    ask: Which line do you compare that with?
    right: 5
    miss: You worked out how often both should be silent. Which line says how often both were?
    reply: 2 nights.
    isLog: true
  - kind: choice
    ask: So what’s your claim?
    right:
    - They fail separately, it’s just bad luck
    wrong:
    - t: Something takes out both at once
      note: Compare 2 with 2.
    reply: 2 nights is just what separate alarms do. Rare isn’t never.
    inOrder:
    - Something takes out both at once
    - They fail separately, it’s just bad luck
  prompt: 'After the repair you count silent nights again. Somebody says: “Both failed on 2 nights, so they must
    still share something!”'
  reference_answer: Separate alarms would both fail on 40 × 20 ÷ 400 = 2 nights. It was 2. 2 nights is just what
    separate alarms do. Rare isn’t never.
  difficulty: 4
  case_of: bad-luck-or-not
- key: bad-luck-or-not-3
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  code:
  - nights    500
  - house     3 floors
  - A silent  50
  - B silent  40
  - both      20
  solved:
  - Take one alarm’s share of nights.
  - Then that share of the other one’s silent nights.
  - 'Far more than that means: they’re linked.'
  - 'Smaller case: in 100 nights, two things fail on 10 nights each. Separately, both would fail on 1 night. If
    it’s 9, they’re linked.'
  parts:
  - kind: number
    ask: 'If they fail separately: on how many nights should both be silent?'
    right: 4
    reply: 10% of 40 is 4.
    slips:
    - t: 20
      note: That’s what happened. What would multiplying say?
    - t: 90
      note: That adds. “Both” is a share of a share.
    - t: 70
      note: That’s at least one of them.
  - kind: line
    ask: Which line do you compare that with?
    right: 5
    miss: You worked out how often both should be silent. Which line says how often both were?
    reply: 20 nights.
    isLog: true
  - kind: choice
    ask: So what’s your claim?
    right:
    - Something takes out both at once
    wrong:
    - t: They fail separately, it’s just bad luck
      note: Compare 20 with 4.
    reply: 20 nights instead of 4. Something often stops both.
    inOrder:
    - Something takes out both at once
    - They fail separately, it’s just bad luck
  prompt: Another house has two alarms of its own. Here are its silent nights.
  reference_answer: Separate alarms would both fail on 50 × 40 ÷ 500 = 4 nights. It was 20. 20 nights instead of
    4. Something often stops both.
  difficulty: 4
  case_of: bad-luck-or-not
- key: name-the-cause
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  code:
  - 18:05  A is silent
  - 18:05  B is silent
  - 18:00  update goes to A and B
  - 18:10  A and B have full power
  solved:
  - The claim names a cause. Which line names it, too?
  - Lines that say “it failed” don’t say why.
  - A good test could come out against you.
  - 'Smaller case: “The dog ate it.” The line you need names the dog, not the empty plate.'
  parts:
  - kind: line
    ask: Which line backs it up?
    right: 3
    miss: Many things could have happened at 18:05. Which line names the update?
    reply: Five minutes before, on both alarms.
    isLog: true
  - kind: choice
    ask: What would prove it wrong?
    right:
    - With the update taken back, both stay silent
    wrong:
    - t: The update was a small one
      note: Small updates break things, too.
    - t: Alarm A got the update a second before alarm B
      note: Both still got it.
    reply: Then the update wasn’t the reason.
  prompt: '**Claim:** both alarms went silent because of Monday’s update.'
  reference_answer: Line 3 is the only one that names the update. If both stay silent without it, look for something
    else.
  difficulty: 3
- key: name-the-cause-2
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  code:
  - fern 1  in Lima, by a window
  - fern 2  in Oslo, in the hall
  - both    watered on Mondays
  - both    fed from batch 12
  solved:
  - The claim names a cause. Which line names it, too?
  - Lines that say “it failed” don’t say why.
  - A good test could come out against you.
  - 'Smaller case: “The dog ate it.” The line you need names the dog, not the empty plate.'
  parts:
  - kind: line
    ask: Which line backs it up?
    right: 4
    miss: The claim is about the plant food. Which line names it?
    reply: One batch, two dead ferns in two countries.
    isLog: true
  - kind: choice
    ask: What would prove it wrong?
    right:
    - A hundred other ferns fed from batch 12 are fine
    wrong:
    - t: A third fern in Lima, fed from another bag, is fine
      note: Was it fed from batch 12? You don’t know.
    - t: Batch 12 is sold out
      note: That doesn’t make it good or bad.
    reply: Then the batch doesn’t kill ferns.
  prompt: '**Claim:** two users’ ferns died because of the same bag of plant food.'
  reference_answer: Line 3 is shared, too, but the claim names the food. If batch 12 is harmless elsewhere, the
    claim is wrong.
  difficulty: 3
  case_of: name-the-cause
- key: incident-recall-1
  concept: claim-and-evidence
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  text: 1 in 10,000 holds only if they fail {{separately}}. First check what they {{share}}, such as one {{power
    cable}}.
  decoys:
  - together
  - cost
  - brand of ice
  prompt: 'Two freezers failed in one night. The owner says: “Each fails once in 100 nights, so this was 1 in 10,000.
    Bad luck!” Finish your answer.'
  reference_answer: 1 in 10,000 holds only for freezers that fail separately.
  difficulty: 1
- key: incident-recall-2
  concept: claim-and-evidence
  kind: end_check
  stage: recall
  dimension: recall
  format: order
  items:
  - Say what could have stopped both
  - Find the log line that shows it
  - Take the shared thing away
  - Check what would prove you wrong
  prompt: Two alarms failed at once. Put your steps in order.
  reference_answer: Claim, evidence, fix, test.
  difficulty: 1
- key: incident-apply-1
  concept: claim-and-evidence
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 20
  tolerance: 0
  unit: days
  prompt: A plan says that two pumps both fail on 1 day in 400, because each fails on 1 day in 20. In truth, both
    hang on one cable, and only the cable ever fails. On how many of 400 days do both fail?
  reference_answer: 'When the cable fails, both pumps fail: 1 day in 20. That’s 20 of 400 days, not 1.'
  difficulty: 2
- key: incident-distinguish-1
  concept: claim-and-evidence
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  groups:
    Removes it:
    - A battery for each alarm
    - One alarm runs on wall power
    Leaves it there:
    - A third alarm on the same battery
    - A louder bell for both
  replies:
  - piece: A third alarm on the same battery
    note: One empty battery now silences three.
  prompt: Two alarms, one battery. What removes the shared cause, and what doesn’t?
  reference_answer: 'Ask: can one single failure still silence both?'
  difficulty: 3
- key: incident-transfer-1
  concept: claim-and-evidence
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  options:
  - text: Both are stuck in the same late train
    correct: true
  - text: They canceled by text, not by phone
    note: People do that when they’re angry, and when they aren’t.
  - text: They canceled once before
    note: That fits both stories, so it’s no test.
  prompt: “Both my friends canceled tonight. They must be angry with me.” What would prove that wrong?
  reference_answer: Look for something else that stops both.
  difficulty: 3
- key: incident-connect-1
  concept: claim-and-evidence
  kind: end_check
  stage: connect
  dimension: synthesis
  format: fix
  code: true
  lines:
  - nights = 10000
  - battery_fails = nights / 100
  - both = battery_fails / 100
  - print(both)
  wrong: 2
  fix: both = battery_fails
  decoys:
  - both = battery_fails * 2
  - both = nights
  replies:
  - piece: both = battery_fails * 2
    note: One night with an empty battery is one night, however many alarms hang on it.
  prompt: 'Two alarms hang on one battery, and only the battery ever fails, 1 night in 100. The code should print
    how many of 10,000 nights both are silent: 100. Fix the wrong line.'
  reference_answer: 'They don’t fail separately. Each time the battery fails, both are silent: 10,000 ÷ 100 = 100
    nights.'
  difficulty: 3
---

## The night both alarms failed {#incident}
<!-- locator: Idea 1 -->
<!-- concept: claim-and-evidence -->
<!-- short -->

There’s no new idea here, only a bad night. Two alarms guard your server. Each one fails about 1 night in 100.

“So both fail 1 night in 10,000,” you told the boss. That was three weeks ago.

Say what went wrong, point to what shows it, fix it, then say what would prove you wrong.

<!-- task: the-silent-night -->

<!-- task: bad-luck-or-not -->

<!-- task: name-the-cause -->

### Case closed
The multiplying was fine. The word “separately” was missing. Two alarms on one battery are one alarm with two bells.

Next time somebody says “1 in 10,000”, ask what the two share.

## Why both alarms failed {#full-incident}
<!-- locator: Full text -->

Each alarm is silent on 1 night in 100. If they fail separately, both are silent on 1% of 1% of nights: 1 in 10,000, about once in 27 years.

But both ran on one battery. When it was empty, neither had power. So they failed together, 1 night in 100, and that’s about once in three months. A hundred times as often as planned.

The log alone repeats the trouble: A has no power, B has no power. The evidence is the line that names **one thing behind both**.

The fix takes that one thing away. A second battery helps. A larger battery or a third alarm on the same battery doesn’t, because one failure still silences everything.

You can also catch it from the counts, before anything goes wrong. Work out how often both should fail if they were separate, and compare. 90 nights instead of 10 is a warning. 2 instead of 2 is just life: even separate alarms fail together now and then.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Addressing cascading failures](https://sre.google/sre-book/addressing-cascading-failures/) in Google’s free book on running large services, on failures that come together.
