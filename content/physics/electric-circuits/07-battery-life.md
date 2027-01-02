---
slug: battery-life
title: Battery life
objectives:
- Estimate how long a battery lasts, as a range and not as one number
- Find out which of your guesses matters most
- Ask the right question about a promise like “up to 20 hours”
concepts:
- battery-life
exercises:
- key: hours-left
  concept: battery-life
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - 'A smaller one: 12 Wh, and the device takes 4 W.'
  - 1 Wh is 1 W for an hour. So 4 W for 3 hours are 12 Wh.
  - 12 ÷ 4 = 3 h. Twice the watts would be half the hours.
  parts:
  - kind: number
    ask: How many hours does it last?
    right: 5
    slips:
    - t: 45
      note: 'Divide: each hour takes 3 Wh.'
    - t: 0.2
      note: Upside down.
    reply: 15 ÷ 3 = 5 h.
  - kind: number
    ask: While it lies in your pocket, it takes 0.1 W. How many hours then?
    right: 150
    slips:
    - t: 1.5
      note: 15 ÷ 0.1, and dividing by something small makes it big.
    reply: 15 ÷ 0.1 = 150 h, about 6 days.
  prompt: A phone battery holds 15 Wh. While you watch videos, the phone takes 3 W.
  reference_answer: 5 hours of video or 150 hours in the pocket. The same battery.
  difficulty: 2
- key: hours-left-2
  concept: battery-life
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - 'A smaller one: 12 Wh, and the device takes 4 W.'
  - 1 Wh is 1 W for an hour. So 4 W for 3 hours are 12 Wh.
  - 12 ÷ 4 = 3 h. Twice the watts would be half the hours.
  parts:
  - kind: number
    ask: How much energy is that, in Wh?
    right: 19
    slips:
    - t: 19000
      note: 5000 mA are 5 A.
    - t: 1.3
      note: Volts times amps times hours.
    reply: 5 × 3.8 = 19 Wh.
  - kind: number
    ask: The phone takes 2 W on average. How many hours does it last?
    right: 9.5
    slips:
    - t: 38
      note: 'Divide: each hour takes 2 Wh.'
    - t: 2500
      note: The mAh alone aren’t enough. You need Wh.
    reply: 19 ÷ 2 = 9.5 h.
  prompt: On a battery it says 5000 mAh and 3.8 V. That’s 5 A for an hour, at 3.8 V.
  reference_answer: mAh counts charge. Times the volts, you have energy, and that’s what you divide by the watts.
  difficulty: 2
  case_of: hours-left
- key: hours-left-3
  concept: battery-life
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - 'A smaller one: 12 Wh, and the device takes 4 W.'
  - 1 Wh is 1 W for an hour. So 4 W for 3 hours are 12 Wh.
  - 12 ÷ 4 = 3 h. Twice the watts would be half the hours.
  parts:
  - kind: number
    ask: How many Wh are left?
    right: 8
    slips:
    - t: 20
      note: That’s when it’s full.
    - t: 12
      note: That’s what you’ve used.
    reply: 40% of 20 = 8 Wh.
  - kind: number
    ask: The trip takes 90 minutes. How many Wh are left at the end?
    right: 2
    slips:
    - t: 6
      note: 'That’s what the trip takes: 4 W for 1.5 h.'
    - t: 4
      note: 90 minutes are an hour and a half.
    reply: 8 − 6 = 2 Wh. It works, but just barely.
  prompt: Your phone is at 40%. Its battery holds 20 Wh, and navigating takes 4 W.
  reference_answer: 8 Wh, minus 1.5 h × 4 W = 6 Wh. 2 Wh are left.
  difficulty: 2
  case_of: hours-left
