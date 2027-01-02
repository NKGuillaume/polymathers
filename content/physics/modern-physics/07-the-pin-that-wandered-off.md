---
slug: the-pin-that-wandered-off
title: The pin that wandered off
objectives:
- Tell a drift, a fixed error and chance jumps apart by how they look over time
- Find the one clock that’s wrong
- Say which result would prove you wrong
concepts:
- claim-and-evidence
exercises:
- key: the-wandering-pin
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  confidence: true
  code:
  - distance to satellite 7    11.4 km more off each day
  - pin without satellite 7    stays in place
  - satellites 1 to 6          fine
  - friend’s phone             same trouble
  solved:
  - 'A smaller case: off by 2 km after one day, 4 km after two, 6 km after three.'
  - Each day adds the same. So it’s a drift, not chance.
  - 2 km a day is about 7 millionths of a second a day, at 0.3 km for each.
  parts:
  - kind: choice
    ask: 'Your claim: what’s going on?'
    right:
    - One satellite’s clock isn’t corrected
    wrong:
    - t: The phone is broken
      note: Another phone has the same trouble.
    - t: The mountains reflect the signals
      note: Then it would jump, not wander evenly.
    - t: The map is old
      note: Mountains don’t move by km.
    reply: Everybody who uses satellite 7 has the same drift.
  - kind: line
    ask: 'Your evidence: tap the line that backs you up.'
    right: 2
    miss: Line 1 shows that it grows evenly. Line 4 clears the phone. Which line shows which satellite it is?
    isLog: true
    reply: Without number 7, all is fine.
  - kind: fix
    ask: 'Your fix: what has to be done about satellite 7?'
    text: 'clock 7: subtract {{38 millionths of a second}} a day'
    tiles:
    - t: 7 millionths of a second
      note: That’s only the part from its speed.
    - t: 45 millionths of a second
      note: That’s only the part from gravity.
    reply: 11.4 km a day ÷ 0.3 km = 38. You know that number.
  - kind: choice
    ask: What would prove you wrong?
    right:
    - Without satellite 7, the pin still wanders
    wrong:
    - t: Without satellite 7, the pin stays put
      note: That’s what you expect.
    - t: After one more day, it’s 11.4 km more
      note: That speaks for you.
    reply: Then another clock is to blame.
  prompt: 'A hiker writes: “Your map was perfect on Monday. Since then, my pin moves farther off each day. My phone
    must be broken!”'
  reference_answer: The correction for speed and gravity was missing after a restart. Until it’s back, phones should
    ignore number 7.
  difficulty: 4
- key: the-wandering-pin-2
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  confidence: true
  code:
  - off by                6 m, each day the same
  - neighbor’s tractor    fine
  - new cable             30 m long, old one 1 m
  - delay in the menu     0
  solved:
  - 'A smaller case: off by 2 km after one day, 4 km after two, 6 km after three.'
  - Each day adds the same. So it’s a drift, not chance.
  - 2 km a day is about 7 millionths of a second a day, at 0.3 km for each.
  parts:
  - kind: choice
    ask: 'Your claim: what’s going on?'
    right:
    - The new cable delays the signal
    wrong:
    - t: A satellite’s clock is running ahead
      note: Then it would get worse each day.
    - t: The barn reflects the signals
      note: Then it would jump.
    - t: The tractor slips on wet ground
      note: It’s off by 6 m on dry ground as well.
    reply: 'Always the same: something fixed has been added.'
  - kind: line
    ask: 'Your evidence: tap the line that backs you up.'
    right: 3
    miss: Line 1 says it’s constant, and that rules out a drift. Line 2 clears the satellites. Which line shows
      what’s new?
    isLog: true
    reply: '30 m of cable: there the signal loses time.'
  - kind: fix
    ask: 'Your fix: what do you enter as the delay of the cable?'
    text: 'cable delay: {{150 billionths of a second}}'
    tiles:
    - t: 150 millionths of a second
      note: In that time, a signal gets 30 km far.
    - t: '0'
      note: That’s what’s in there now, and it’s off.
    reply: 30 m at 200,000 km/s.
  - kind: choice
    ask: What would prove you wrong?
    right:
    - With the old cable, it’s still 6 m off
    wrong:
    - t: With the old cable, it’s right again
      note: That’s what you expect.
    - t: With a cable twice as long, it’s 12 m off
      note: That speaks for you.
    reply: Then it isn’t the cable.
  prompt: 'A farmer writes: “My tractor drives by GPS. Since I put up the new antenna on the barn, all rows are
    off by 6 m. Is a satellite wrong?”'
  reference_answer: 'A fixed error is the kindest of all: measure it once, subtract it forever.'
  difficulty: 4
  case_of: the-wandering-pin
