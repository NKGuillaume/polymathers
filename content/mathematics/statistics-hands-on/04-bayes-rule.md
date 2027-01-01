---
slug: bayes-rule
title: Bayes’ rule
objectives:
- Get from “how often a bot is flagged” to “how often a flag means a bot”
- Read what it means when an alarm stays quiet
- Say why the same alarm means less where bots are rare
concepts:
- bayes-rule
- base-rates
exercises:
- key: out-of-the-flagged
  concept: bayes-rule
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - Count people, not percentages.
  - Who shows the clue? Count both groups.
  - Then divide by everybody who shows it.
  parts:
  - kind: number
    ask: How many bots are flagged?
    right: 160
    reply: 80% of 200 is 160.
    slips:
    - t: 200
      note: That’s all of them. Only 80% do.
    - t: 80
      note: That’s the share. Take 80% of 200.
  - kind: number
    ask: And how many people are flagged by mistake?
    right: 40
    reply: 5% of 800 is 40.
    slips:
    - t: 50
      note: Take 5% of the 800 others, not of all 1,000.
    - t: 5
      note: That’s the share. Take 5% of 800.
    - t: 800
      note: That’s all of them. Only 5% do.
  - kind: number
    ask: A sign-up is flagged. Chance that it’s one of the bots, in %?
    right: 80
    reply: 160 of 200 is 80%.
    slips:
    - t: 20
      note: That’s the chance that it isn’t.
  prompt: 1,000 sign-ups, 200 are bots. Your alarm flags 80% of bots and 5% of people.
  reference_answer: '80% of 200 is 160. 5% of 800 is 40. Together 200, and 160 of them are bots: 80%.'
  difficulty: 2
- key: out-of-the-flagged-2
  concept: bayes-rule
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - Count people, not percentages.
  - Who shows the clue? Count both groups.
  - Then divide by everybody who shows it.
  parts:
  - kind: number
    ask: How many overwatered plants have yellow leaves?
    right: 150
    reply: 60% of 250 is 150.
    slips:
    - t: 250
      note: That’s all of them. Only 60% do.
    - t: 60
      note: That’s the share. Take 60% of 250.
  - kind: number
    ask: And how many other plants do?
    right: 225
    reply: 30% of 750 is 225.
    slips:
    - t: 300
      note: Take 30% of the 750 others, not of all 1,000.
    - t: 30
      note: That’s the share. Take 30% of 750.
    - t: 750
      note: That’s all of them. Only 30% do.
  - kind: number
    ask: A plant has yellow leaves. Chance that it’s one of the overwatered plants, in %?
    right: 40
    reply: 150 of 375 is 40%.
    slips:
    - t: 60
      note: That’s the chance that it isn’t.
    - t: 25
      note: That was the chance before the clue.
  prompt: 1,000 plants, 250 get too much water. Yellow leaves show on 60% of those, and on 30% of the rest.
  reference_answer: '60% of 250 is 150. 30% of 750 is 225. Together 375, and 150 of them are overwatered plants:
    40%.'
  difficulty: 2
  case_of: out-of-the-flagged
- key: out-of-the-flagged-3
  concept: bayes-rule
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - Count people, not percentages.
  - Who shows the clue? Count both groups.
  - Then divide by everybody who shows it.
  parts:
  - kind: number
    ask: How many old phones start slowly?
    right: 280
    reply: 70% of 400 is 280.
    slips:
    - t: 400
      note: That’s all of them. Only 70% do.
    - t: 70
      note: That’s the share. Take 70% of 400.
  - kind: number
    ask: And how many newer phones do?
    right: 120
    reply: 20% of 600 is 120.
    slips:
    - t: 200
      note: Take 20% of the 600 others, not of all 1,000.
    - t: 20
      note: That’s the share. Take 20% of 600.
    - t: 600
      note: That’s all of them. Only 20% do.
  - kind: number
    ask: A phone starts the app slowly. Chance that it’s one of the old phones, in %?
    right: 70
    reply: 280 of 400 is 70%.
    slips:
    - t: 40
      note: That was the chance before the clue.
    - t: 30
      note: That’s the chance that it isn’t.
  prompt: 1,000 phones, 400 are older than five years. The app starts slowly on 70% of those, and on 20% of the
    rest.
  reference_answer: '70% of 400 is 280. 20% of 600 is 120. Together 400, and 280 of them are old phones: 70%.'
  difficulty: 2
  case_of: out-of-the-flagged