- key: from-low-to-high
  concept: battery-life
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: 10 Wh, and the phone takes something between 1 and 2 W.'
  - 'Most watts, fewest hours: 10 ÷ 2 = 5. Fewest watts, most hours: 10 ÷ 1 = 10.'
  - 'So you say: between 5 and 10 hours. That’s honest, and it’s still useful.'
  parts:
  - kind: number
    ask: What’s the shortest time, in hours?
    right: 2.4
    slips:
    - t: 3
      note: Take the smaller battery for the shortest time.
    - t: 6
      note: Most watts give the shortest time.
    reply: 12 ÷ 5 = 2.4 h.
  - kind: number
    ask: And the longest, in hours?
    right: 7.5
    slips:
    - t: 6
      note: Take the bigger battery for the longest time.
    - t: 3
      note: Fewest watts give the longest time.
    reply: 15 ÷ 2 = 7.5 h.
  prompt: 'You don’t know exactly what your phone takes. You guess: between 2 and 5 W. The battery has between 12
    and 15 Wh.'
  reference_answer: Somewhere between 2.4 and 7.5 hours. Small battery with many watts, big battery with few.
  difficulty: 2
- key: from-low-to-high-2
  concept: battery-life
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: 10 Wh, and the phone takes something between 1 and 2 W.'
  - 'Most watts, fewest hours: 10 ÷ 2 = 5. Fewest watts, most hours: 10 ÷ 1 = 10.'
  - 'So you say: between 5 and 10 hours. That’s honest, and it’s still useful.'
  parts:
  - kind: number
    ask: What’s the shortest time, in hours?
    right: 6
    slips:
    - t: 10
      note: That’s the longest. Take the most watts.
    - t: 37.5
      note: Divide.
    reply: 15 ÷ 2.5 = 6 h.
  - kind: choice
    ask: What do you tell your friend?
    right:
    - It may not last, so take a power bank
    wrong:
    - t: It lasts, because 10 hours are possible
      note: But 6 are possible as well.
    - t: It won’t last, because of the 6 hours
      note: 'Maybe it does: 10 hours are possible, too.'
    reply: 8 lies between 6 and 10. So you don’t know, and a mistake would be bad.
  prompt: 'A friend hikes for 8 hours and wants to know if the phone lasts. Battery: 15 Wh. Navigation: between
    1.5 and 2.5 W.'
  reference_answer: From 6 to 10 hours. When the range goes across what you need, you plan for the worse end.
  difficulty: 2
  case_of: from-low-to-high
- key: from-low-to-high-3
  concept: battery-life
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: 10 Wh, and the phone takes something between 1 and 2 W.'
  - 'Most watts, fewest hours: 10 ÷ 2 = 5. Fewest watts, most hours: 10 ÷ 1 = 10.'
  - 'So you say: between 5 and 10 hours. That’s honest, and it’s still useful.'
  parts:
  - kind: number
    ask: What’s the shortest time, in hours?
    right: 6
    slips:
    - t: 10
      note: That’s the longest.
    reply: 15 ÷ 2.5 = 6 h.
  - kind: choice
    ask: Do you have to find out the watts more exactly?
    right:
    - No, even the worst case is enough
    wrong:
    - t: Yes, the range is far too wide
      note: Wide, but all of it is above 4 hours.
    - t: Yes, without an exact number you can’t say anything
      note: 'You can: at least 6 hours.'
    reply: 6 is more than 4. Any better number would change nothing.
  prompt: 'The same friend now hikes for only 4 hours. Battery: 15 Wh. Navigation: between 1.5 and 2.5 W.'
  reference_answer: A rough guess is good enough if all of the range gives the same answer.
  difficulty: 2
  case_of: from-low-to-high
