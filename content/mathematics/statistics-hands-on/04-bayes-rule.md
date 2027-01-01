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
  - 'Smaller case: 1 bot and 3 people are flagged. That’s 4 flags, and 1 of 4 is 25%.'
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
  - 'Smaller case: 1 bot and 3 people are flagged. That’s 4 flags, and 1 of 4 is 25%.'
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
  - 'Smaller case: 1 bot and 3 people are flagged. That’s 4 flags, and 1 of 4 is 25%.'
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
  - 'Smaller case: 1 bot and 9 people stay quiet. That’s 10 in all, and 1 of 10 is 10%.'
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
  - 'Smaller case: 1 bot and 9 people stay quiet. That’s 10 in all, and 1 of 10 is 10%.'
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
  - 'Smaller case: 1 bot and 9 people stay quiet. That’s 10 in all, and 1 of 10 is 10%.'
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
  - 'Smaller case: 2 bots, both flagged, and 8 people, 2 of them flagged. 2 of 4 flags are bots: 50%.'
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
  - 'Smaller case: 2 bots, both flagged, and 8 people, 2 of them flagged. 2 of 4 flags are bots: 50%.'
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
  - 'Smaller case: 2 bots, both flagged, and 8 people, 2 of them flagged. 2 of 4 flags are bots: 50%.'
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
  - 'Smaller case: “It rings for every thief.” If it also rings for everybody else, a ring tells you nothing.'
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
  - 'Smaller case: “It rings for every thief.” If it also rings for everybody else, a ring tells you nothing.'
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
  - 'Smaller case: “It rings for every thief.” If it also rings for everybody else, a ring tells you nothing.'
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
- key: which-alarm-to-buy
  concept: base-rates
  kind: check
  dimension: application
  format: steps
  solved:
  - Split the sign-ups into bots and people.
  - Take each share of its own group.
  - 'Smaller case: 5 bots, 4 flagged, and 95 people, 16 flagged. 4 of 20 flags are bots, so 16 people get an angry
    email.'
  parts:
  - kind: number
    ask: How many people does “Loud” block in a week?
    right: 98
    reply: 10% of 980 is 98.
    slips:
    - t: 20
      note: Those are the bots. How many people are there?
    - t: 100
      note: 10% of the people, not of all sign-ups.
    - t: 980
      note: That’s everybody who isn’t a bot. Only some are flagged.
  - kind: number
    ask: And “Calm”?
    right: 49
    reply: 5% of 980 is 49.
    slips:
    - t: 16
      note: Those are the bots. How many people are there?
    - t: 50
      note: 5% of the people, not of all sign-ups.
  - kind: choice
    ask: What would make you pick “Loud” after all?
    right:
    - If one missed bot did more harm than many lost people
    wrong:
    - t: If it found a larger share of all the bots
      note: It does already. That’s what you’re paying for with people.
    - t: If bots became even rarer than they are now
      note: Then even more of its flags would be people.
    reply: It catches 4 more bots, and blocks 49 more people.
  prompt: 1,000 sign-ups a week, 20 of them bots. Alarm “Loud” flags 100% of bots and 10% of people. Alarm “Calm”
    flags 80% and 5%. Each flagged sign-up is blocked. A blocked person never comes back.
  reference_answer: “Loud” blocks 20 bots and 98 people. “Calm” blocks 16 bots and 49 people. The 4 extra bots cost
    49 people.
  difficulty: 3