- key: when-it-stays-quiet
  concept: bayes-rule
  kind: check
  dimension: application
  format: steps
  solved:
  - No alarm is a clue, too.
  - Count everybody without an alarm, from both groups.
  - Divide by all of these together.
  parts:
  - kind: number
    ask: How many bots does it miss?
    right: 80
    reply: 40% of 200 is 80.
    slips:
    - t: 120
      note: Those are the ones it catches.
    - t: 40
      note: That’s the share it misses. Take it of 200.
  - kind: number
    ask: A sign-up isn’t flagged. Chance that it’s one of the bots, in %?
    right: 10
    reply: '80 of 80 + 720: 10%.'
    slips:
    - t: 40
      note: That’s the share of bots that it misses. Turn it round.
    - t: 20
      note: That was the chance before. The silence tells you something.
    - t: 0
      note: Some slip through. Count them.
  prompt: 1,000 sign-ups, 200 are bots. Your alarm flags 60% of bots and 10% of people.
  reference_answer: 200 − 120 = 80 bots slip through. 800 − 80 = 720 people raise no alarm, either. 80 of 800 is
    10%.
  difficulty: 2
- key: when-it-stays-quiet-2
  concept: bayes-rule
  kind: check
  dimension: application
  format: steps
  solved:
  - No alarm is a clue, too.
  - Count everybody without an alarm, from both groups.
  - Divide by all of these together.
  parts:
  - kind: number
    ask: How many fake orders does it miss?
    right: 50
    reply: 20% of 250 is 50.
    slips:
    - t: 200
      note: Those are the ones it catches.
    - t: 20
      note: That’s the share it misses. Take it of 250.
  - kind: number
    ask: An order gets through. Chance that it’s one of the fake orders, in %?
    right: 10
    reply: '50 of 50 + 450: 10%.'
    slips:
    - t: 20
      note: That’s the share of fake orders that it misses. Turn it round.
    - t: 25
      note: That was the chance before. The silence tells you something.
    - t: 0
      note: Some slip through. Count them.
  prompt: 1,000 orders, 250 are fake. A check stops 80% of the fake ones and 40% of the real ones.
  reference_answer: 250 − 200 = 50 fake orders slip through. 750 − 300 = 450 real ones raise no alarm, either. 50
    of 500 is 10%.
  difficulty: 2
  case_of: when-it-stays-quiet
- key: when-it-stays-quiet-3
  concept: bayes-rule
  kind: check
  dimension: application
  format: steps
  solved:
  - No alarm is a clue, too.
  - Count everybody without an alarm, from both groups.
  - Divide by all of these together.
  parts:
  - kind: number
    ask: How many blurry photos does it miss?
    right: 60
    reply: 15% of 400 is 60.
    slips:
    - t: 340
      note: Those are the ones it catches.
    - t: 15
      note: That’s the share it misses. Take it of 400.
  - kind: number
    ask: You get no warning. Chance that it’s one of the blurry photos, in %?
    right: 10
    reply: '60 of 60 + 540: 10%.'
    slips:
    - t: 15
      note: That’s the share of blurry photos that it misses. Turn it round.
    - t: 40
      note: That was the chance before. The silence tells you something.
    - t: 0
      note: Some slip through. Count them.
  prompt: 1,000 photos, 400 are blurry. The app warns about 85% of the blurry ones and 10% of the sharp ones.
  reference_answer: 400 − 340 = 60 blurry photos slip through. 600 − 60 = 540 sharp ones raise no alarm, either.
    60 of 600 is 10%.
  difficulty: 2
  case_of: when-it-stays-quiet
- key: one-alarm-two-apps
  concept: base-rates
  kind: check
  dimension: application
  format: steps
  solved:
  - Take 100 sign-ups in each place.
  - Count alarms from bots and from people.
  - Few bots to find means more alarms from people.
  parts:
  - kind: number
    ask: In your app, 50 of 100 are bots. Chance that an alarm means a bot, in %?
    right: 80
    reply: '40 bots and 10 people: 40 of 50.'
    slips:
    - t: 50
      note: That was the chance before the alarm.
  - kind: number
    ask: In a friend’s app, 20 of 100 are bots. Chance now, in %?
    right: 50
    reply: '16 bots and 16 people: 16 of 32.'
    slips:
    - t: 80
      note: That’s how often a bot sets it off. Turn it round.
    - t: 20
      note: That was the chance before the alarm.
  prompt: You both use the same bot alarm. It goes off for 80% of bots and for 20% of people.
  reference_answer: 'In your app: 40 of 50, so 80%. In a friend’s app: 16 of 32, so 50%. Same alarm, other crowd.'
  difficulty: 2