- key: the-wandering-pin-3
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  confidence: true
  code:
  - downtown             jumps by 50 m
  - out of town          off by 3 m
  - behind houses        45 m too long
  - satellites overhead  fine
  solved:
  - 'A smaller case: off by 2 km after one day, 4 km after two, 6 km after three.'
  - Each day adds the same. So it’s a drift, not chance.
  - 2 km a day is about 7 millionths of a second a day, at 0.3 km for each.
  parts:
  - kind: choice
    ask: 'Your claim: what’s going on?'
    right:
    - Signals bounce off walls
    wrong:
    - t: A satellite’s clock is drifting
      note: Then it would be off out of town as well.
    - t: The courier’s phone is too old
      note: Out of town, it’s fine.
    - t: The phone’s clock is off
      note: That’s worked out with the fourth satellite, every time.
    reply: By a detour, a signal arrives later, so the satellite seems farther away.
  - kind: line
    ask: 'Your evidence: tap the line that backs you up.'
    right: 3
    miss: Lines 1 and 2 show where it happens. Line 4 clears the satellites. Which line shows the detour?
    isLog: true
    reply: Only the ones behind houses are off.
  - kind: fix
    ask: 'Your fix: which satellites should the phone trust?'
    text: 'trust: {{the ones in plain view}}'
    tiles:
    - t: the ones with the longest way
      note: Those are the ones with a detour.
    - t: all of them equally
      note: That’s what it does now.
    reply: A detour is always longer, never shorter.
  - kind: choice
    ask: What would prove you wrong?
    right:
    - On an open square downtown, it still jumps
    wrong:
    - t: On an open square downtown, it’s fine
      note: That’s what you expect.
    - t: In a narrow alley, it’s even worse
      note: That speaks for you.
    reply: Then it isn’t the walls.
  prompt: 'A courier writes: “Downtown, my pin jumps around like mad: one moment in the river, the next one in the
    park. Out of town, it’s fine.”'
  reference_answer: '45 m too long: the signal went around by way of a glass front.'
  difficulty: 4
  case_of: the-wandering-pin
- key: drift-fixed-or-chance
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  code:
  - hour 1         2 m east
  - hour 2         3 m west
  - average of 100 0.2 m off
  - battery        90%
  solved:
  - 'A smaller case: 3 m, 3 m, 3 m: fixed. 3, 6, 9: a drift. 3, −5, 1: chance.'
  - A fixed one gets subtracted once, a drift each day, chance gets averaged.
  - So first write down the error at several times.
  parts:
  - kind: choice
    ask: 'Your claim: what’s going on?'
    right:
    - 'Chance: the errors go both ways'
    wrong:
    - t: 'A drift: each hour adds something'
      note: It goes back and forth.
    - t: 'A fixed error: always the same'
      note: East, west, east, west.
    - t: Somebody moves the stone
      note: By 5 m, each hour?
    reply: It’s noise, and noise has no favorite direction.
  - kind: line
    ask: 'Your evidence: tap the line that shows that the average is much better.'
    right: 3
    miss: Lines 1 and 2 show single values. Which line is about all of them together?
    isLog: true
    reply: 100 values, and it’s right to 20 cm.
  - kind: number
    ask: 2, −3, 1 and −2 m. What’s the average, in m?
    right: -0.5
    slips:
    - t: 2
      note: That’s without the signs.
    - t: -2
      note: Divide by 4.
    reply: −2 ÷ 4.
  prompt: 'A surveyor writes: “I measured the same stone each hour: 2 m too far east, then 3 m west, then 1 m east,
    then 2 m west. Useless device!”'
  reference_answer: Chance errors partly cancel. Measure for longer, and it gets better. A drift would get worse.
  difficulty: 4