- key: which-guess-first
  concept: battery-life
  kind: check
  dimension: application
  format: steps
  code:
  - battery 14 to 16 Wh       5.6 to 6.4 h
  - network good or bad       5.5 to 6.5 h
  - screen on 20 to 80%       3 to 12 h
  solved:
  - 'A smaller case: guess A moves the result from 9 to 10 hours, guess B from 5 to 20.'
  - A hardly matters, whatever it is. B could be everything.
  - So find out B first. Measure it, or ask.
  parts:
  - kind: line
    ask: Tap the guess that you should find out first.
    right: 3
    miss: Compare the ends in each line. Which one moves the result the most?
    reply: From 3 to 12 hours. Everything hangs on this one.
  - kind: choice
    ask: How do you find it out most easily?
    right:
    - Look at how many hours the screen was on
    wrong:
    - t: Weigh the battery on a kitchen scale
      note: That’s about the energy inside, and that guess is fine.
    - t: Ask who designed the phone
      note: That doesn’t tell you what you do with it.
    reply: Most phones show you that in the settings.
  prompt: You estimate how long a phone lasts. In the middle you get 6 hours. You try out both ends of each guess.
  reference_answer: The screen time moves the result by 9 hours, the others by 1 or less. So that’s where a better
    number helps.
  difficulty: 3
- key: which-guess-first-2
  concept: battery-life
  kind: check
  dimension: application
  format: steps
  code:
  - wind none to strong       30 to 12 min
  - camera 90 to 110 g        21 to 19 min
  - battery 48 to 52 Wh       19 to 21 min
  solved:
  - 'A smaller case: guess A moves the result from 9 to 10 hours, guess B from 5 to 20.'
  - A hardly matters, whatever it is. B could be everything.
  - So find out B first. Measure it, or ask.
  parts:
  - kind: line
    ask: Tap the guess that you should find out first.
    right: 1
    miss: Compare the ends in each line. Which one moves the result the most?
    reply: From 12 to 30 minutes.
  - kind: choice
    ask: Somebody offers you an exact scale for the camera. Is that worth it?
    right:
    - No, the camera hardly changes anything
    wrong:
    - t: Yes, more exact numbers are always better
      note: The result would stay at 19 to 21.
    - t: Yes, because weight is important for a drone
      note: In general it is. But this weight is small.
    reply: 1 minute up or down. The wind makes 18.
  prompt: You estimate how long a drone flies. In the middle you get 20 minutes. You try out both ends of each guess.
  reference_answer: The wind decides. An exact number for something that doesn’t matter is wasted work.
  difficulty: 3
  case_of: which-guess-first
- key: which-guess-first-3
  concept: battery-life
  kind: check
  dimension: application
  format: steps
  code:
  - battery 4 to 5 Wh         28 to 35 days
  - reading 0.5 to 2 h a day  45 to 20 days
  - light off or low          34 to 26 days
  solved:
  - 'A smaller case: guess A moves the result from 9 to 10 hours, guess B from 5 to 20.'
  - A hardly matters, whatever it is. B could be everything.
  - So find out B first. Measure it, or ask.
  parts:
  - kind: line
    ask: Tap the guess that you should find out first, if there is one.
    right: 0
    miss: Look at the lowest number in all lines. Is it below 10?
    reply: Nothing to find out. Even the worst case is twice what you need.
  - kind: choice
    ask: What would change that?
    right:
    - A trip of 30 days
    wrong:
    - t: A heavier bag
      note: That doesn’t empty the battery.
    - t: A more exact battery size
      note: It would still be more than 20 days.
    reply: Then the lower ends wouldn’t be enough anymore.
  prompt: You estimate how long an e-book reader lasts. You try out both ends of each guess. You need it for a trip
    of 10 days.
  reference_answer: Before you find out more, ask whether any answer would change what you do.
  difficulty: 3
  case_of: which-guess-first
- key: ask-before-you-buy
  concept: battery-life
  kind: check
  dimension: application
  format: sort
  groups:
    Helps you:
    - What did the phone do in the test?
    - How bright was the screen?
    Doesn’t help:
    - Which color did it have?
    - Who designed it?
  replies:
  - piece: How bright was the screen?
    note: The screen often takes the most of all.
  prompt: A phone maker promises “up to 20 hours”. Which question helps you, and which doesn’t?
  reference_answer: What the phone did decides about the watts. With the screen off, nearly any phone lasts 20 hours.
  difficulty: 2