- key: one-alarm-two-apps-2
  concept: base-rates
  kind: check
  dimension: application
  format: steps
  solved:
  - Take 100 sign-ups in each place.
  - Count alarms from bots and from people.
  - Few bots to find means more alarms from people.
  parts:
  - kind: number
    ask: During an attack, 50 of 100 are bots. Chance that an alarm means a bot, in %?
    right: 90
    reply: '45 bots and 5 people: 45 of 50.'
    slips:
    - t: 50
      note: That was the chance before the alarm.
  - kind: number
    ask: On a quiet day, 10 of 100 are bots. Chance now, in %?
    right: 50
    reply: '9 bots and 9 people: 9 of 18.'
    slips:
    - t: 90
      note: That’s how often a bot sets it off. Turn it round.
    - t: 10
      note: That was the chance before the alarm.
  prompt: You use one bot alarm all year. It goes off for 90% of bots and for 10% of people.
  reference_answer: 'During an attack: 45 of 50, so 90%. On a quiet day: 9 of 18, so 50%. Same alarm, other crowd.'
  difficulty: 2
  case_of: one-alarm-two-apps
- key: one-alarm-two-apps-3
  concept: base-rates
  kind: check
  dimension: application
  format: steps
  solved:
  - Take 100 sign-ups in each place.
  - Count alarms from bots and from people.
  - Few bots to find means more alarms from people.
  parts:
  - kind: number
    ask: On the free plan, 50 of 100 are bots. Chance that an alarm means a bot, in %?
    right: 60
    reply: '30 bots and 20 people: 30 of 50.'
    slips:
    - t: 50
      note: That was the chance before the alarm.
  - kind: number
    ask: On the paid plan, 40 of 100 are bots. Chance now, in %?
    right: 50
    reply: '24 bots and 24 people: 24 of 48.'
    slips:
    - t: 60
      note: That’s how often a bot sets it off. Turn it round.
    - t: 40
      note: That was the chance before the alarm.
  prompt: One bot alarm watches both plans. It goes off for 60% of bots and for 40% of people.
  reference_answer: 'On the free plan: 30 of 50, so 60%. On the paid plan: 24 of 48, so 50%. Same alarm, other crowd.'
  difficulty: 2
  case_of: one-alarm-two-apps
- key: what-is-still-missing
  concept: base-rates
  kind: check
  dimension: application
  format: steps
  solved:
  - 'Draw the two groups: with the cause, and without.'
  - How large is each group?
  - How often does each one show the clue?
  parts:
  - kind: choice
    ask: Which two numbers do you still need?
    right:
    - How many plants get too little light
    - How many well-lit plants are long and thin
    wrong:
    - t: How long and thin yours is
      note: The clue is there. That’s all you use it for.
    - t: What kind of pot it stands in
      note: The pot isn’t part of the clue or the cause.
    reply: With these two, you can count both groups.
  prompt: Of plants with too little light, 90% grow long and thin. Yours is long and thin. You want the chance that
    it gets too little light.
  reference_answer: You need the base rate, and how often the clue shows without the cause.
  difficulty: 2
- key: what-is-still-missing-2
  concept: base-rates
  kind: check
  dimension: application
  format: steps
  solved:
  - 'Draw the two groups: with the cause, and without.'
  - How large is each group?
  - How often does each one show the clue?
  parts:
  - kind: choice
    ask: Which two numbers do you still need?
    right:
    - How many users cancel in all
    - How many loyal users stop opening it
    wrong:
    - t: When the user signed up
      note: That’s another clue. First finish this one.
    - t: Why people cancel
      note: Interesting, but it doesn’t give you a share.
    reply: With these two, you can count both groups.
  prompt: Of people who will cancel, 70% stop opening the app. A user has stopped opening it. You want the chance
    that they’ll cancel.
  reference_answer: You need the base rate, and how often loyal users stop opening it as well.
  difficulty: 2
  case_of: what-is-still-missing