- key: drift-fixed-or-chance-2
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  code:
  - day 2           1 s ahead
  - day 10          5 s ahead
  - 5 other ships   agree with GPS
  - ship            10 m/s
  solved:
  - 'A smaller case: 3 m, 3 m, 3 m: fixed. 3, 6, 9: a drift. 3, −5, 1: chance.'
  - A fixed one gets subtracted once, a drift each day, chance gets averaged.
  - So first write down the error at several times.
  parts:
  - kind: choice
    ask: 'Your claim: what’s going on?'
    right:
    - The cheap clock runs a bit fast
    wrong:
    - t: GPS loses half a second each day
      note: Then no phone could find its way.
    - t: The ship is so fast that time slows down
      note: At 10 m/s, not even a billionth of a second.
    - t: It’s chance
      note: It’s half a second more each day.
    reply: Five other ships agree with GPS.
  - kind: line
    ask: 'Your evidence: tap the line that clears GPS.'
    right: 3
    miss: Lines 1 and 2 show that it grows evenly. Which line has other clocks?
    isLog: true
    reply: They all agree with GPS.
  - kind: number
    ask: It gains 5 s in 10 days. How many seconds is it ahead after 30 days?
    right: 15
    slips:
    - t: 5
      note: It goes on.
    - t: 150
      note: Half a second each day.
    reply: 0.5 × 30.
  prompt: 'A captain writes: “My ship’s clock is set by GPS. At sea, I set a cheap clock next to it. After 10 days,
    it’s 5 s ahead. Is GPS wrong?”'
  reference_answer: 'An even drift isn’t bad: a clock that always gains 0.5 s a day can be corrected in your head.
    Sailors did it that way for 200 years.'
  difficulty: 4
  case_of: drift-fixed-or-chance
- key: drift-fixed-or-chance-3
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  code:
  - all tracks        8 m too far north
  - start and finish  both 8 m too far north
  - last year         also 8 m
  - map               from another source
  solved:
  - 'A smaller case: 3 m, 3 m, 3 m: fixed. 3, 6, 9: a drift. 3, −5, 1: chance.'
  - A fixed one gets subtracted once, a drift each day, chance gets averaged.
  - So first write down the error at several times.
  parts:
  - kind: choice
    ask: 'Your claim: what’s going on?'
    right:
    - A fixed error in the map
    wrong:
    - t: The satellites drift
      note: Then it would change from day to day.
    - t: It’s noise
      note: Then it would be a different way each time.
    - t: The runners cheat
      note: All of them, by 8 m to the north?
    reply: The same everywhere and always.
  - kind: line
    ask: 'Your evidence: tap the line that shows why the lengths are right.'
    right: 2
    miss: Line 1 is the trouble. Which line has both ends of a run in it?
    isLog: true
    reply: Start and finish are both shifted, so the difference is right.
  - kind: number
    ask: A run from 100 m to 5100 m gets shifted by 8 m. How long is it in the app, in m?
    right: 5000
    slips:
    - t: 5008
      note: Both ends are shifted.
    - t: 5016
      note: Both are shifted in the same direction.
    reply: 5108 − 108.
  prompt: 'A sports app writes: “Our runners’ tracks are all shifted by 8 m to the north, the same everywhere. The
    lengths of the runs are right!”'
  reference_answer: A shared error cancels in differences. For the map, you subtract 8 m, once and for all.
  difficulty: 4
  case_of: drift-fixed-or-chance