- key: which-alarm-to-buy-2
  concept: base-rates
  kind: check
  dimension: application
  format: steps
  solved:
  - Split the sign-ups into bots and people.
  - Take each share of its own group.
  - 'Smaller case: 5 bots, 4 flagged, and 95 people, 16 flagged. 4 of 20 flags are bots, so 16 people get an angry
    email.'
  parts:
  - kind: number
    ask: How many people does “Quick” block in a week?
    right: 95
    reply: 10% of 950 is 95.
    slips:
    - t: 40
      note: Those are the bots. How many people are there?
    - t: 100
      note: 10% of the people, not of all sign-ups.
    - t: 950
      note: That’s everybody who isn’t a bot. Only some are flagged.
  - kind: number
    ask: And “Slow”?
    right: 19
    reply: 2% of 950 is 19.
    slips:
    - t: 30
      note: Those are the bots. How many people are there?
    - t: 20
      note: 2% of the people, not of all sign-ups.
  - kind: choice
    ask: What would make you pick “Quick” after all?
    right:
    - If one missed bot did more harm than many lost people
    wrong:
    - t: If it found a larger share of all the bots
      note: It does already. That’s what you’re paying for with people.
    - t: If bots became even rarer than they are now
      note: Then even more of its flags would be people.
    reply: It catches 10 more bots, and blocks 76 more people.
  prompt: 1,000 sign-ups a week, 50 of them bots. Alarm “Quick” flags 80% of bots and 10% of people. Alarm “Slow”
    flags 60% and 2%. Each flagged sign-up is blocked. A blocked person never comes back.
  reference_answer: “Quick” blocks 40 bots and 95 people. “Slow” blocks 30 bots and 19 people. The 10 extra bots
    cost 76 people.
  difficulty: 3
  case_of: which-alarm-to-buy
- key: which-alarm-to-buy-3
  concept: base-rates
  kind: check
  dimension: application
  format: steps
  solved:
  - Split the sign-ups into bots and people.
  - Take each share of its own group.
  - 'Smaller case: 5 bots, 4 flagged, and 95 people, 16 flagged. 4 of 20 flags are bots, so 16 people get an angry
    email.'
  parts:
  - kind: number
    ask: How many people does “Wide” block in a week?
    right: 100
    reply: 25% of 400 is 100.
    slips:
    - t: 90
      note: Those are the bots. How many people are there?
    - t: 125
      note: 25% of the people, not of all sign-ups.
    - t: 400
      note: That’s everybody who isn’t a bot. Only some are flagged.
  - kind: number
    ask: And “Narrow”?
    right: 20
    reply: 5% of 400 is 20.
    slips:
    - t: 70
      note: Those are the bots. How many people are there?
    - t: 25
      note: 5% of the people, not of all sign-ups.
  - kind: choice
    ask: What would make you pick “Wide” after all?
    right:
    - If one missed bot did more harm than many lost people
    wrong:
    - t: If it found a larger share of all the bots
      note: It does already. That’s what you’re paying for with people.
    - t: If bots became even rarer than they are now
      note: Then even more of its flags would be people.
    reply: It catches 20 more bots, and blocks 80 more people.
  prompt: 500 sign-ups a week, 100 of them bots. Alarm “Wide” flags 90% of bots and 25% of people. Alarm “Narrow”
    flags 70% and 5%. Each flagged sign-up is blocked. A blocked person never comes back.
  reference_answer: “Wide” blocks 90 bots and 100 people. “Narrow” blocks 70 bots and 20 people. The 20 extra bots
    cost 80 people.
  difficulty: 3
  case_of: which-alarm-to-buy
- key: bayes-recall-1
  concept: bayes-rule
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  text: 90% is a share of {{broken phones}}. I also need to know how often it rings for phones that {{work}}. Then
    I divide by {{all that rang}}.
  decoys:
  - all that are broken
  - phones sold
  - are new
  prompt: 'A test rings for 9 of 10 broken phones. A seller says: “It rang, so this phone is broken with 90%.” What
    do you ask?'
  reference_answer: How many phones that work make it ring, too?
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
  text: Here, most flags will be {{false}}. The alarm is {{the same}}, but bots are {{rarer}}, so most flags come
    from people.
  decoys:
  - right
  - worse
  - smarter
  prompt: An alarm was right 9 times out of 10 in a city full of bots. You want to use it in a village that has
    hardly any. Finish the warning.
  reference_answer: With few bots, most flags come from people, although the alarm hasn’t changed.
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

## Which mistake is worse? {#together}
<!-- locator: Idea 3 -->
<!-- concept: bayes-rule -->
<!-- short -->

### One of two alarms
<!-- task: which-alarm-to-buy -->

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