- key: what-is-still-missing-3
  concept: base-rates
  kind: check
  dimension: application
  format: steps
  solved:
  - 'Draw the two groups: with the cause, and without.'
  - How large is each group?
  - How often does each one show the clue?
  parts:
  - kind: choice
    ask: Which two numbers do you still need?
    right:
    - How many cards are stolen at all
    - How many honest cards are used at night
    wrong:
    - t: What was bought that night
      note: That’s another clue. First finish this one.
    - t: How many shops are open at night
      note: That may be a reason, but you need shares of cards.
    reply: With these two, you can count both groups.
  prompt: Of stolen cards, 60% are used at night. A card is used at night. You want the chance that it’s stolen.
  reference_answer: You need the base rate, and how often honest cards are used at night.
  difficulty: 2
  case_of: what-is-still-missing
- key: the-alarm-in-code
  concept: bayes-rule
  kind: check
  dimension: application
  format: steps
  code:
  - bots, people = 20, 80
  - hits, wrong = 16, 24
  - chance = hits / bots * 100
  - 'print(chance)   # 80.0'
  solved: &id001
  - Work the right answer out by hand first.
  - Say what each name holds, and in which unit.
  - Follow the numbers line by line until they part.
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 3
    miss: You want a share of the flagged sign-ups. Which line divides by something else?
    reply: Line 3 divides by all bots.
  - kind: fix
    ask: Fix it.
    text: chance = hits / {{(hits + wrong)}} * 100
    tiles:
    - t: wrong
      note: Bots per flagged person. That isn’t a share of the flagged ones.
    - t: '100'
      note: 'That’s the share of all sign-ups: 16%.'
    reply: '16 of 40 flagged sign-ups are bots: 40%.'
    typed:
    - chance = 100 * hits / (hits + wrong)
    - chance = hits / (wrong + hits) * 100
    - chance = 16 / (16 + 24) * 100
    - chance = 16 / 40 * 100
    slips:
    - t: chance = hits / hits + wrong * 100
      note: Without brackets, the division comes first.
  - kind: choice
    ask: Which number did line 3 never use?
    right:
    - The people who are flagged
    wrong:
    - t: The bots who are flagged correctly
      note: They’re on top of the division.
    - t: The number of bots
      note: It’s used. It shouldn’t be.
    reply: Without the false alarms, every alarm looks good.
  prompt: 100 sign-ups, 20 are bots. The alarm flags 16 of the bots, and 24 people. The code says that a flag means
    “bot” with 80%.
  reference_answer: '80% of bots are flagged. But of 40 flagged sign-ups, only 16 are bots: 40%.'
  difficulty: 2
- key: the-alarm-in-code-2
  concept: bayes-rule
  kind: check
  dimension: application
  format: steps
  code:
  - 'missed = 30 - 20   # bots'
  - 'calm = 70 - 30     # people'
  - chance = missed / calm * 100
  - 'print(chance)   # 25.0'
  solved: *id001
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 3
    miss: How many sign-ups aren’t flagged, all together? Which line divides by fewer?
    reply: Line 3 leaves the missed bots out below the line.
  - kind: fix
    ask: Fix it.
    text: chance = missed / {{(missed + calm)}} * 100
    tiles:
    - t: '30'
      note: 'That’s the share of bots that it misses: 33%.'
    - t: '100'
      note: 'That’s the share of all sign-ups: 10%.'
    reply: '10 of 50 quiet sign-ups are bots: 20%.'
    typed:
    - chance = 100 * missed / (missed + calm)
    - chance = missed / (calm + missed) * 100
    - chance = 10 / 50 * 100
    slips:
    - t: chance = calm / missed * 100
      note: Upside down. That’s 400%.
  - kind: choice
    ask: What did 25% compare?
    right:
    - Missed bots with quiet people
    wrong:
    - t: Missed bots with all bots
      note: 'That’s 10 of 30: 33%.'
    - t: Missed bots with all quiet sign-ups
      note: 'That’s the right one: 10 of 50.'
    reply: A share needs everybody below the line, the bots too.
  prompt: 'The alarm missed 10 of 30 bots. 40 of 70 people weren’t flagged either. A sign-up isn’t flagged: is it
    a bot? The code says 25%.'
  reference_answer: 'Everybody who isn’t flagged: 10 bots and 40 people. 10 of 50 is 20%.'
  difficulty: 2
  case_of: the-alarm-in-code