- key: which-look-settles-it
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  code:
  - today           34 km off
  - in the city     34 km off
  - in the field    34 km off
  - 3 days          11, 23, 34 km
  solved:
  - 'A smaller case: one value, 11 km off. It could be a drift, a fixed error or chance.'
  - 'Three days: 11, 23, 34. Now only the drift is left.'
  - Look for the line that only one suspect can explain.
  parts:
  - kind: line
    ask: Which line backs you up best?
    right: 4
    miss: Lines 1 to 3 each say “off”. Which line shows how it changes?
    isLog: true
    reply: The same step each day.
  - kind: choice
    ask: Which result would speak against you?
    right:
    - Tomorrow it’s as far off as today
    wrong:
    - t: Tomorrow it’s 11 km more
      note: That speaks for you.
    - t: In a week, it’s about 80 km more
      note: 7 × 11.4. That speaks for you.
    reply: Then it has stopped growing.
  prompt: 'You claim: **“It’s a drift, not a fixed error.”**'
  reference_answer: One measurement can’t show a drift. It takes at least three to see that the steps are equal.
  difficulty: 3
- key: which-look-settles-it-2
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  code:
  - my phone, with 7        off
  - 10 other phones, with 7 off
  - my phone                2 years old
  - sky                     clear
  solved:
  - 'A smaller case: one value, 11 km off. It could be a drift, a fixed error or chance.'
  - 'Three days: 11, 23, 34. Now only the drift is left.'
  - Look for the line that only one suspect can explain.
  parts:
  - kind: line
    ask: Which line backs you up best?
    right: 2
    miss: Line 1 is only the trouble. Line 3 doesn’t decide anything. Which line has other phones and the same satellite?
    isLog: true
    reply: Different phones, same satellite, same trouble.
  - kind: choice
    ask: What’s the cleanest next test?
    right:
    - The same phone, without satellite 7
    wrong:
    - t: Another phone, in another city, tomorrow
      note: Then three things have changed.
    - t: The same phone again, in exactly the same way
      note: Then nothing has changed.
    reply: Only one thing is different.
  prompt: 'You claim: **“It’s satellite 7, not the phone.”**'
  reference_answer: Swap one, and watch where the trouble goes. It works for lamps, chargers and satellites.
  difficulty: 3
  case_of: which-look-settles-it
- key: which-look-settles-it-3
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  code:
  - error        38 millionths of a second a day
  - it grows     yes, evenly
  - gate needs   right to 1 s
  - set again    once a year
  solved:
  - 'A smaller case: one value, 11 km off. It could be a drift, a fixed error or chance.'
  - 'Three days: 11, 23, 34. Now only the drift is left.'
  - Look for the line that only one suspect can explain.
  parts:
  - kind: line
    ask: Which line backs you up best?
    right: 3
    miss: Line 1 says how big the error is. Line 2 says that it grows. But small compared with what?
    isLog: true
    reply: 38 millionths a day, and a whole second is fine.
  - kind: number
    ask: In 1000 days it gains 38 thousandths of a second. By how many seconds may the gate be off?
    right: 1
    slips:
    - t: 0.038
      note: That’s how far off it is.
    - t: 1000
      note: Look at line 3.
    reply: Line 3.
  prompt: 'You claim: **“This error is too small to matter.”** A clock for the gates of a parking garage gains 38
    millionths of a second a day.'
  reference_answer: The same 38 millionths that ruin GPS don’t bother a garage. “Small” only means something next
    to what you need.
  difficulty: 3
  case_of: which-look-settles-it
- key: pin-recall-1
  concept: claim-and-evidence
  kind: end_check
  stage: recall
  dimension: application
  format: blanks
  prompt: 'You write down an error three days in a row: 4 m, 8 m, 12 m.'
  reference_answer: The same step each time.
  difficulty: 1
  text: That’s {{a drift}}. Tomorrow you expect {{16 m}}. You have to correct it {{again and again}}, or stop what
    causes it.
  decoys:
  - chance
  - 12 m
  - just once