- key: ask-before-you-buy-2
  concept: battery-life
  kind: check
  dimension: application
  format: sort
  groups:
    Could double them:
    - The screen is on for half the time
    - Three films less on each charge
    Can’t:
    - You turn off the vibration
    - You close the calculator
  replies:
  - piece: You turn off the vibration
    note: It works for a few seconds in a day.
  prompt: Which change could double the hours of a phone, and which can’t?
  reference_answer: Save where most of it goes. Small things stay small, even when you turn them off.
  difficulty: 2
  case_of: ask-before-you-buy
- key: ask-before-you-buy-3
  concept: battery-life
  kind: check
  dimension: application
  format: sort
  groups:
    Explains it:
    - It looked for a network all morning
    - Navigation was on for three hours
    Doesn’t explain it:
    - You got 20 text messages
    - The alarm rang at 7
  replies:
  - piece: You got 20 text messages
    note: Each of them takes a moment.
  prompt: Your phone was at 100% in the morning and is at 10% at noon. What’s a good explanation, and what isn’t?
  reference_answer: Only something with many watts over many hours empties a battery.
  difficulty: 2
  case_of: ask-before-you-buy
- key: true-for-batteries
  concept: battery-life
  kind: check
  dimension: application
  format: steps
  solved:
  - 'Take another claim: “5000 mAh last longer than 4000 mAh.”'
  - Compare a tablet with 5000 mAh and a phone with 4000 mAh.
  - The tablet’s screen takes three times the watts, so it’s empty sooner. The claim breaks.
  parts:
  - kind: choice
    ask: Does it?
    right:
    - Not always
    wrong:
    - t: Yes, always
      note: What does “up to” promise?
    inOrder:
    - Yes, always
    - Not always
    reply: It’s the very best case, and only that.
  - kind: choice
    ask: What would be a better promise?
    right:
    - “10 hours of video”
    wrong:
    - t: “Up to 25 hours”
      note: Still only the best case.
    - t: “Longer than any phone before”
      note: That’s not even a number.
    reply: It says what the phone did. So you can test it.
  prompt: '**Claim:** “up to 20 hours” means that it lasts 20 hours.'
  reference_answer: Ask what was done in the test. Without that, the number says nothing about your day.
  difficulty: 2
- key: true-for-batteries-2
  concept: battery-life
  kind: check
  dimension: application
  format: steps
  solved:
  - 'Take another claim: “5000 mAh last longer than 4000 mAh.”'
  - Compare a tablet with 5000 mAh and a phone with 4000 mAh.
  - The tablet’s screen takes three times the watts, so it’s empty sooner. The claim breaks.
  parts:
  - kind: choice
    ask: Does it?
    right:
    - Not always
    wrong:
    - t: Yes, always
      note: What else doubles along with the battery?
    inOrder:
    - Yes, always
    - Not always
    reply: It gets heavier, so it takes more watts.
  - kind: choice
    ask: When does the claim come close?
    right:
    - In a phone that lies on the table
    wrong:
    - t: In a drone that flies slowly
      note: It still has to carry the battery.
    - t: In a drone with a camera
      note: Even more to carry.
    reply: A phone on the table doesn’t have to carry anything.
  prompt: '**Claim:** with twice the battery, a drone flies twice as long.'
  reference_answer: More Wh, but also more W. For something that carries its battery, the gain is smaller.
  difficulty: 2
  case_of: true-for-batteries
- key: true-for-batteries-3
  concept: battery-life
  kind: check
  dimension: application
  format: steps
  solved:
  - 'Take another claim: “5000 mAh last longer than 4000 mAh.”'
  - Compare a tablet with 5000 mAh and a phone with 4000 mAh.
  - The tablet’s screen takes three times the watts, so it’s empty sooner. The claim breaks.
  parts:
  - kind: choice
    ask: Does it hold?
    right:
    - Yes, always
    wrong:
    - t: Not always
      note: It doesn’t matter when it takes how much, only how much on average.
    inOrder:
    - Yes, always
    - Not always
    reply: An average is made just for that.
  - kind: choice
    ask: An hour at 6 W and three hours at 2 W. What’s the average?
    right:
    - 3 W
    wrong:
    - t: 4 W
      note: That’s the middle of 6 and 2, as if both took equally long.
    - t: 2 W
      note: That leaves out the hour at 6 W.
    reply: 6 + 2 + 2 + 2 = 12 Wh in 4 hours.
  prompt: '**Claim:** hours = Wh ÷ average watts.'
  reference_answer: Add up the Wh, then divide by the hours. Don’t just take the middle.
  difficulty: 2
  case_of: true-for-batteries