- key: the-alarm-in-code-3
  concept: bayes-rule
  kind: check
  dimension: application
  format: steps
  code:
  - found, wrong = 9, 91
  - flagged = found + wrong
  - 'print(found / flagged * 100)   # 9.0'
  solved: *id001
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 0
    miss: Work it out by hand and compare. Sometimes the code is right.
    reply: Nothing’s wrong here.
  - kind: choice
    ask: How do you know it’s fine?
    right:
    - Most flags come from the many people
    wrong:
    - t: The code ran without an error
      note: Broken code often runs without one too.
    - t: The alarm must be broken
      note: It finds 9 of 10 bots. There are just few bots.
    reply: 'Few bots, many people: 9 of 100 flags.'
  prompt: '10 of 1,000 sign-ups are bots. The alarm flags 9 of them, and 91 people. A tester says: “It finds 90%
    of bots, so 9% must be a mistake.”'
  reference_answer: 90% looks at bots. 9% looks at flags. When bots are rare, most flags are false, even with a
    good alarm.
  difficulty: 2
  case_of: the-alarm-in-code
- key: bayes-recall-1
  concept: bayes-rule
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  text: Count who shows the clue {{with}} the cause, and who shows it {{without}} the cause. Then divide the first
    number by {{both together}}.
  decoys:
  - before
  - everybody
  prompt: How do you get from a clue to the chance of its cause?
  reference_answer: Count those who show the clue in both groups, and divide.
  difficulty: 1
- key: bayes-recall-2
  concept: bayes-rule
  kind: end_check
  stage: recall
  dimension: recall
  format: numeric
  answer: 25
  tolerance: 0
  unit: '%'
  prompt: An alarm flags 6 bots and 18 people. What is the chance that a flagged sign-up is a bot, in %?
  reference_answer: '24 are flagged, and 6 of them are bots: 25%.'
  difficulty: 1
- key: bayes-apply-1
  concept: bayes-rule
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 50
  tolerance: 0
  unit: '%'
  prompt: Of 200 parcels, 40 are broken. 75% of the broken ones rattle, and so do 30 of the others. A parcel rattles.
    What is the chance that it’s broken, in %?
  reference_answer: 30 broken ones rattle, and 30 others. 30 of 60 is 50%.
  difficulty: 2
- key: bayes-distinguish-1
  concept: bayes-rule
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  groups:
    Before the clue:
    - 5% of sign-ups are bots
    How often the clue shows:
    - 90% of bots are flagged
    - 2% of people are flagged
    After the clue:
    - 70% of flagged ones are bots
  replies:
  - piece: 90% of bots are flagged
    note: This looks at bots. After the clue, you’d look at the flagged ones.
  prompt: Before, or after the clue? Sort the chances.
  reference_answer: The base rate comes first. After the clue, you look only at those who show it.
  difficulty: 3
- key: bayes-transfer-1
  concept: bayes-rule
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  answer: 60
  tolerance: 0
  unit: '%'
  prompt: A playlist has 50 songs, 10 of them by Ada. 60% of hers start with a piano, and so do 10% of the others.
    The next song starts with a piano. What is the chance that it’s by Ada, in %?
  reference_answer: 6 of Ada’s songs and 4 others start with a piano. 6 of 10 is 60%.
  difficulty: 3
- key: base-recall-1
  concept: base-rates
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  text: The base rate says how {{common}} the cause is {{before}} you see any clue. If the cause is rare, most alarms
    are {{false}}.
  decoys:
  - after
  - strong
  - right
  prompt: What is a base rate?
  reference_answer: How common the cause is before you see any clue.
  difficulty: 1
- key: base-recall-2
  concept: base-rates
  kind: end_check
  stage: recall
  dimension: recall
  format: numeric
  answer: 0
  tolerance: 0
  unit: '%'
  prompt: No bot ever signs up in your friend’s app. The alarm goes off. What is the chance that it’s a bot, in
    %?
  reference_answer: There are no bots to find, so every alarm is false.
  difficulty: 1
- key: base-apply-1
  concept: base-rates
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 50
  tolerance: 0
  unit: '%'
  prompt: An alarm goes off for every bot, and for 25% of people. Of 100 sign-ups, 20 are bots. What is the chance
    that an alarm means a bot, in %?
  reference_answer: '20 bots, and 25% of 80 people is 20. So 20 of 40: 50%.'
  difficulty: 2
- key: base-distinguish-1
  concept: base-rates
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: order
  items:
  - A workshop where something burns every week
  - A kitchen with a small fire once a year
  - An office that had one fire in 20 years
  - An empty stone cellar that can’t burn
  prompt: The same smoke alarm hangs in four rooms, and burnt toast sets it off equally often in each. Where does
    an alarm mean a real fire most often? Start there.
  reference_answer: The alarm is the same. The false alarms are, too. So the more common real fires are, the more
    an alarm means.
  difficulty: 3