- key: pin-recall-2
  concept: claim-and-evidence
  kind: end_check
  stage: recall
  dimension: application
  format: order
  prompt: A position is wrong. In which order do you find out why?
  reference_answer: First its shape over time, then the suspects one by one, then wait, because a drift takes time
    to show.
  difficulty: 1
  items:
  - Write down the error at several times
  - 'Decide: fixed, drift or chance'
  - Leave out one suspect at a time
  - Correct it, and look at it for several days
- key: pin-apply-1
  concept: claim-and-evidence
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: You claim that a clock gains 20 millionths of a second a day. How many km must a distance be off after
    5 days, if you’re right? Light gets 0.3 km far in a millionth of a second.
  reference_answer: 20 × 5 × 0.3.
  difficulty: 2
  answer: 30
  tolerance: 0
  unit: km
- key: pin-distinguish-1
  concept: claim-and-evidence
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: What kind of error is it?
  reference_answer: Always the same, always more, or here and there.
  difficulty: 3
  groups:
    Fixed:
    - A ruler whose first centimeter is broken off
    - A scale that shows 200 g when it’s empty
    A drift:
    - A watch that’s a minute further behind each week
    - A tap that fills a bucket unnoticed
    Chance:
    - Three people stop the same race by hand
    - Dice
  replies:
  - piece: Three people stop the same race by hand
    note: One presses a bit too early, one a bit too late.
- key: pin-transfer-1
  concept: claim-and-evidence
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: Your bathroom scale says you’ve gained 2 kg. Your clothes fit as before. Which test tells you best whether
    it’s you or the scale?
  reference_answer: A known weight clears the scale or convicts it.
  difficulty: 3
  options:
  - text: Put a known weight on it
    correct: true
  - text: Step on it three more times
    note: If it’s off, it’s off three more times.
  - text: Weigh yourself again in the evening
    note: You’ve eaten in between.
- key: pin-connect-1
  concept: claim-and-evidence
  kind: end_check
  stage: connect
  dimension: synthesis
  format: sort
  prompt: 'You claim: “The pin is off because signals bounce off walls.” Which results speak for you, which against?'
  reference_answer: A detour needs walls, and it only ever makes the way longer.
  difficulty: 3
  groups:
    For you:
    - On the roof, it’s fine
    - The distances are always too long, never too short
    Against you:
    - In an open field, it’s off just as far
    - It gets worse by the same amount each day
  replies:
  - piece: The distances are always too long, never too short
    note: There are detours, but no shortcuts.
---

## Each day a bit further {#incident}
<!-- locator: Idea 1 -->
<!-- concept: claim-and-evidence -->
<!-- short -->

You work on a map app. Most days, nobody writes. Today, three people do: their pins are in the wrong place.

Say what’s wrong, point to what shows it, fix it, then say what would prove you wrong. Look closely at how the error changes over time.

<!-- task: the-wandering-pin -->

<!-- task: drift-fixed-or-chance -->

<!-- task: which-look-settles-it -->

### Case closed
Always the same: subtract it once. Always more: find what drives it. Here and there: average it. And whether an error is small, only what you need it for can tell you.

## Three shapes of error {#full-incident}
<!-- locator: Full text -->

**Fixed.** A cable that’s too long, a wrong number in a menu. It’s the same today and tomorrow. Measure it once, subtract it forever. In differences, it cancels by itself.

**Drift.** A clock that gains, a battery that fades. It grows evenly. One measurement doesn’t show it, three do. Correcting it once isn’t enough: you have to correct its speed.

**Chance.** Noise, a shaky hand, signals on detours. It goes here and there. Averaging helps: 100 measurements are about 10 times as good as one.

Averaging doesn’t help against the first two. 100 wrong values that are all wrong by 6 m have an average that’s wrong by 6 m.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Error analysis for the Global Positioning System](https://en.wikipedia.org/wiki/Error_analysis_for_the_Global_Positioning_System) on Wikipedia: clocks, detours, air, and how big each of them is.