- key: battery-code
  concept: battery-life
  kind: check
  dimension: application
  format: steps
  code:
  - screen_w, screen_h = 3, 4
  - pocket_w, pocket_h = 0.1, 20
  - wh = screen_w + pocket_w
  - print(wh)
  solved:
  - 'A smaller one: an hour at 4 W and an hour at 2 W. That’s 4 + 2 = 6 Wh.'
  - Over 2 hours that’s 3 W on average.
  - So you multiply each power with its own hours, and then add up.
  parts:
  - kind: number
    ask: What does it print?
    right: 3.1
    slips:
    - t: 14
      note: That’s the right energy. What does line 3 leave out?
    reply: 3 + 0.1 = 3.1.
  - kind: choice
    ask: What’s missing?
    right:
    - The hours for each of the two
    wrong:
    - t: The volts of the battery
      note: Watts are enough here.
    - t: A minus in front of the pocket
      note: The pocket takes energy as well.
    reply: 3 × 4 + 0.1 × 20 = 12 + 2 = 14 Wh.
  prompt: 'A day with a phone: 4 hours of screen at 3 W, 20 hours of pocket at 0.1 W. Read the code before you run
    it.'
  reference_answer: 4 h × 3 W + 20 h × 0.1 W = 14 Wh. A battery of 15 Wh just makes it.
  difficulty: 2
- key: battery-code-2
  concept: battery-life
  kind: check
  dimension: application
  format: steps
  code:
  - wh = 15
  - worst = wh / 5
  - best = wh / 2
  - print(worst, "to", best)
  solved:
  - 'A smaller one: an hour at 4 W and an hour at 2 W. That’s 4 + 2 = 6 Wh.'
  - Over 2 hours that’s 3 W on average.
  - So you multiply each power with its own hours, and then add up.
  parts:
  - kind: choice
    ask: What does it print?
    right:
    - 3.0 to 7.5
    wrong:
    - t: 2.4 to 7.5
      note: Both take 15 Wh here.
    - t: 7.5 to 3.0
      note: First comes the one with 5 W.
    reply: 15 / 5 = 3.0, and 15 / 2 = 7.5.
  - kind: choice
    ask: Your day has 6 hours without a plug. What now?
    right:
    - Take a power bank, or measure
    wrong:
    - t: It’s fine, 7.5 is more than 6
      note: 3 is possible as well.
    - t: It can’t work, 3 is less than 6
      note: 7.5 is possible as well.
    reply: 6 lies inside the range, so you don’t know yet.
  prompt: How many hours, at worst and at best? Read the code before you run it.
  reference_answer: A range is an honest answer. The code is right.
  difficulty: 2
  case_of: battery-code
- key: battery-code-3
  concept: battery-life
  kind: check
  dimension: application
  format: steps
  code:
  - 'new = 15            # Wh'
  - old = new * 0.8
  - print(old / 3)
  solved:
  - 'A smaller one: an hour at 4 W and an hour at 2 W. That’s 4 + 2 = 6 Wh.'
  - Over 2 hours that’s 3 W on average.
  - So you multiply each power with its own hours, and then add up.
  parts:
  - kind: number
    ask: What does it print?
    right: 4
    slips:
    - t: 5
      note: That’s when it’s new. Look at line 2.
    - t: 20
      note: That’s the percent that are gone.
    reply: 15 × 0.8 = 12, and 12 / 3 = 4.
  - kind: choice
    ask: The phone still shows “100%”. Is that a lie?
    right:
    - No, it means “full”
    wrong:
    - t: Yes, it should show 80%
      note: You could do that. But percent of what?
    - t: Yes, the battery is broken
      note: It’s only old.
    reply: It’s 100% of what still fits in.
  prompt: An old battery holds less. Read the code before you run it.
  reference_answer: After some hundred charges, 20% less fits in. So the hours shrink by 20% as well.
  difficulty: 2
  case_of: battery-code