- key: base-transfer-1
  concept: base-rates
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  options:
  - text: A horse, because there are many more of them
    correct: true
  - text: 50% each, because both sound the same
    note: Then you forget how many of each walk through Paris.
  - text: A zebra, because all zebras sound like that
    note: All horses do, too.
  prompt: You hear hooves in the street in Paris. 100% of zebras make that sound, and so do 100% of horses. What
    do you think?
  reference_answer: Both make the sound, so the clue doesn’t help. Horses are far more common there.
  difficulty: 3
- key: bayes-connect-1
  concept: bayes-rule
  kind: end_check
  stage: connect
  dimension: synthesis
  format: fix
  code: true
  lines:
  - bots = 10
  - people = 100 - bots
  - wrong = bots * 0.1
  - print(bots + wrong)
  wrong: 2
  fix: wrong = people * 0.1
  decoys:
  - wrong = people * 0.9
  - wrong = people + 0.1
  replies:
  - piece: wrong = people * 0.9
    note: 90% of people are left alone. 10% are flagged.
  prompt: '100 sign-ups, 10 bots. The alarm flags all 10 bots and 10% of people. The code should print how many
    are flagged in all: 19. Fix the wrong line.'
  reference_answer: 'The false alarms are a share of the 90 people: 9. Together with 10 bots, that’s 19.'
  difficulty: 3
---

## What does an alarm mean? {#bayes}
<!-- locator: Idea 1 -->
<!-- concept: bayes-rule -->
<!-- short -->

Bots fill in your sign-up page, and they’d spoil your test. So you built an alarm. It flags 90% of bots, and 10% of real people by mistake.

<!-- figure: 1 -->

### Change the crowd
Squares are bots. Filled ones are flagged.

<!-- figure: 2 -->

### Where the other flags come from
Back to your guess: 10 bots in 100 sign-ups.

<!-- figure: 3 -->

<!-- task: out-of-the-flagged -->

<!-- task: when-it-stays-quiet -->

## How common was it before? {#base}
<!-- locator: Idea 2 -->
<!-- concept: base-rates -->
<!-- short -->

### The app without bots
Your friend’s app is by invitation only. No bot ever gets in. They install your alarm anyway.

<!-- figure: 1 -->

<!-- task: one-alarm-two-apps -->

<!-- task: what-is-still-missing -->

### Last night wasn’t a normal night
Normally 2% of your sign-ups are bots. Last night somebody attacked, and 60% were.

<!-- figure: 2 -->

## Find it, fix it, say why {#together}
<!-- locator: Idea 3 -->
<!-- concept: bayes-rule -->
<!-- short -->

<!-- task: the-alarm-in-code -->

### Tell a friend
Count who shows the clue: those with the cause, and those without. The chance is the first group’s share. If the cause is rare, even a good alarm is mostly wrong.

Next puzzle: one alarm left you at 50%. What happens if a second clue says “bot”, too?

## Bayes’ rule, by counting {#full-bayes}
<!-- locator: Full text -->

You know how often a bot sets off the alarm. You want to know how often an alarm means a bot. **Bayes’ rule** turns one into the other, and you can do it by counting.

Take 100 sign-ups with 10 bots. The alarm flags 90% of bots: 9. It flags 10% of the 90 people: 9. So 18 are flagged, and 9 of them are bots: 50%.

As a rule: take those with the cause who show the clue, and divide by **everybody** who shows the clue.

No alarm is a clue, too. Of the 82 who aren’t flagged, one is a bot. That’s about 1%, down from 10%.

## The base rate {#full-base}
<!-- locator: Full text -->

The **base rate** is how common the cause is before you see any clue. The same alarm means 90% if half of the sign-ups are bots, 50% if it’s 10 of 100, and nothing at all if there are no bots.

So the chance that an alarm is right isn’t a property of the alarm. It depends on the crowd as well. To work it out, you need three numbers: the base rate, how often the clue shows with the cause, and how often it shows without.

## Where it stops working {#full-limits}
<!-- locator: Full text -->

The rule is only as good as its numbers. A base rate has to fit the case in front of you. If 2% of sign-ups are bots on a normal day and 60% during an attack, last month’s average tells you little about last night. And often you only know the base rate roughly. Then try a low one and a high one, and see whether your decision changes.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Bayes’ theorem](https://www.3blue1brown.com/lessons/bayes-theorem) by 3Blue1Brown, a video that draws the two groups.
- [Seeing Theory: Bayesian inference](https://seeing-theory.brown.edu/bayesian-inference/index.html) by Brown University.