- key: battery-recall-1
  concept: battery-life
  kind: end_check
  stage: recall
  dimension: application
  format: blanks
  prompt: Two phones have the same battery. One lasts 6 hours, the other one 12.
  reference_answer: Same energy in half the time is twice the power.
  difficulty: 1
  text: The first one takes {{twice}} as many watts. To see that, you divide the {{Wh}} by the {{hours}}.
  decoys:
  - half
  - volts
  - grams
- key: battery-recall-2
  concept: battery-life
  kind: end_check
  stage: recall
  dimension: application
  format: numeric
  prompt: A bike light takes 2 W, and its battery holds 9 Wh. How many hours does it shine?
  reference_answer: 9 ÷ 2 = 4.5.
  difficulty: 1
  answer: 4.5
  tolerance: 0
  unit: h
- key: battery-recall-3
  concept: battery-life
  kind: end_check
  stage: recall
  dimension: application
  format: blanks
  prompt: 'You estimate: 8 to 14 hours. You need 7.'
  reference_answer: If the whole range gives the same answer, a better number changes nothing.
  difficulty: 1
  text: The {{worst}} case is {{enough}}, so you {{don’t have to}} measure anything more exactly.
  decoys:
  - best
  - too short
  - must
- key: battery-apply-1
  concept: battery-life
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A wireless speaker has a battery with 10,000 mAh at 3.7 V. How many Wh is that?
  reference_answer: 10 Ah × 3.7 V = 37 Wh.
  difficulty: 2
  answer: 37
  tolerance: 0
  unit: Wh
- key: battery-apply-2
  concept: battery-life
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A camera at a bird’s nest films for 1 hour a day at 2 W. It waits for 20 hours at 0.05 W, and then it’s
    off. Its battery holds 30 Wh. How many days does it last?
  reference_answer: 2 + 1 = 3 Wh a day, and 30 ÷ 3 = 10.
  difficulty: 3
  answer: 10
  tolerance: 0
  unit: days
- key: battery-distinguish-1
  concept: battery-life
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: You need 5 hours. Do you have to find out more first?
  reference_answer: If 5 lies inside the range, you can’t say yet. If it lies outside, you can.
  difficulty: 3
  groups:
    I know enough:
    - Between 6 and 9 hours
    - Between 2 and 4 hours
    I need to know more:
    - Between 3 and 8 hours
    - Between 4 and 20 hours
  replies:
  - piece: Between 2 and 4 hours
    note: 'Then you know: it won’t last. That’s an answer, too.'
- key: battery-transfer-1
  concept: battery-life
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: 'You plan a party: 30 to 90 guests, 1 to 1.2 pizzas each, 9 to 10 dollars for a pizza. What do you find
    out first?'
  reference_answer: The guests can triple the bill. The rest changes it by a bit.
  difficulty: 3
  options:
  - text: How many guests are coming
    correct: true
  - text: What a pizza costs exactly
    note: '9 or 10: that’s only 10% of the total.'
  - text: How much each guest eats exactly
    note: '1 or 1.2: that’s 20%.'
- key: battery-transfer-2
  concept: battery-life
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: A car’s tank holds 40 liters. In town it takes 10 liters for 100 km, on the highway 5. How many km does
    it get at best?
  reference_answer: 40 ÷ 5 = 8, times 100 km. At worst it’s 400.
  difficulty: 2
  answer: 800
  tolerance: 0
  unit: km
- key: battery-connect-1
  concept: battery-life
  kind: end_check
  stage: connect
  dimension: synthesis
  format: fix
  prompt: A battery of 12 Wh, and a phone that takes 2 to 4 W. It should print “3.0 to 6.0”. The code prints “6.0
    to 3.0”. Fix the wrong line.
  reference_answer: 'Most watts, fewest hours: 12 ÷ 4 = 3. Fewest watts, most hours: 12 ÷ 2 = 6.'
  difficulty: 3
  code: true
  lines:
  - wh = 12
  - low_w, high_w = 2, 4
  - worst, best = wh / low_w, wh / high_w
  - print(worst, "to", best)
  wrong: 2
  fix: worst, best = wh / high_w, wh / low_w
  decoys:
  - worst, best = wh * low_w, wh * high_w
  - worst, best = low_w / wh, high_w / wh
  replies:
  - piece: worst, best = wh * low_w, wh * high_w
    note: More watts would mean more hours then.
  - piece: worst, best = low_w / wh, high_w / wh
    note: 'Upside down: that’s in 1/h.'
---

## Up to 20 hours? {#hours}
<!-- locator: Idea 1 -->
<!-- concept: battery-life -->
<!-- short -->

Your phone is at 30%, and the plug is three hours away. Will it last? You can work that out, even without exact numbers.

<!-- figure: 1 -->

### One battery, many answers

<!-- figure: 2 -->

### So what does the ad say?

<!-- figure: 3 -->

<!-- task: hours-left -->

<!-- task: ask-before-you-buy -->

<!-- task: true-for-batteries -->

## An honest guess has two ends {#range}
<!-- locator: Idea 2 -->
<!-- concept: battery-life -->
<!-- short -->

### From worst to best
You never know all the numbers. So don’t say one, say two: the worst case and the best.

<!-- task: from-low-to-high -->

### Which guess matters?

<!-- figure: 4 -->

<!-- task: which-guess-first -->

## Read it before you run it {#together}
<!-- locator: Idea 3 -->
<!-- concept: battery-life -->
<!-- short -->

<!-- task: battery-code -->

### Tell a friend
Hours are Wh divided by watts. Say the worst and the best case, and check whether your answer depends on it. Then find out the one number that moves it the most.

Next: a whole string of lights goes dark at once. You have a voltmeter, and somebody has a theory.

## Energy in a battery {#full-energy}
<!-- locator: Full text -->

**1 Wh** is 1 watt for one hour. That’s 3600 J.

On many batteries there’s only **mAh**. That’s charge: 5000 mAh is 5 amps for one hour. To get energy, you need the volts: 5 A × 3.8 V × 1 h = 19 Wh. So never compare the mAh of two batteries with different voltages. A power bank likes to quote its mAh at 3.7 V, but it gives 5 V. So fewer mAh come out.

A phone has about 15 to 20 Wh, a laptop 50 to 100, an electric car 60,000.

## How to guess well {#full-guess}
<!-- locator: Full text -->

1. Write down what you need to know: here Wh and watts.
2. For each, say a low and a high number that you’d bet on.
3. Combine them for the worst case, then for the best.
4. Compare the range with what you need. If all of it gives the same answer, you’re done.
5. If not, move one guess at a time from end to end. The one that moves the result the most is what you measure next.

It works for batteries, for parties and for the cost of a server.

## What shortens it {#full-less}
<!-- locator: Full text -->

- **Cold.** At freezing, a battery gives less. In a warm pocket it recovers.
- **Age.** After 500 to 1000 charges, most phone batteries hold about 80% of what they did.
- **A bad network.** The phone sends louder to get heard.
- **Heat losses.** A bit of the energy warms the battery itself, and the more watts you take, the more.

Each of them makes your range a bit wider on the lower side.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Electric Power and Energy](https://openstax.org/books/college-physics-2e/pages/20-4-electric-power-and-energy) in College Physics 2e by OpenStax, a free textbook.
- [Sustainable Energy, without the hot air](https://www.withouthotair.com/) by David MacKay, a free book full of honest estimates.
